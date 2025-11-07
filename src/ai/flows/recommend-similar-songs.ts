'use server';

/**
 * @fileOverview A flow to recommend similar songs based on the currently playing song.
 *
 * - recommendSimilarSongs - A function that recommends similar songs.
 * - RecommendSimilarSongsInput - The input type for the recommendSimilarSongs function.
 * - RecommendSimilarSongsOutput - The return type for the recommendSimilarSongs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarSongsInputSchema = z.object({
  songTitle: z.string().describe('The title of the currently playing song.'),
  artistName: z.string().describe('The name of the artist of the currently playing song.'),
  userTasteDescription: z
    .string()
    .describe('A description of the users musical taste.'),
});
export type RecommendSimilarSongsInput = z.infer<typeof RecommendSimilarSongsInputSchema>;

const RecommendSimilarSongsOutputSchema = z.object({
  recommendedSongs: z
    .array(z.string())
    .describe('A list of recommended songs similar to the input song.'),
});
export type RecommendSimilarSongsOutput = z.infer<typeof RecommendSimilarSongsOutputSchema>;

export async function recommendSimilarSongs(
  input: RecommendSimilarSongsInput
): Promise<RecommendSimilarSongsOutput> {
  return recommendSimilarSongsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarSongsPrompt',
  input: {schema: RecommendSimilarSongsInputSchema},
  output: {schema: RecommendSimilarSongsOutputSchema},
  prompt: `You are a music expert. The user is currently listening to "{{songTitle}}" by {{artistName}} and generally likes music described as {{userTasteDescription}}.

Recommend some similar songs the user might enjoy. List only the song names.`,
});

const recommendSimilarSongsFlow = ai.defineFlow(
  {
    name: 'recommendSimilarSongsFlow',
    inputSchema: RecommendSimilarSongsInputSchema,
    outputSchema: RecommendSimilarSongsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
