"use server";

import { suggestImprovementsFromSentiment } from "@/ai/flows/suggest-improvements-from-sentiment";
import { z } from "zod";

const journalSchema = z.object({
  content: z
    .string()
    .min(10, "Journal entry must be at least 10 characters long."),
});

export async function getSentimentAnalysis(journalContent: string) {
  try {
    const validation = journalSchema.safeParse({ content: journalContent });
    if (!validation.success) {
      return { error: validation.error.errors[0].message };
    }

    const analysis = await suggestImprovementsFromSentiment({
      journalEntry: journalContent,
    });
    return { data: analysis };
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return {
      error: "Failed to analyze sentiment. Please try again later.",
    };
  }
}
