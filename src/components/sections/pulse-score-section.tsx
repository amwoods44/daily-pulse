"use client";

import { Card } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, TrendingUp, TrendingDown } from "lucide-react";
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
  const isDown = scoreDiff < 0;

  const categories = [
    {
      name: "Responsiveness",
      key: "responsiveness",
      score: score.breakdown.responsiveness.score,
      max: score.breakdown.responsiveness.maxScore,
      color: "var(--color-accent)",
    },
    {
      name: "Commitments",
      key: "commitments",
      score: score.breakdown.commitments.score,
      max: score.breakdown.commitments.maxScore,
      color: "var(--color-success)",
    },
    {
      name: "Relationships",
      key: "relationships",
      score: score.breakdown.relationships.score,
      max: score.breakdown.relationships.maxScore,
      color: "var(--color-info)",
    },
    {
      name: "Health",
      key: "health",
      score: score.breakdown.health.score,
      max: score.breakdown.health.maxScore,
      color: "var(--color-warning)",
    },
    {
      name: "Life Admin",
      key: "lifeAdmin",
      score: score.breakdown.lifeAdmin.score,
      max: score.breakdown.lifeAdmin.maxScore,
      color: "var(--color-text-secondary)",
    },
  ];

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-6 p-4">
        {/* Score Ring */}
        <div className="flex-shrink-0">
          <ScoreRing score={score.total} size="lg" />
        </div>

        {/* Score Details */}
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-semibold">Today&apos;s Pulse</h2>
            {scoreDiff !== 0 && (
              <Badge variant={isUp ? "success" : "danger"}>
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
          <div className="space-y-2">
            {categories.map((cat) => (
              <div key={cat.key} className="flex items-center gap-2">
                <span className="text-xs text-[var(--color-text-secondary)] w-24 truncate">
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
                <span className="text-xs font-medium w-10 text-right">
                  {cat.score}/{cat.max}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Streak Banner */}
      {streak.currentStreak > 0 && (
        <div className="bg-[var(--color-warning-subtle)] px-4 py-2 flex items-center justify-between border-t border-[var(--color-border)]">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-[var(--color-warning)]" />
            <span className="text-sm font-medium">
              {streak.currentStreak} day streak
            </span>
          </div>
          <span className="text-xs text-[var(--color-text-secondary)]">
            Best: {streak.longestStreak} days
          </span>
        </div>
      )}
    </Card>
  );
}
