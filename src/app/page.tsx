"use client";

import { useState } from "react";
import type { JournalEntry, Mood } from "@/lib/types";
import { getSentimentAnalysis } from "@/app/actions";

import { Header } from "@/components/header";
import { JournalForm } from "@/components/journal-form";
import { MoodChart } from "@/components/mood-chart";
import { JournalHistory } from "@/components/journal-history";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { BookHeart } from "lucide-react";

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSaveEntry = async ({
    mood,
    content,
  }: {
    mood: Mood;
    content: string;
  }) => {
    setIsSaving(true);

    let analysisData;
    if (content && content.trim().length > 0) {
      const result = await getSentimentAnalysis(content);
      if (result.error) {
        toast({
          title: "Analysis Error",
          description: result.error,
          variant: "destructive",
        });
        // Don't block saving the entry if analysis fails
      } else {
        analysisData = result.data;
      }
    }

    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date(),
      mood,
      content,
      analysis: analysisData,
    };

    setEntries((prevEntries) => [newEntry, ...prevEntries]);
    setIsSaving(false);
    toast({
      title: "Entry Saved",
      description: "Your mood and journal have been logged.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <JournalForm onSave={handleSaveEntry} isSaving={isSaving} />

          {entries.length > 0 ? (
            <Tabs defaultValue="history" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="history">History</TabsTrigger>
                <TabsTrigger value="trends">Trends</TabsTrigger>
              </TabsList>
              <TabsContent value="history" className="mt-4">
                <JournalHistory entries={entries} />
              </TabsContent>
              <TabsContent value="trends" className="mt-4">
                <MoodChart entries={entries} />
              </TabsContent>
            </Tabs>
          ) : (
            <div className="text-center py-16 px-6 bg-card rounded-lg border border-dashed">
              <BookHeart className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                Start Your Journey
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Log your first mood to see your history and trends here.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
