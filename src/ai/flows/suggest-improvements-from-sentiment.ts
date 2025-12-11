'use server';

/**
 * @fileOverview AI-powered sentiment analysis and mood improvement suggestions.
 *
 * - suggestImprovementsFromSentiment - Analyzes journal entries to suggest mood improvements.
 * - SuggestImprovementsFromSentimentInput - The input type for suggestImprovementsFromSentiment.
 * - SuggestImprovementsFromSentimentOutput - The return type for suggestImprovementsFromSentiment.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovementsFromSentimentInputSchema = z.object({
  journalEntry: z
    .string()
    .describe('The user journal entry to analyze for sentiment.'),
});
export type SuggestImprovementsFromSentimentInput = z.infer<
  typeof SuggestImprovementsFromSentimentInputSchema
>;

const SuggestImprovementsFromSentimentOutputSchema = z.object({
  sentiment: z.string().describe('The overall sentiment of the journal entry.'),
  keyThemes: z
    .string()
    .describe('The key themes identified in the journal entry.'),
  potentialTriggers: z
    .string()
    .describe('Potential triggers identified in the journal entry.'),
  improvementSuggestions: z
    .string()
    .describe(
      'Suggestions for improving mood based on the sentiment analysis.'
    ),
});
export type SuggestImprovementsFromSentimentOutput = z.infer<
  typeof SuggestImprovementsFromSentimentOutputSchema
>;

export async function suggestImprovementsFromSentiment(
  input: SuggestImprovementsFromSentimentInput
): Promise<SuggestImprovementsFromSentimentOutput> {
  return suggestImprovementsFromSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImprovementsFromSentimentPrompt',
  input: {schema: SuggestImprovementsFromSentimentInputSchema},
  output: {schema: SuggestImprovementsFromSentimentOutputSchema},
  prompt: `You are an AI assistant designed to analyze user journal entries
and provide personalized suggestions for improving their mood.

Analyze the following journal entry:

Journal Entry: {{{journalEntry}}}

Identify the key themes, overall sentiment, and potential triggers
within the journal entry. Based on your analysis, provide actionable
and specific suggestions for improving the user's mood and overall
well-being. The improvementSuggestions field should be direct and
concise.

Respond in the requested JSON format.`,
});

const suggestImprovementsFromSentimentFlow = ai.defineFlow(
  {
    name: 'suggestImprovementsFromSentimentFlow',
    inputSchema: SuggestImprovementsFromSentimentInputSchema,
    outputSchema: SuggestImprovementsFromSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
