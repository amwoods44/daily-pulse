"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// =============================================================================
// SCORE RING — Clean, modern circular progress indicator
// =============================================================================

interface ScoreRingProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  className?: string;
  animated?: boolean;
  glowPulse?: boolean;
}

function getScoreColor(score: number): { color: string; label: string } {
  if (score >= 90) return { color: "var(--theme-success)", label: "Excellent" };
  if (score >= 80) return { color: "var(--theme-success)", label: "Good" };
  if (score >= 70) return { color: "var(--theme-warning)", label: "Okay" };
  if (score >= 50) return { color: "var(--theme-warning)", label: "Fair" };
  return { color: "var(--theme-danger)", label: "Needs Work" };
}

const sizeConfig = {
  sm: { size: 56, strokeWidth: 5, fontSize: "text-base", labelSize: "text-[10px]" },
  md: { size: 88, strokeWidth: 7, fontSize: "text-2xl", labelSize: "text-xs" },
  lg: { size: 120, strokeWidth: 8, fontSize: "text-3xl", labelSize: "text-sm" },
  xl: { size: 160, strokeWidth: 10, fontSize: "text-4xl", labelSize: "text-base" },
};

export function ScoreRing({
  score,
  maxScore = 100,
  size = "md",
  showLabel = true,
  className,
  animated = true,
  glowPulse = false,
}: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = React.useState(0);
  const config = sizeConfig[size];
  const radius = (config.size - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const displayScore = animated ? animatedScore : score;
  const percentage = Math.min(100, Math.max(0, (displayScore / maxScore) * 100));
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const { color, label } = getScoreColor(score);

  // Animate score on mount
  React.useEffect(() => {
    if (!animated) return;

    const duration = 800;
    const steps = 40;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, animated]);

  return (
    <div
      className={cn(
        "score-ring relative inline-flex items-center justify-center",
        animated && "animate-scale-in",
        glowPulse && "animate-pulse-subtle",
        className
      )}
    >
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
          stroke="var(--theme-bg-tertiary)"
          strokeWidth={config.strokeWidth}
        />

        {/* Progress circle — slightly imperfect for organic feel */}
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
          style={{
            filter: `drop-shadow(0 0 4px ${color})`,
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            "font-heading font-bold tabular-nums tracking-tight",
            config.fontSize
          )}
          style={{ color }}
        >
          {displayScore}
        </span>
        {showLabel && size !== "sm" && (
          <span
            className={cn(
              "text-[var(--theme-text-tertiary)] font-medium mt-0.5",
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
