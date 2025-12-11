"use client";

import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { JournalEntry, Mood } from "@/lib/types";
import {
  Smile,
  Frown,
  Feather,
  Flame,
  HeartPulse,
  BrainCircuit,
  Sparkles,
  Wand2,
} from "lucide-react";

const moodIcons: Record<Mood, React.ReactNode> = {
  Happy: <Smile className="w-6 h-6 text-[hsl(var(--chart-1))]" />,
  Energetic: <Flame className="w-6 h-6 text-[hsl(var(--chart-2))]" />,
  Sad: <Frown className="w-6 h-6 text-[hsl(var(--chart-3))]" />,
  Anxious: <HeartPulse className="w-6 h-6 text-[hsl(var(--chart-4))]" />,
  Calm: <Feather className="w-6 h-6 text-[hsl(var(--chart-5))]" />,
};

export function JournalHistory({ entries }: { entries: JournalEntry[] }) {
  if (entries.length === 0) {
    return null; // The parent component handles the empty state
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <Card key={entry.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                {moodIcons[entry.mood]}
                <div>
                  <CardTitle className="text-xl">{entry.mood}</CardTitle>
                  <CardDescription>
                    {format(entry.date, "MMMM d, yyyy - h:mm a")}
                  </CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {entry.content && (
              <p className="text-foreground/90 whitespace-pre-wrap">
                {entry.content}
              </p>
            )}

            {entry.analysis && (
              <Accordion type="single" collapsible className="w-full mt-4">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                    <div className="flex items-center gap-2">
                      <BrainCircuit className="h-4 w-4 text-primary" /> AI Insights
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 space-y-4 border-l pl-4 ml-2 border-primary/20">
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-accent" /> Key Themes
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {(entry.analysis.keyThemes || "")
                          .split(",")
                          .map(
                            (theme, i) =>
                              theme.trim() && (
                                <Badge key={i} variant="secondary">
                                  {theme.trim()}
                                </Badge>
                              )
                          )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-accent" /> Potential
                        Triggers
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {(entry.analysis.potentialTriggers || "")
                          .split(",")
                          .map(
                            (trigger, i) =>
                              trigger.trim() && (
                                <Badge key={i} variant="secondary">
                                  {trigger.trim()}
                                </Badge>
                              )
                          )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                        <Wand2 className="h-4 w-4 text-accent" /> Suggestions
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {entry.analysis.improvementSuggestions}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
