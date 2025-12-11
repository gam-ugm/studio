'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of user journal entries.
 *
 * analyzeJournalEntrySentiment - Analyzes the sentiment of a journal entry and identifies key themes and potential triggers.
 * AnalyzeJournalEntrySentimentInput - The input type for the analyzeJournalEntrySentiment function.
 * AnalyzeJournalEntrySentimentOutput - The return type for the analyzeJournalEntrySentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJournalEntrySentimentInputSchema = z.object({
  journalEntry: z
    .string()
    .describe('The journal entry to analyze.'),
});
export type AnalyzeJournalEntrySentimentInput = z.infer<typeof AnalyzeJournalEntrySentimentInputSchema>;

const AnalyzeJournalEntrySentimentOutputSchema = z.object({
  sentiment: z
    .string()
    .describe('The overall sentiment of the journal entry (e.g., positive, negative, neutral).'),
  themes: z
    .array(z.string())
    .describe('Key themes or topics discussed in the journal entry.'),
  potentialTriggers: z
    .array(z.string())
    .describe('Potential triggers or events that may have influenced the user’s mood.'),
  suggestedImprovements: z
    .string()
    .describe('Suggestions for improvements based on the sentiment analysis.'),
});
export type AnalyzeJournalEntrySentimentOutput = z.infer<typeof AnalyzeJournalEntrySentimentOutputSchema>;

export async function analyzeJournalEntrySentiment(input: AnalyzeJournalEntrySentimentInput): Promise<AnalyzeJournalEntrySentimentOutput> {
  return analyzeJournalEntrySentimentFlow(input);
}

const analyzeJournalEntrySentimentPrompt = ai.definePrompt({
  name: 'analyzeJournalEntrySentimentPrompt',
  input: {schema: AnalyzeJournalEntrySentimentInputSchema},
  output: {schema: AnalyzeJournalEntrySentimentOutputSchema},
  prompt: `Analyze the following journal entry to identify the main sentiments, themes, and potential triggers. Also, suggest improvements to the user based on your analysis.

Journal Entry:
{{journalEntry}}

Output should be formatted as a JSON object that conforms to the AnalyzeJournalEntrySentimentOutputSchema schema, with descriptions from the schema:
Sentiment: (The overall sentiment of the journal entry)
Themes: (Key themes or topics discussed in the journal entry)
Potential Triggers: (Potential triggers or events that may have influenced the user’s mood)
Suggested Improvements: (Suggestions for improvements based on the sentiment analysis)
`,
});

const analyzeJournalEntrySentimentFlow = ai.defineFlow(
  {
    name: 'analyzeJournalEntrySentimentFlow',
    inputSchema: AnalyzeJournalEntrySentimentInputSchema,
    outputSchema: AnalyzeJournalEntrySentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzeJournalEntrySentimentPrompt(input);
    return output!;
  }
);
