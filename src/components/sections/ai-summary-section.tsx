"use client";

import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface AISummarySectionProps {
  summary: string;
  topPriorities: string[];
}

export function AISummarySection({ summary, topPriorities }: AISummarySectionProps) {
  return (
    <Card className="bg-gradient-to-br from-[var(--color-accent-subtle)] to-[var(--color-bg-primary)] border-[var(--color-accent)]/20">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
        </div>
        <div className="flex-grow min-w-0">
          <h2 className="font-semibold mb-2 flex items-center gap-2">
            Today&apos;s Focus
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] mb-3">
            {summary}
          </p>
          {topPriorities.length > 0 && (
            <div className="space-y-1">
              {topPriorities.map((priority, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 text-sm"
                >
                  <span className="font-medium text-[var(--color-accent)]">
                    {index + 1}.
                  </span>
                  <span>{priority}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
