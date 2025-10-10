
'use server';
/**
 * @fileOverview An AI flow to generate a plausible, random book record.
 *
 * - generateRandomBook - A function that returns a single book's details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateBookInputSchema = z.object({
  existingBooks: z.array(z.object({
    id: z.string(),
    isbn: z.string(),
  })).describe("A list of existing books to avoid creating duplicates."),
});
export type GenerateBookInput = z.infer<typeof GenerateBookInputSchema>;

const GenerateBookOutputSchema = z.object({
  id: z.string().describe("A unique book ID, e.g., B-00126."),
  title: z.string().describe("A plausible title for a book."),
  author: z.string().describe("A plausible author for the book."),
  isbn: z.string().describe("A valid 13-digit ISBN for the book."),
  subject: z.string().describe("A relevant subject or genre for the book (e.g., Fiction, Science, History)."),
  totalCopies: z.coerce.number().describe("A random number of total copies between 1 and 10."),
});
export type GenerateBookOutput = z.infer<typeof GenerateBookOutputSchema>;

const prompt = ai.definePrompt({
    name: 'generateBookPrompt',
    input: { schema: GenerateBookInputSchema },
    output: { schema: GenerateBookOutputSchema },
    prompt: `You are a data generation assistant for a school library management system. Your task is to generate a single, plausible, and realistic-looking record for a new book.

      **Instructions:**
      - Generate a creative and realistic-sounding book title and author.
      - Create a unique book ID, like 'B-' followed by five digits (e.g., B-00152).
      - Generate a valid 13-digit ISBN.
      - Assign a relevant subject (e.g., 'Fiction', 'Science', 'History', 'Fantasy').
      - Assign a random number of copies between 1 and 10.
      - Do not use placeholder names like 'Title Placeholder' or 'John Doe'. Be creative.
      
      **Crucially, you MUST NOT use any of the following Book IDs or ISBNs as they already exist in the database:**
      {{#each existingBooks}}
      - ID: {{id}}, ISBN: {{isbn}}
      {{/each}}
    `,
});

export async function generateRandomBook(input: GenerateBookInput): Promise<GenerateBookOutput> {
  const { output } = await prompt(input);
  return output!;
}
