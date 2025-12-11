"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { moods, type Mood } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Loader2,
  Smile,
  Frown,
  Feather,
  Flame,
  HeartPulse,
  Send,
} from "lucide-react";

const FormSchema = z.object({
  mood: z.enum(moods, { required_error: "Please select a mood." }),
  content: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

const moodIcons: Record<Mood, React.ReactNode> = {
  Happy: <Smile className="w-8 h-8" />,
  Energetic: <Flame className="w-8 h-8" />,
  Calm: <Feather className="w-8 h-8" />,
  Sad: <Frown className="w-8 h-8" />,
  Anxious: <HeartPulse className="w-8 h-8" />,
};

export function JournalForm({
  onSave,
  isSaving,
}: {
  onSave: (data: FormValues) => Promise<void>;
  isSaving: boolean;
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = (data: FormValues) => {
    onSave(data).then(() => {
      form.reset({ mood: data.mood, content: "" });
    });
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline">How are you feeling today?</CardTitle>
        <CardDescription>
          Log your mood and optionally write about your day.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="mood"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <div className="flex flex-wrap justify-center gap-4">
                    {moods.map((mood) => (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => field.onChange(mood)}
                        className={cn(
                          "flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 transition-all w-24 h-24 transform hover:scale-105",
                          field.value === mood
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
                        )}
                        aria-pressed={field.value === mood}
                      >
                        {moodIcons[mood]}
                        <span className="text-sm font-medium">{mood}</span>
                      </button>
                    ))}
                  </div>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <Textarea
                    placeholder="Tell me more about your day..."
                    className="resize-none"
                    rows={4}
                    {...field}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" disabled={isSaving || !form.formState.isValid}>
                {isSaving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                Save Entry
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
