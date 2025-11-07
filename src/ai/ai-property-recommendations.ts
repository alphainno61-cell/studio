'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered property recommendations
 * based on user search history and preferences.
 *
 * - aiPropertyRecommendations - The main function to get property recommendations.
 * - AIPropertyRecommendationsInput - The input type for the aiPropertyRecommendations function.
 * - AIPropertyRecommendationsOutput - The output type for the aiPropertyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPropertyRecommendationsInputSchema = z.object({
  searchHistory: z
    .string()
    .describe(
      'A string containing the user search history, including locations, property types, price ranges, and amenities.'
    ),
  preferences: z
    .string()
    .describe(
      'A string containing the users stated preferences for properties, such as preferred style, size, and location.'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of property recommendations to generate.'),
});
export type AIPropertyRecommendationsInput = z.infer<typeof AIPropertyRecommendationsInputSchema>;

const AIPropertyRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of property descriptions that match the user preferences.'),
});
export type AIPropertyRecommendationsOutput = z.infer<typeof AIPropertyRecommendationsOutputSchema>;

export async function aiPropertyRecommendations(
  input: AIPropertyRecommendationsInput
): Promise<AIPropertyRecommendationsOutput> {
  return aiPropertyRecommendationsFlow(input);
}

const propertyRecommendationsPrompt = ai.definePrompt({
  name: 'propertyRecommendationsPrompt',
  input: {schema: AIPropertyRecommendationsInputSchema},
  output: {schema: AIPropertyRecommendationsOutputSchema},
  prompt: `You are an expert real estate agent providing property recommendations based on user search history and stated preferences.

  Based on the following search history: {{{searchHistory}}}
  And these stated preferences: {{{preferences}}}
  Recommend {{numberOfRecommendations}} properties that the user may be interested in. Describe the properties in detail.
  Make sure that these properties match the user's search history and preferences.
  Make each recommendation unique.

  Ensure the recommendations are tailored to the user's taste and needs. Consider a variety of property types and locations.
  Response must only include the list of recommended properties.
`,
});

const aiPropertyRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiPropertyRecommendationsFlow',
    inputSchema: AIPropertyRecommendationsInputSchema,
    outputSchema: AIPropertyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await propertyRecommendationsPrompt(input);
    return output!;
  }
);
