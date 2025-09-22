'use server';

/**
 * @fileOverview Provides personalized suggestions to students based on their grades.
 *
 * - getGradeBasedGuidance - A function that generates suggestions based on student grades.
 * - GradeBasedGuidanceInput - The input type for the getGradeBasedGuidance function.
 * - GradeBasedGuidanceOutput - The return type for the getGradeBasedGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GradeBasedGuidanceInputSchema = z.object({
  subject: z.string().describe('The subject for which the grade is being evaluated.'),
  grade: z.string().describe('The grade obtained in the subject (e.g., A, B, C, D, F).'),
  studentName: z.string().describe('The name of the student receiving the guidance.'),
});
export type GradeBasedGuidanceInput = z.infer<typeof GradeBasedGuidanceInputSchema>;

const GradeBasedGuidanceOutputSchema = z.object({
  suggestion: z.string().describe('A personalized suggestion based on the student\'s grade in the subject.'),
});
export type GradeBasedGuidanceOutput = z.infer<typeof GradeBasedGuidanceOutputSchema>;

export async function getGradeBasedGuidance(input: GradeBasedGuidanceInput): Promise<GradeBasedGuidanceOutput> {
  return gradeBasedGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gradeBasedGuidancePrompt',
  input: {schema: GradeBasedGuidanceInputSchema},
  output: {schema: GradeBasedGuidanceOutputSchema},
  prompt: `Based on the student\'s grade in the subject, provide a personalized suggestion to help them improve their academic performance.

Subject: {{{subject}}}
Grade: {{{grade}}}
Student Name: {{{studentName}}}

Suggestion:`,
});

const gradeBasedGuidanceFlow = ai.defineFlow(
  {
    name: 'gradeBasedGuidanceFlow',
    inputSchema: GradeBasedGuidanceInputSchema,
    outputSchema: GradeBasedGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
