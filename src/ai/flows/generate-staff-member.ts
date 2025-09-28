'use server';
/**
 * @fileOverview An AI flow to generate a plausible, random staff member record.
 *
 * - generateRandomStaffMember - A function that returns a single staff member's details.
 * - GenerateStaffMemberOutput - The return type for the generateRandomStaffMember function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export type GenerateStaffMemberOutput = z.infer<typeof GenerateStaffMemberOutputSchema>;
export const GenerateStaffMemberOutputSchema = z.object({
  id: z.string().describe("A unique-looking staff ID, e.g., STF045."),
  name: z.string().describe("A full name for the staff member."),
  role: z.string().describe("A plausible role or position for the staff member in a school."),
  department: z.enum(["Administration", "Academics", "Admissions", "Library", "Sports", "Finance", "IT"]),
  email: z.string().email().describe("A plausible email address for the staff member."),
  phone: z.string().describe("A 10-digit phone number in xxx-xxx-xxxx format."),
});

const prompt = ai.definePrompt({
    name: 'generateStaffMemberPrompt',
    output: {schema: GenerateStaffMemberOutputSchema},
    prompt: `You are a data generation assistant for a school management system. Your task is to generate a single, plausible, and realistic-looking record for a new staff member.

      **Instructions:**
      - Generate a full name for the person.
      - Create a unique-looking staff ID, like 'STF' followed by three digits (e.g., STF052). Do not reuse IDs.
      - Assign a realistic role (e.g., 'History Teacher', 'Lab Assistant', 'Accountant').
      - Assign a department from the available options. The role should logically fit the department. For example, a 'History Teacher' should be in 'Academics'.
      - Generate a plausible email address that matches the name.
      - Generate a 10-digit phone number.
      - Do not use placeholder names like 'John Doe'. Be creative.
    `,
});

export async function generateRandomStaffMember(): Promise<GenerateStaffMemberOutput> {
  const {output} = await prompt();
  return output!;
}
