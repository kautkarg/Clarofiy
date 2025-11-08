'use server';

/**
 * @fileOverview A personalized listing recommendation AI agent.
 *
 * - getPersonalizedListingRecommendations - A function that retrieves personalized listing recommendations based on user interactions.
 * - PersonalizedListingRecommendationsInput - The input type for the getPersonalizedListingRecommendations function.
 * - PersonalizedListingRecommendationsOutput - The return type for the getPersonalizedListingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedListingRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to generate recommendations.'),
  pastInteractions: z
    .array(
      z.object({
        listingId: z.string().describe('The ID of the listing the user interacted with.'),
        interactionType: z
          .enum(['view', 'save'])
          .describe('The type of interaction (view or save).'),
        timestamp: z.string().datetime().describe('The timestamp of the interaction.'),
      })
    )
    .describe('A list of the user past interactions with listings.'),
  listingDetails: z
    .array(
      z.object({
        listingId: z.string().describe('The ID of the listing.'),
        description: z.string().describe('The description of the listing.'),
        amenities: z.array(z.string()).describe('A list of amenities offered by the listing.'),
        pricing: z.number().describe('The pricing of the listing.'),
        genderPreference: z
          .enum(['male', 'female', 'any'])
          .describe('The gender preference of the listing.'),
        geolocation: z
          .object({
            latitude: z.number(),
            longitude: z.number(),
          })
          .describe('The geolocation of the listing.'),
      })
    )
    .describe('A list of listing details to be used for generating recommendations.'),
});

export type PersonalizedListingRecommendationsInput = z.infer<
  typeof PersonalizedListingRecommendationsInputSchema
>;

const PersonalizedListingRecommendationsOutputSchema = z.object({
  recommendedListingIds: z
    .array(z.string())
    .describe('A list of listing IDs recommended for the user, ordered by relevance.'),
});

export type PersonalizedListingRecommendationsOutput = z.infer<
  typeof PersonalizedListingRecommendationsOutputSchema
>;

export async function getPersonalizedListingRecommendations(
  input: PersonalizedListingRecommendationsInput
): Promise<PersonalizedListingRecommendationsOutput> {
  return personalizedListingRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedListingRecommendationsPrompt',
  input: {schema: PersonalizedListingRecommendationsInputSchema},
  output: {schema: PersonalizedListingRecommendationsOutputSchema},
  prompt: `You are an expert recommendation system designed to provide personalized listing recommendations to users.

  Based on the user's past interactions with listings (views, saved listings, etc.) and the details of available listings, you will generate a list of listing IDs that are most relevant to the user's needs.

  User ID: {{{userId}}}

  Past Interactions:
  {{#each pastInteractions}}
  - Listing ID: {{{listingId}}}, Interaction Type: {{{interactionType}}}, Timestamp: {{{timestamp}}}
  {{/each}}

  Listing Details:
  {{#each listingDetails}}
  - Listing ID: {{{listingId}}}, Description: {{{description}}}, Amenities: {{{amenities}}}, Pricing: {{{pricing}}}, Gender Preference: {{{genderPreference}}}, Geolocation: {{{geolocation.latitude}}}, {{{geolocation.longitude}}}
  {{/each}}

  Please provide a list of listing IDs that you recommend for the user, ordered by relevance.  Prioritize listings that are similar to those the user has saved or viewed in the past, considering factors such as amenities, pricing, gender preference, and location. Consider the user's history to help decide what they are looking for.

  Ensure that the recommendations are tailored to the user's specific needs and preferences, as indicated by their past interactions and the details of the available listings.
  The response MUST be a JSON array of listing IDs.
  `,
});

const personalizedListingRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedListingRecommendationsFlow',
    inputSchema: PersonalizedListingRecommendationsInputSchema,
    outputSchema: PersonalizedListingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
