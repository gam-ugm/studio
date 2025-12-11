import type { SuggestImprovementsFromSentimentOutput } from "@/ai/flows/suggest-improvements-from-sentiment";

export const moods = ["Happy", "Energetic", "Calm", "Sad", "Anxious"] as const;
export type Mood = (typeof moods)[number];

export type JournalEntry = {
  id: string;
  date: Date;
  mood: Mood;
  content: string;
  analysis?: SuggestImprovementsFromSentimentOutput;
};
