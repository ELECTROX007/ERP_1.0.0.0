
'use server';
/**
 * @fileOverview An AI flow to generate a plausible, random staff member record.
 *
 * - generateRandomStaffMember - A function that returns a single staff member's details.
 */

import {ai} from '@/ai/genkit';
import { GenerateStaffMemberInput, GenerateStaffMemberInputSchema, GenerateStaffMemberOutput, GenerateStaffMemberOutputSchema } from './generate-staff-member-types';


const prompt = ai.definePrompt({
    name: 'generateStaffMemberPrompt',
    input: { schema: GenerateStaffMemberInputSchema },
    output: {schema: GenerateStaffMemberOutputSchema},
    prompt: `You are a data generation assistant for a school management system. Your task is to generate a single, plausible, and realistic-looking record for a new staff member.

      **Instructions:**
      - Generate a full name for the person.
      - Create a unique-looking staff ID, like 'STF' followed by three digits (e.g., STF052).
      - Assign a realistic role (e.g., 'History Teacher', 'Lab Assistant', 'Accountant').
      - Assign a department from the available options. The role should logically fit the department. For example, a 'History Teacher' should be in 'Academics'.
      - Generate a plausible email address that matches the name.
      - Generate a 10-digit phone number.
      - Do not use placeholder names like 'John Doe'. Be creative.
      
      **Crucially, you MUST NOT use any of the following Staff IDs, Names, or Phone Numbers as they already exist in the database:**
      {{#each existingStaff}}
      - ID: {{id}}, Name: {{name}}, Phone: {{phone}}
      {{/each}}
    `,
});

export async function generateRandomStaffMember(input: GenerateStaffMemberInput): Promise<GenerateStaffMemberOutput> {
  const {output} = await prompt(input);
  return output!;
}
