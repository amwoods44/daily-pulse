"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  className?: string;
}

function getScoreColor(score: number): string {
  if (score >= 90) return "var(--color-score-excellent)";
  if (score >= 80) return "var(--color-score-good)";
  if (score >= 70) return "var(--color-score-okay)";
  if (score >= 50) return "var(--color-score-poor)";
  return "var(--color-score-critical)";
}

function getScoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Good";
  if (score >= 70) return "Okay";
  if (score >= 50) return "Needs Work";
  return "Critical";
}

const sizeConfig = {
  sm: { size: 48, strokeWidth: 4, fontSize: "text-sm", labelSize: "text-[10px]" },
  md: { size: 80, strokeWidth: 6, fontSize: "text-2xl", labelSize: "text-xs" },
  lg: { size: 120, strokeWidth: 8, fontSize: "text-4xl", labelSize: "text-sm" },
  xl: { size: 160, strokeWidth: 10, fontSize: "text-5xl", labelSize: "text-base" },
};

export function ScoreRing({
  score,
  maxScore = 100,
  size = "md",
  showLabel = true,
  className,
}: ScoreRingProps) {
  const config = sizeConfig[size];
  const radius = (config.size - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percentage = Math.min(100, Math.max(0, (score / maxScore) * 100));
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={config.size}
        height={config.size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={config.size / 2}
          cy={config.size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-bg-tertiary)"
          strokeWidth={config.strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={config.size / 2}
          cy={config.size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={config.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn("font-bold", config.fontSize)}
          style={{ color }}
        >
          {score}
        </span>
        {showLabel && size !== "sm" && (
          <span
            className={cn(
              "text-[var(--color-text-secondary)]",
              config.labelSize
            )}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
