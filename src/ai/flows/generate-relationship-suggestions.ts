'use server';

/**
 * @fileOverview A relationship suggestion AI agent.
 *
 * - generateRelationshipSuggestions - A function that handles the relationship suggestions process.
 * - GenerateRelationshipSuggestionsInput - The input type for the generateRelationshipSuggestions function.
 * - GenerateRelationshipSuggestionsOutput - The return type for the generateRelationshipSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRelationshipSuggestionsInputSchema = z.object({
  pastConversations: z
    .string()
    .describe('Summaries of past conversations with the person.'),
  currentEmotions: z.string().describe('Your current emotions.'),
  relationshipType: z
    .string()
    .describe(
      'The type of relationship (e.g., family member, partner, friend).'
    ),
  personName: z.string().describe('The name of the person.'),
});
export type GenerateRelationshipSuggestionsInput = z.infer<
  typeof GenerateRelationshipSuggestionsInputSchema
>;

const GenerateRelationshipSuggestionsOutputSchema = z.object({
  dateIdeas: z.array(z.string()).describe('Suggestions for dates.'),
  conversationTopics: z
    .array(z.string())
    .describe('Suggestions for conversation topics.'),
  affectionExpressions: z
    .array(z.string())
    .describe('Suggestions for ways to express affection.'),
});

export type GenerateRelationshipSuggestionsOutput = z.infer<
  typeof GenerateRelationshipSuggestionsOutputSchema
>;

export async function generateRelationshipSuggestions(
  input: GenerateRelationshipSuggestionsInput
): Promise<GenerateRelationshipSuggestionsOutput> {
  return generateRelationshipSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRelationshipSuggestionsPrompt',
  input: {schema: GenerateRelationshipSuggestionsInputSchema},
  output: {schema: GenerateRelationshipSuggestionsOutputSchema},
  prompt: `You are a relationship expert. Generate suggestions for dates, conversation topics, and ways to express affection based on the following information:

Past Conversations: {{{pastConversations}}}
Current Emotions: {{{currentEmotions}}}
Relationship Type: {{{relationshipType}}}
Person Name: {{{personName}}}

Format your response as a JSON object with the following keys:
- dateIdeas: An array of date ideas.
- conversationTopics: An array of conversation topics.
- affectionExpressions: An array of ways to express affection.
`,
});

const generateRelationshipSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateRelationshipSuggestionsFlow',
    inputSchema: GenerateRelationshipSuggestionsInputSchema,
    outputSchema: GenerateRelationshipSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
