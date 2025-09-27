
'use server';
/**
 * @fileOverview An AI flow to automatically generate a weekly school timetable.
 *
 * - generateTimetable - A function that creates a timetable based on subjects and teachers.
 * - GenerateTimetableInput - The input type for the generateTimetable function.
 * - GenerateTimetableOutput - The return type for the generateTimetable function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Subject, Staff } from '@/lib/placeholder-data';

const subjectSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  type: z.enum(['Core', 'Skill-based', 'Co-Scholastic', 'Language']),
});

const staffSchema = z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    department: z.string(),
    email: z.string(),
    phone: z.string(),
    avatar: z.string(),
});

export const GenerateTimetableInputSchema = z.object({
  subjects: z.array(subjectSchema).describe("List of all available subjects."),
  teachers: z.array(staffSchema).describe("List of all available teachers."),
  grade: z.string().describe("The grade for which to generate the timetable."),
});
export type GenerateTimetableInput = z.infer<typeof GenerateTimetableInputSchema>;

const timetableSlotSchema = z.object({
    subject: z.string(),
    teacher: z.string(),
    room: z.string(),
});

const activitySlotSchema = z.object({
    activity: z.string(),
});

const dayScheduleSchema = z.record(z.union([timetableSlotSchema, activitySlotSchema]));

export const GenerateTimetableOutputSchema = z.object({
  schedule: z.object({
    Monday: dayScheduleSchema,
    Tuesday: dayScheduleSchema,
    Wednesday: dayScheduleSchema,
    Thursday: dayScheduleSchema,
    Friday: dayScheduleSchema,
  }),
});
export type GenerateTimetableOutput = z.infer<typeof GenerateTimetableOutputSchema>;


export async function generateTimetable(input: GenerateTimetableInput): Promise<GenerateTimetableOutput> {
  const prompt = ai.definePrompt({
    name: 'generateTimetablePrompt',
    input: {schema: GenerateTimetableInputSchema},
    output: {schema: GenerateTimetableOutputSchema},
    prompt: `You are an expert school administrator specializing in timetable creation. Your task is to generate a well-balanced, 5-day weekly schedule for a specific grade based on the provided lists of subjects and teachers.

      **Constraints & Rules:**
      1.  **Structure:** The schedule must cover Monday to Friday.
      2.  **Time Slots:** Use the following 6 time slots for each day: "09:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-13:00", "13:00-14:00", "14:00-15:00".
      3.  **Lunch Break:** The "12:00-13:00" slot MUST be a lunch break, represented as an activity: \`{ "activity": "Lunch Break" }\`.
      4.  **Subject Allocation:**
          - Prioritize core subjects (e.g., Math, Science, English) and distribute them throughout the week.
          - Avoid scheduling more than two core subjects back-to-back.
          - Ensure a good mix of core, skill-based, and co-scholastic subjects each day.
      5.  **Teacher Assignment:**
          - Assign a relevant teacher to each subject slot. You can infer the teacher's subject from their department or role if needed. For general subjects, assign any teacher from the 'Academics' department.
          - A teacher cannot be in two places at once. For this single-grade timetable, this is less of a concern, but maintain logical assignments.
      6.  **Room Numbers:** Assign a plausible room number (e.g., "Room 101", "Room 203", "Science Lab") for each class.
      7.  **No Free Periods:** Every slot besides lunch must be filled with a subject and teacher. Do not create "Free Periods".

      **Input Data:**
      - Grade to schedule for: {{{grade}}}
      - Available Subjects:
      \`\`\`json
      {{{json subjects}}}
      \`\`\`
      - Available Teachers:
      \`\`\`json
      {{{json teachers}}}
      \`\`\`

      Generate the full schedule according to the output schema.
    `,
  });

  const {output} = await prompt(input);
  return output!;
}
