/**
 * @fileOverview Types for the generate-staff-member flow.
 */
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
