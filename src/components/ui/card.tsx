import * as React from "react";
import { cn } from "@/lib/utils";

// =============================================================================
// CARD — The signature paper card look
// =============================================================================

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "paper" | "elevated" | "flat" | "default" | "highlight";
  hover?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "paper", hover = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        // Base
        "rounded-[var(--radius-lg)] p-5",
        // Variants
        (variant === "paper" || variant === "default") && "card-paper",
        variant === "elevated" && "card-elevated",
        variant === "flat" && "bg-[var(--theme-bg-tertiary)] border-none",
        variant === "highlight" && "card-paper border-l-4 border-l-[var(--theme-accent)]",
        // Hover effect
        hover && "cursor-pointer hover:-translate-y-0.5",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

// =============================================================================
// CARD HEADER
// =============================================================================

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-4", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// =============================================================================
// CARD TITLE — Serif font with optional icon
// =============================================================================

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  icon?: React.ReactNode;
  iconVariant?: "default" | "gradient";
  action?: React.ReactNode;
}

const CardTitle = React.forwardRef<HTMLParagraphElement, CardTitleProps>(
  ({ className, icon, iconVariant = "default", action, children, ...props }, ref) => (
    <div className="flex items-center justify-between">
      <h3
        ref={ref}
        className={cn(
          "font-heading text-lg font-semibold tracking-tight flex items-center gap-3",
          className
        )}
        {...props}
      >
        {icon && (
          <span className={cn(
            "section-icon",
            iconVariant === "gradient" && "bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-secondary)] text-white"
          )}>
            {icon}
          </span>
        )}
        {children}
      </h3>
      {action}
    </div>
  )
);
CardTitle.displayName = "CardTitle";

// =============================================================================
// CARD DESCRIPTION
// =============================================================================

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[var(--theme-text-secondary)] mt-1", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// =============================================================================
// CARD CONTENT
// =============================================================================

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
));
CardContent.displayName = "CardContent";

// =============================================================================
// CARD FOOTER
// =============================================================================

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center pt-4 border-t border-[var(--theme-border-subtle)] mt-4",
      className
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
