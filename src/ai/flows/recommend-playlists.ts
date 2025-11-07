// src/ai/flows/recommend-playlists.ts
'use server';
/**
 * @fileOverview A flow to recommend playlists based on user's listening history.
 *
 * - recommendPlaylists - A function that handles the playlist recommendation process.
 * - RecommendPlaylistsInput - The input type for the recommendPlaylists function.
 * - RecommendPlaylistsOutput - The return type for the recommendPlaylists function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPlaylistsInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe(
      'A comma-separated list of song titles and artists representing the user\'s listening history.'
    ),
  numberOfPlaylists: z
    .number()
    .default(3)
    .describe('The number of playlist recommendations to generate.'),
});
export type RecommendPlaylistsInput = z.infer<typeof RecommendPlaylistsInputSchema>;

const RecommendPlaylistsOutputSchema = z.array(
  z.object({
    title: z.string().describe('The title of the recommended playlist.'),
    description: z
      .string()
      .describe('A brief description of the recommended playlist.'),
    songs: z.array(
      z.string().describe('A list of song titles to include in the playlist.')
    ),
  })
);
export type RecommendPlaylistsOutput = z.infer<typeof RecommendPlaylistsOutputSchema>;

export async function recommendPlaylists(
  input: RecommendPlaylistsInput
): Promise<RecommendPlaylistsOutput> {
  return recommendPlaylistsFlow(input);
}

const recommendPlaylistsPrompt = ai.definePrompt({
  name: 'recommendPlaylistsPrompt',
  input: {schema: RecommendPlaylistsInputSchema},
  output: {schema: RecommendPlaylistsOutputSchema},
  prompt: `You are a playlist curator who recommends playlists based on user's listening history.

  Given the following listening history: {{{listeningHistory}}}

  Recommend {{numberOfPlaylists}} playlists that the user might enjoy.  Each playlist should have a title, a description, and a list of songs.  Format your response as a JSON array of playlists.

  Make sure each playlist has at least 3 songs.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const recommendPlaylistsFlow = ai.defineFlow(
  {
    name: 'recommendPlaylistsFlow',
    inputSchema: RecommendPlaylistsInputSchema,
    outputSchema: RecommendPlaylistsOutputSchema,
  },
  async input => {
    const {output} = await recommendPlaylistsPrompt(input);
    return output!;
  }
);
