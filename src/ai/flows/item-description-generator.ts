'use server';

/**
 * @fileOverview AI flow for generating item descriptions based on a short item name.
 *
 * - generateItemDescription - Generates a detailed item description.
 * - ItemDescriptionInput - The input type for the generateItemDescription function.
 * - ItemDescriptionOutput - The return type for the generateItem-description-generator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ItemDescriptionInputSchema = z.object({
  itemName: z.string().describe('The name of the item to describe.'),
});

export type ItemDescriptionInput = z.infer<typeof ItemDescriptionInputSchema>;

const ItemDescriptionOutputSchema = z.object({
  description: z.string().describe('A detailed description of the item.'),
});

export type ItemDescriptionOutput = z.infer<typeof ItemDescriptionOutputSchema>;

export async function generateItemDescription(input: ItemDescriptionInput): Promise<ItemDescriptionOutput> {
  return itemDescriptionGeneratorFlow(input);
}

const itemDescriptionPrompt = ai.definePrompt({
  name: 'itemDescriptionPrompt',
  input: {schema: ItemDescriptionInputSchema},
  output: {schema: ItemDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in writing compelling item descriptions for online marketplaces.

  Based on the item name provided, create a detailed and engaging description that highlights the item's key features, benefits, and unique selling points.

  Item Name: {{{itemName}}}
  `,
});

const itemDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'itemDescriptionGeneratorFlow',
    inputSchema: ItemDescriptionInputSchema,
    outputSchema: ItemDescriptionOutputSchema,
  },
  async input => {
    const {output} = await itemDescriptionPrompt(input);
    return output!;
  }
);
