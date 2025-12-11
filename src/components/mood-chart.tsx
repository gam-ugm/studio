"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import type { JournalEntry } from "@/lib/types";
import { moods } from "@/lib/types";
import { useMemo } from "react";

const chartConfig = {
  count: {
    label: "Count",
  },
  Happy: {
    label: "Happy",
    color: "hsl(var(--chart-1))",
  },
  Energetic: {
    label: "Energetic",
    color: "hsl(var(--chart-2))",
  },
  Sad: {
    label: "Sad",
    color: "hsl(var(--chart-3))",
  },
  Anxious: {
    label: "Anxious",
    color: "hsl(var(--chart-4))",
  },
  Calm: {
    label: "Calm",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig;

export function MoodChart({ entries }: { entries: JournalEntry[] }) {
  const chartData = useMemo(() => {
    const moodCounts = moods.reduce((acc, mood) => {
      acc[mood] = 0;
      return acc;
    }, {} as Record<string, number>);

    entries.forEach((entry) => {
      if (entry.mood in moodCounts) {
        moodCounts[entry.mood]++;
      }
    });

    return moods.map((mood) => ({
      mood,
      count: moodCounts[mood],
      fill: `var(--color-${mood})`,
    }));
  }, [entries]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mood Trends</CardTitle>
        <CardDescription>
          A summary of your logged moods over time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ top: 20, left: -24, right: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="mood"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              dataKey="count"
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              width={24}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="count" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
