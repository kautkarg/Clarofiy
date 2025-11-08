'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating a new service listing.
 *
 * @exported
 * - `createServiceListing`: A function that takes `CreateServiceListingInput` and returns a `CreateServiceListingOutput`.
 * - `CreateServiceListingInput`: The input type for the `createServiceListing` function.
 * - `CreateServiceListingOutput`: The output type for the `createServiceListing` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateServiceListingInputSchema = z.object({
  title: z.string().describe('The title of the service listing.'),
  description: z.string().describe('A detailed description of the service offered.'),
  category: z.enum(['laundry', 'meals', 'tutoring', 'transport', 'other']).describe('The category of the service.'),
  price: z.number().describe('The price of the service in INR.'),
  priceUnit: z.enum(['per_month', 'per_day', 'per_hour', 'per_item', 'flat_fee']).describe('The unit for the price (e.g., per month, flat fee).'),
  providerId: z.string().describe('The ID of the user offering the service.'),
  imageUrls: z.array(z.string().url()).optional().describe('An array of URLs for images showcasing the service.'),
});

export type CreateServiceListingInput = z.infer<typeof CreateServiceListingInputSchema>;

const CreateServiceListingOutputSchema = z.object({
  listingId: z.string().describe('The ID of the newly created service listing.'),
  status: z.enum(['pending_approval', 'approved', 'rejected']).describe('The initial status of the listing.'),
});

export type CreateServiceListingOutput = z.infer<typeof CreateServiceListingOutputSchema>;

// This is a placeholder function. In a real application, you would save this to a database like Firestore.
async function saveServiceListingToDatabase(input: CreateServiceListingInput) {
    console.log("Saving service listing to database:", input);
    // Simulate database save and return a new ID and status.
    const newId = `service_${Math.random().toString(36).substring(2, 9)}`;
    return {
        listingId: newId,
        status: 'pending_approval' as const,
    };
}


export async function createServiceListing(
  input: CreateServiceListingInput
): Promise<CreateServiceListingOutput> {
  return createServiceListingFlow(input);
}

const createServiceListingFlow = ai.defineFlow(
  {
    name: 'createServiceListingFlow',
    inputSchema: CreateServiceListingInputSchema,
    outputSchema: CreateServiceListingOutputSchema,
  },
  async (input) => {
    // Here you would typically perform validation, and then save the data to your database.
    // For now, we'll just log it and return a mock response.
    
    const result = await saveServiceListingToDatabase(input);
    
    // You could also add a step here to notify admins of a new service needing approval.

    return result;
  }
);
