'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a compelling listing description based on input information.
 *
 * The flow takes in information about a hostel or PG listing, such as its name, location, amenities, and pricing, and generates
 * a description that highlights the listing's key features and benefits.
 *
 * @exported
 * - `generateListingDescription`: A function that takes `ListingDescriptionInput` and returns a `ListingDescriptionOutput`.
 * - `ListingDescriptionInput`: The input type for the `generateListingDescription` function.
 * - `ListingDescriptionOutput`: The output type for the `generateListingDescription` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ListingDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the hostel or PG listing.'),
  location: z.string().describe('The city and area where the listing is located.'),
  amenities: z
    .string()
    .describe(
      'A comma-separated list of amenities offered by the listing (e.g., Wi-Fi, laundry, meals).'
    ),
  pricing: z.string().describe('The pricing details for the listing (e.g., rent per month).'),
  genderPreference: z
    .string()
    .describe('The gender preference for the listing (e.g., male, female, co-ed).'),
  descriptionPreferences: z
    .string()
    .optional()
    .describe(
      'Any specific preferences or requirements for the description (e.g., highlight a specific feature).' 
    ),
});

export type ListingDescriptionInput = z.infer<typeof ListingDescriptionInputSchema>;

const ListingDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated description for the listing.'),
});

export type ListingDescriptionOutput = z.infer<typeof ListingDescriptionOutputSchema>;

export async function generateListingDescription(
  input: ListingDescriptionInput
): Promise<ListingDescriptionOutput> {
  return listingDescriptionFlow(input);
}

const listingDescriptionPrompt = ai.definePrompt({
  name: 'listingDescriptionPrompt',
  input: {schema: ListingDescriptionInputSchema},
  output: {schema: ListingDescriptionOutputSchema},
  prompt: `You are a professional copywriter specializing in real estate and accommodation listings. Your task is to create a compelling and attractive description for a hostel or PG listing based on the provided information.

  Listing Name: {{name}}
  Location: {{location}}
  Amenities: {{amenities}}
  Pricing: {{pricing}}
  Gender Preference: {{genderPreference}}
  Description Preferences: {{descriptionPreferences}}

  Write a description that is engaging, informative, and highlights the key features and benefits of the listing.  Focus on attracting potential residents. The description should be approximately 100-150 words long.
`,
});

const listingDescriptionFlow = ai.defineFlow(
  {
    name: 'listingDescriptionFlow',
    inputSchema: ListingDescriptionInputSchema,
    outputSchema: ListingDescriptionOutputSchema,
  },
  async input => {
    const {output} = await listingDescriptionPrompt(input);
    return output!;
  }
);
