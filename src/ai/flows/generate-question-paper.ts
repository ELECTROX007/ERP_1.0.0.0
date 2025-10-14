
'use server';
/**
 * @fileOverview An AI flow to generate a set of questions for an assessment.
 *
 * - generateQuestionPaper - A function that returns an array of questions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionSchema = z.object({
  questionId: z.string().describe("A unique question ID in the format 'Q-SUB-GR-NNN', e.g., 'Q-PHY-11-007'."),
  questionText: z.string().describe("The full text of the question."),
  subject: z.string().describe("The subject of the question."),
  grade: z.coerce.number().describe("The grade level for which the question is intended."),
  topic: z.string().describe("The specific topic within the subject that the question covers."),
  type: z.enum(["MCQ", "Descriptive", "Short Answer", "Long Answer"]).describe("The type of question."),
  difficulty: z.enum(["Easy", "Medium", "Hard"]).describe("The difficulty level of the question."),
  marks: z.coerce.number().describe("The number of marks the question is worth."),
});

const GenerateQuestionPaperInputSchema = z.object({
  subject: z.string(),
  grade: z.number(),
  topics: z.string(),
  numQuestions: z.number(),
  existingQuestionIds: z.array(z.string()).optional(),
});

const GenerateQuestionPaperOutputSchema = z.array(QuestionSchema);
export type GenerateQuestionPaperOutput = z.infer<typeof GenerateQuestionPaperOutputSchema>;

export async function generateQuestionPaper(input: z.infer<typeof GenerateQuestionPaperInputSchema>): Promise<GenerateQuestionPaperOutput> {
  const prompt = `You are an expert question paper creator for K-12 education. Your task is to generate a set of high-quality questions based on the user's requirements.

    **Instructions:**
    1.  Generate exactly ${input.numQuestions} questions.
    2.  The questions must be for **Subject: ${input.subject}** and **Grade: ${input.grade}**.
    3.  The questions should cover the following topics: **${input.topics}**.
    4.  Create a unique, plausible Question ID for each question using the format 'Q-SUB-GR-NNN', where SUB is a 3-letter code for the subject, GR is the grade, and NNN is a three-digit number.
    5.  Vary the question types (MCQ, Short Answer, etc.) and difficulty levels (Easy, Medium, Hard).
    6.  Assign appropriate marks for each question based on its type and difficulty.
    7.  Ensure the question text is clear, concise, and academically appropriate.
    8.  **Crucially, do NOT use any of the following existing Question IDs:**
        ${input.existingQuestionIds?.join(', ') || 'None'}

    Generate the questions and format the output as a JSON array matching the provided schema.
  `;

  const { output } = await ai.generate({
    prompt,
    model: 'googleai/gemini-2.5-flash',
    output: {
      schema: GenerateQuestionPaperOutputSchema,
    },
    config: {
        temperature: 0.8
    }
  });

  return output || [];
}
