'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating summaries of health and diary entries.
 *
 * - generateHealthSummary - A function that takes health and diary entries as input and returns a summary.
 * - GenerateHealthSummaryInput - The input type for the generateHealthSummary function.
 * - GenerateHealthSummaryOutput - The return type for the generateHealthSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHealthSummaryInputSchema = z.object({
  healthEntries: z
    .string()
    .describe('A string containing the user health entries.'),
  diaryEntries: z
    .string()
    .describe('A string containing the user diary entries.'),
});
export type GenerateHealthSummaryInput = z.infer<typeof GenerateHealthSummaryInputSchema>;

const GenerateHealthSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the health and diary entries.'),
});
export type GenerateHealthSummaryOutput = z.infer<typeof GenerateHealthSummaryOutputSchema>;

export async function generateHealthSummary(
  input: GenerateHealthSummaryInput
): Promise<GenerateHealthSummaryOutput> {
  return generateHealthSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHealthSummaryPrompt',
  input: {schema: GenerateHealthSummaryInputSchema},
  output: {schema: GenerateHealthSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing a user's health and diary entries to provide a concise overview of their well-being.

  Health Entries: {{{healthEntries}}}
  Diary Entries: {{{diaryEntries}}}

  Please provide a summary of the user's overall well-being based on these entries. Focus on identifying key trends, concerns, and positive aspects of their health and daily life.`,
});

const generateHealthSummaryFlow = ai.defineFlow(
  {
    name: 'generateHealthSummaryFlow',
    inputSchema: GenerateHealthSummaryInputSchema,
    outputSchema: GenerateHealthSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
