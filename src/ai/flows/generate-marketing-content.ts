'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating marketing content from a drink description.
 *
 * generateMarketingContent - A function that generates marketing content based on a drink description.
 * GenerateMarketingContentInput - The input type for the generateMarketingContent function.
 * GenerateMarketingContentOutput - The return type for the generateMarketingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingContentInputSchema = z.object({
  drinkName: z.string().describe('The name of the drink.'),
  drinkDescription: z.string().describe('A description of the drink (1-3 sentences).'),
});
export type GenerateMarketingContentInput = z.infer<typeof GenerateMarketingContentInputSchema>;

const GenerateMarketingContentOutputSchema = z.object({
  marketingContent: z.string().describe('Marketing content generated from the drink description.'),
});
export type GenerateMarketingContentOutput = z.infer<typeof GenerateMarketingContentOutputSchema>;

export async function generateMarketingContent(input: GenerateMarketingContentInput): Promise<GenerateMarketingContentOutput> {
  return generateMarketingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingContentPrompt',
  input: {schema: GenerateMarketingContentInputSchema},
  output: {schema: GenerateMarketingContentOutputSchema},
  prompt: `You are a marketing expert for CocaCola.
  Generate compelling marketing content for the following drink, based on its name and description.

  Drink Name: {{{drinkName}}}
  Description: {{{drinkDescription}}}

  Marketing Content:`,
});

const generateMarketingContentFlow = ai.defineFlow(
  {
    name: 'generateMarketingContentFlow',
    inputSchema: GenerateMarketingContentInputSchema,
    outputSchema: GenerateMarketingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
