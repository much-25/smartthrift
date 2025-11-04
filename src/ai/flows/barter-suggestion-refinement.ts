'use server';

/**
 * @fileOverview Refines barter suggestions based on user input.
 *
 * This file exports:
 * - `refineBarterSuggestions` - A function that refines the barter suggestions using natural language.
 * - `RefineBarterSuggestionsInput` - The input type for the refineBarterSuggestions function.
 * - `RefineBarterSuggestionsOutput` - The return type for the refineBarterSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineBarterSuggestionsInputSchema = z.object({
  initialSuggestions: z
    .string()
    .describe('The initial barter suggestions provided by the AI.'),
  refinementQuery: z
    .string()
    .describe(
      'The natural language query to refine the barter suggestions based on specific criteria or preferences.'
    ),
});
export type RefineBarterSuggestionsInput = z.infer<typeof RefineBarterSuggestionsInputSchema>;

const RefineBarterSuggestionsOutputSchema = z.object({
  refinedSuggestions: z
    .string()
    .describe('The refined barter suggestions based on the user query.'),
});
export type RefineBarterSuggestionsOutput = z.infer<typeof RefineBarterSuggestionsOutputSchema>;

export async function refineBarterSuggestions(
  input: RefineBarterSuggestionsInput
): Promise<RefineBarterSuggestionsOutput> {
  return refineBarterSuggestionsFlow(input);
}

const refineBarterSuggestionsPrompt = ai.definePrompt({
  name: 'refineBarterSuggestionsPrompt',
  input: {schema: RefineBarterSuggestionsInputSchema},
  output: {schema: RefineBarterSuggestionsOutputSchema},
  prompt: `You are an expert in refining barter suggestions to improve relevance based on user preferences.

      The initial barter suggestions are as follows:
      {{{initialSuggestions}}}

      The user wants to refine the suggestions based on the following query:
      {{{refinementQuery}}}

      Based on the user's query, refine the initial suggestions to only include the most relevant options. Be concise.
      Refined Suggestions:`,
});

const refineBarterSuggestionsFlow = ai.defineFlow(
  {
    name: 'refineBarterSuggestionsFlow',
    inputSchema: RefineBarterSuggestionsInputSchema,
    outputSchema: RefineBarterSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await refineBarterSuggestionsPrompt(input);
    return output!;
  }
);
