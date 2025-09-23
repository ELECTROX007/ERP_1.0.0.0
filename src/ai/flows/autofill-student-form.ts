
'use server';
/**
 * @fileOverview An AI flow to automatically parse a student's details from a text description
 * and structure it for the "Add student" form.
 *
 * - autofillStudentForm - A function that takes a text description and returns structured student data.
 * - AutofillStudentFormInput - The input type for the autofillStudentForm function.
 * - AutofillStudentFormOutput - The return type for the autofillStudentForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export type AutofillStudentFormInput = z.infer<typeof AutofillStudentFormInputSchema>;
const AutofillStudentFormInputSchema = z.object({
    description: z.string().describe("A natural language description of a new student to be enrolled."),
});

export type AutofillStudentFormOutput = z.infer<typeof AutofillStudentFormOutputSchema>;
const AutofillStudentFormOutputSchema = z.object({
  firstName: z.string().min(2, "First name is required.").optional(),
  lastName: z.string().min(2, "Last name is required.").optional(),
  email: z.string().email("A valid email is required.").optional(),
  dateOfBirth: z.string().describe("The student's date of birth in YYYY-MM-DD format.").optional(),
  grade: z.coerce.number().min(1).max(12).optional(),
  gender: z.string().min(1, "Gender is required.").optional(),
  nationality: z.string().min(1, "Nationality is required.").optional(),
  passportPhotoUrl: z.string().url().optional(),
  birthCertificateUrl: z.string().url().optional(),
  bloodGroup: z.string().optional(),
  allergies: z.string().optional(),
  medicalConditions: z.string().optional(),
  senDetails: z.string().optional(),
  fatherName: z.string().min(2, "Father's name is required.").optional(),
  fatherContact: z.string().min(10, "Father's contact is required.").optional(),
  fatherOccupation: z.string().optional(),
  motherName: z.string().min(2, "Mother's name is required.").optional(),
  motherContact: z.string().min(10, "Mother's contact is required.").optional(),
  motherOccupation: z.string().optional(),
  guardianName: z.string().optional(),
  guardianRelation: z.string().optional(),
  guardianContact: z.string().optional(),
  currentAddress: z.string().min(5, "Current address is required.").optional(),
  permanentAddress: z.string().optional(),
  previousSchoolName: z.string().optional(),
  previousSchoolGrade: z.string().optional(),
  notes: z.string().optional(),
});


export async function autofillStudentForm(input: AutofillStudentFormInput): Promise<AutofillStudentFormOutput> {
  const prompt = ai.definePrompt({
    name: 'autofillStudentFormPrompt',
    input: {schema: AutofillStudentFormInputSchema},
    output: {schema: AutofillStudentFormOutputSchema},
    prompt: `You are an expert data entry assistant for a school management system. Your task is to extract student information from a given text and structure it into a JSON format. The user will provide a description of a new student. You must parse this text and fill in the corresponding fields in the output schema.

      - If a value for a field is not present in the description, you should omit the field from the output.
      - Pay close attention to the data types and formats, especially for dates (YYYY-MM-DD).
      - Be as accurate as possible. Do not invent information.
      - For grade, extract only the number (e.g., from 'Grade 8', extract 8).
      - For gender, provide one of the following values: 'Male', 'Female', or 'Other'.

      Student Description:
      {{{description}}}
    `,
  });

  const {output} = await prompt(input);
  return output!;
}
