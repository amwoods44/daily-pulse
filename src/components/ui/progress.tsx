"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// =============================================================================
// PROGRESS BAR — Organic, like colored ink
// =============================================================================

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: "default" | "success" | "warning" | "danger" | "gradient";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animated?: boolean;
}

const variantColors: Record<string, string> = {
  default: "var(--theme-accent)",
  success: "var(--theme-success)",
  warning: "var(--theme-warning)",
  danger: "var(--theme-danger)",
  gradient: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-secondary))",
};

const sizeHeights = {
  sm: "h-1.5",
  md: "h-2",
  lg: "h-2.5",
};

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value,
      max = 100,
      variant = "default",
      size = "md",
      showLabel = false,
      animated = true,
      ...props
    },
    ref
  ) => {
    const [animatedValue, setAnimatedValue] = React.useState(0);
    const percentage = Math.min(100, Math.max(0, ((animated ? animatedValue : value) / max) * 100));
    const color = variantColors[variant];

    React.useEffect(() => {
      if (!animated) return;

      const duration = 400;
      const steps = 20;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setAnimatedValue(value);
          clearInterval(timer);
        } else {
          setAnimatedValue(current);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [value, animated]);

    return (
      <div className={cn("w-full", className)} ref={ref} {...props}>
        <div
          className={cn(
            "progress-bar w-full overflow-hidden rounded-full bg-[var(--theme-bg-tertiary)]",
            sizeHeights[size]
          )}
        >
          <div
            className="progress-fill h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${percentage}%`,
              ...(variant === "gradient"
                ? { background: color }
                : { backgroundColor: color }),
            }}
          />
        </div>
        {showLabel && (
          <div className="mt-1.5 flex justify-between text-xs text-[var(--theme-text-tertiary)]">
            <span className="font-medium tabular-nums">{value}</span>
            <span className="tabular-nums">{max}</span>
          </div>
        )}
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
