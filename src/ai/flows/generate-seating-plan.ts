
'use server';
/**
 * @fileOverview An AI flow to generate an optimized seating plan for an examination.
 * 
 * - generateSeatingPlan - A function that creates a seating plan based on students, halls, and rules.
 * - SeatingPlan - The output type for the seating plan.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentSchema = z.object({
  id: z.string(),
  name: z.string(),
  class: z.string().describe("The student's class, e.g., '10A'"),
});

const HallSchema = z.object({
  id: z.string(),
  name: z.string(),
  capacity: z.number(),
});

const ArrangementRulesSchema = z.object({
  randomize: z.boolean().describe("Randomize the order of all students before assigning seats."),
  leaveEmpty: z.boolean().describe("Leave one seat empty between each student."),
  separateClasses: z.boolean().describe("Try to avoid seating students from the same class next to each other."),
});

const GenerateSeatingPlanInputSchema = z.object({
  examName: z.string(),
  students: z.array(StudentSchema),
  halls: z.array(HallSchema),
  rules: ArrangementRulesSchema,
});
export type GenerateSeatingPlanInput = z.infer<typeof GenerateSeatingPlanInputSchema>;


const SeatSchema = z.object({
    seatNumber: z.string().describe("The assigned seat number, e.g., A-01, B-12."),
    studentId: z.string(),
    studentName: z.string(),
});

const HallPlanSchema = z.object({
    hallId: z.string(),
    hallName: z.string(),
    capacity: z.number(),
    seats: z.array(SeatSchema),
});

const SeatingPlanOutputSchema = z.object({
  halls: z.array(HallPlanSchema),
});
export type SeatingPlan = z.infer<typeof SeatingPlanOutputSchema>;


const generateSeatingPlanFlow = ai.defineFlow(
  {
    name: 'generateSeatingPlanFlow',
    inputSchema: GenerateSeatingPlanInputSchema,
    outputSchema: SeatingPlanOutputSchema,
  },
  async (input) => {
    const prompt = `You are an expert examination administrator responsible for creating fair and optimized seating plans.
      
      Your task is to generate a seating arrangement for the "${input.examName}".

      **Available Students:**
      - Total students: ${input.students.length}
      - Student List: ${JSON.stringify(input.students.map(s => ({ name: s.name, class: s.class })))}

      **Available Halls:**
      ${input.halls.map(h => `- ${h.name} (Capacity: ${h.capacity})`).join('\n')}

      **Arrangement Rules to Follow:**
      ${input.rules.randomize ? "- Randomize student seating order to prevent cheating." : "- Keep original student order."}
      ${input.rules.leaveEmpty ? "- Leave one seat empty between each student (this will reduce hall capacity by roughly half)." : "- Do not leave empty seats."}
      ${input.rules.separateClasses ? "- Prioritize separating students from the same class. Do not seat them next to each other if possible." : "- Seating students from the same class together is acceptable."}

      **Instructions:**
      1.  Review the total number of students and the total capacity of the selected halls.
      2.  If the total capacity (considering the 'leaveEmpty' rule if active) is less than the number of students, you must return an error. For now, assume capacity is sufficient.
      3.  Assign each student to a specific seat in one of the halls.
      4.  Generate a unique seat number for each student (e.g., A-01, A-02, B-01). The prefix should indicate the hall.
      5.  Fill the halls in the order they are provided.
      6.  Structure the output strictly according to the provided JSON schema. Ensure every student from the input list is assigned a seat.
    `;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: SeatingPlanOutputSchema,
      },
    });

    return llmResponse.output!;
  }
);


export async function generateSeatingPlan(input: GenerateSeatingPlanInput): Promise<SeatingPlan> {
    return await generateSeatingPlanFlow(input);
}
