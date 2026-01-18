"use client";

import { Card } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, TrendingUp, TrendingDown, Zap } from "lucide-react";
import type { PulseScore, StreakInfo } from "@/types";

interface PulseScoreSectionProps {
  score: PulseScore;
  streak: StreakInfo;
  previousScore?: number;
}

export function PulseScoreSection({
  score,
  streak,
  previousScore,
}: PulseScoreSectionProps) {
  const scoreDiff = previousScore ? score.total - previousScore : 0;
  const isUp = scoreDiff > 0;

  const categories = [
    {
      name: "Responsiveness",
      key: "responsiveness",
      score: score.breakdown.responsiveness.score,
      max: score.breakdown.responsiveness.maxScore,
      emoji: "💬",
    },
    {
      name: "Commitments",
      key: "commitments",
      score: score.breakdown.commitments.score,
      max: score.breakdown.commitments.maxScore,
      emoji: "✓",
    },
    {
      name: "Relationships",
      key: "relationships",
      score: score.breakdown.relationships.score,
      max: score.breakdown.relationships.maxScore,
      emoji: "💙",
    },
    {
      name: "Health",
      key: "health",
      score: score.breakdown.health.score,
      max: score.breakdown.health.maxScore,
      emoji: "💪",
    },
    {
      name: "Life Admin",
      key: "lifeAdmin",
      score: score.breakdown.lifeAdmin.score,
      max: score.breakdown.lifeAdmin.maxScore,
      emoji: "📋",
    },
  ];

  return (
    <Card variant="elevated" className="overflow-hidden animate-fade-in p-0">
      <div className="flex items-center gap-6 p-6">
        {/* Score Ring with glow */}
        <div className="flex-shrink-0">
          <ScoreRing score={score.total} size="lg" glowPulse animated />
        </div>

        {/* Score Details */}
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 mb-4">
            <div className="icon-badge-sm icon-badge">
              <Zap className="h-3.5 w-3.5" />
            </div>
            <h2 className="font-semibold">Today&apos;s Pulse</h2>
            {scoreDiff !== 0 && (
              <Badge variant={isUp ? "success" : "danger"} size="sm">
                {isUp ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {isUp ? "+" : ""}
                {scoreDiff}
              </Badge>
            )}
          </div>

          {/* Category Breakdown */}
          <div className="space-y-3">
            {categories.map((cat, index) => (
              <div
                key={cat.key}
                className="flex items-center gap-3 opacity-0 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms`, animationFillMode: "forwards" }}
              >
                <span className="text-sm w-5 text-center">{cat.emoji}</span>
                <span className="text-xs text-[var(--theme-text-secondary)] w-24 truncate font-medium">
                  {cat.name}
                </span>
                <div className="flex-grow">
                  <Progress
                    value={cat.score}
                    max={cat.max}
                    size="sm"
                    variant={
                      cat.score / cat.max >= 0.8
                        ? "success"
                        : cat.score / cat.max >= 0.6
                        ? "warning"
                        : "danger"
                    }
                  />
                </div>
                <span className="text-xs font-semibold w-10 text-right tabular-nums">
                  {cat.score}/{cat.max}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Streak Banner */}
      {streak.currentStreak > 0 && (
        <div
          className="px-6 py-3 flex items-center justify-between border-t border-[var(--theme-border-subtle)]"
          style={{
            background: "linear-gradient(90deg, rgba(245, 158, 11, 0.08) 0%, rgba(251, 191, 36, 0.04) 100%)",
          }}
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--theme-warning)]/20">
              <Flame className="h-3.5 w-3.5 text-[var(--theme-warning)]" />
            </div>
            <span className="text-sm font-semibold">
              {streak.currentStreak} day streak
            </span>
          </div>
          <span className="text-xs text-[var(--theme-text-tertiary)] font-medium">
            Best: {streak.longestStreak} days
          </span>
        </div>
      )}
    </Card>
  );
}
