"use client";

import { Card } from "@/components/ui/card";
import { Sparkles, ArrowRight } from "lucide-react";

interface AISummarySectionProps {
  summary: string;
  topPriorities: string[];
}

export function AISummarySection({ summary, topPriorities }: AISummarySectionProps) {
  return (
    <Card
      variant="highlight"
      className="animate-fade-in overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, rgba(102, 126, 234, 0.06) 0%, rgba(118, 75, 162, 0.03) 50%, rgba(255, 255, 255, 0) 100%)",
      }}
    >
      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top left, rgba(102, 126, 234, 0.15), transparent 50%)",
        }}
      />

      <div className="relative flex items-start gap-4">
        <div className="flex-shrink-0 icon-badge animate-float">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="flex-grow min-w-0">
          <h2 className="font-semibold mb-2 flex items-center gap-2 text-[15px]">
            <span className="gradient-text">Today&apos;s Focus</span>
          </h2>
          <p className="text-sm text-[var(--theme-text-secondary)] mb-4 leading-relaxed">
            {summary}
          </p>
          {topPriorities.length > 0 && (
            <div className="space-y-2.5">
              {topPriorities.map((priority, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-sm opacity-0 animate-fade-in group"
                  style={{ animationDelay: `${(index + 1) * 150}ms`, animationFillMode: "forwards" }}
                >
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    {index + 1}
                  </span>
                  <span className="flex-grow pt-0.5 group-hover:text-[var(--theme-text-primary)] transition-colors">
                    {priority}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--theme-text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
