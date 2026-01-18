"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

// =============================================================================
// BUTTON — Warm, tactile, inviting
// =============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "link" | "outline" | "default" | "premium";
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      isLoading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "active:scale-[0.98]",

          // Variants
          variant === "primary" && "btn-primary",
          (variant === "secondary" || variant === "default") && "btn-secondary",
          variant === "ghost" && "btn-ghost",
          variant === "outline" && [
            "border border-[var(--theme-border)] bg-transparent text-[var(--theme-text-primary)]",
            "hover:bg-[var(--theme-bg-secondary)] rounded-[var(--radius-md)]",
          ],
          variant === "premium" && [
            "bg-gradient-to-r from-[var(--theme-accent)] to-[var(--theme-accent-secondary)]",
            "text-white border-none rounded-[var(--radius-md)] shadow-md",
            "hover:shadow-lg hover:brightness-110",
          ],
          variant === "danger" && [
            "bg-[var(--theme-danger)] text-white border-none rounded-[var(--radius-md)]",
            "hover:bg-[#a04440] shadow-sm",
          ],
          variant === "link" && [
            "text-[var(--theme-accent)] underline-offset-4 hover:underline",
            "p-0 h-auto bg-transparent border-none",
          ],

          // Sizes
          size === "default" && "h-10 px-4 py-2 text-sm rounded-[var(--radius-md)]",
          size === "sm" && "h-8 px-3 text-xs rounded-[var(--radius-sm)]",
          size === "lg" && "h-12 px-6 text-base rounded-[var(--radius-md)]",
          size === "icon" && "h-10 w-10 rounded-[var(--radius-md)]",
          size === "icon-sm" && "h-8 w-8 rounded-[var(--radius-sm)]",

          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
