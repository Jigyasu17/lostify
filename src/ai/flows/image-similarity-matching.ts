'use server';

/**
 * @fileOverview Image similarity matching AI agent.
 *
 * - findSimilarItems - A function that handles the image similarity matching process.
 * - FindSimilarItemsInput - The input type for the findSimilarItems function.
 * - FindSimilarItemsOutput - The return type for the findSimilarItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindSimilarItemsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a lost item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FindSimilarItemsInput = z.infer<typeof FindSimilarItemsInputSchema>;

const FindSimilarItemsOutputSchema = z.object({
  similarItems: z
    .array(
      z.object({
        postId: z.string().describe('The ID of the similar item post.'),
        similarityScore: z
          .number()
          .describe('A score indicating the similarity between the images.'),
      })
    )
    .describe('A list of similar items found in the database.'),
});
export type FindSimilarItemsOutput = z.infer<typeof FindSimilarItemsOutputSchema>;

export async function findSimilarItems(input: FindSimilarItemsInput): Promise<FindSimilarItemsOutput> {
  return findSimilarItemsFlow(input);
}

const findSimilarItemsPrompt = ai.definePrompt({
  name: 'findSimilarItemsPrompt',
  input: {schema: FindSimilarItemsInputSchema},
  output: {schema: FindSimilarItemsOutputSchema},
  prompt: `You are an AI assistant designed to find similar items based on image analysis.

  Given the image of a lost item, analyze the image and identify potential matches from existing found items in the database.
  Return a list of similar items with their post IDs and a similarity score.

  Lost Item Image: {{media url=photoDataUri}}

  Only return the post IDs and similarity scores of items you judge to be a good match.
  Do not return items that are not similar.

  Format your response as a JSON object.  The "similarItems" field should be an array of objects, where each object has a "postId" and a "similarityScore".
  `,
});

const findSimilarItemsFlow = ai.defineFlow(
  {
    name: 'findSimilarItemsFlow',
    inputSchema: FindSimilarItemsInputSchema,
    outputSchema: FindSimilarItemsOutputSchema,
  },
  async input => {
    const {output} = await findSimilarItemsPrompt(input);
    return output!;
  }
);
