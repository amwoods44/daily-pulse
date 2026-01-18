import * as React from "react";
import { cn } from "@/lib/utils";

// =============================================================================
// BADGE — Soft, label-like
// =============================================================================

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "accent" | "success" | "warning" | "danger" | "info";
  size?: "default" | "sm" | "lg";
  dot?: boolean;
  dotColor?: string;
}

function Badge({
  className,
  variant = "default",
  size = "default",
  dot,
  dotColor,
  children,
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "badge",
        variant === "default" && "badge-default",
        variant === "secondary" && "bg-[var(--theme-bg-tertiary)] text-[var(--theme-text-secondary)] border border-[var(--theme-border-subtle)]",
        variant === "accent" && "badge-accent",
        variant === "success" && "badge-success",
        variant === "warning" && "badge-warning",
        variant === "danger" && "badge-danger",
        variant === "info" && "bg-[var(--theme-info-subtle)] text-[var(--theme-info)]",

        // Sizes
        size === "default" && "px-2.5 py-0.5 text-xs",
        size === "sm" && "px-2 py-0.5 text-[10px]",
        size === "lg" && "px-3 py-1 text-sm",

        className
      )}
      {...props}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full mr-1.5"
          style={{ backgroundColor: dotColor || "currentColor" }}
        />
      )}
      {children}
    </div>
  );
}

export { Badge };
