"use client";

import { useMemo } from "react";
import { generateContextualFlair, type ContextualFlair, type HeaderAccent, type AmbientIcon } from "@/lib/contextual-flair";
import type { DailyBriefing } from "@/types";

interface ContextualFlairDisplayProps {
  briefing: DailyBriefing;
}

export function useContextualFlair(briefing: DailyBriefing): ContextualFlair {
  return useMemo(() => generateContextualFlair(briefing), [briefing]);
}

// Header accent with animation
export function HeaderAccentDisplay({ accent }: { accent: HeaderAccent }) {
  const animationClass = {
    bounce: "animate-bounce",
    wiggle: "animate-wiggle",
    pulse: "animate-pulse",
    float: "animate-float",
    none: "",
  }[accent.animation || "none"];

  return (
    <div className="header-accent group">
      <span className={`text-2xl ${animationClass}`}>{accent.emoji}</span>
      {accent.tooltip && (
        <div className="header-accent-tooltip">{accent.tooltip}</div>
      )}
    </div>
  );
}

// Floating ambient icons
export function AmbientIconsDisplay({ icons }: { icons: AmbientIcon[] }) {
  return (
    <>
      {icons.map((icon, index) => (
        <div
          key={index}
          className={`ambient-icon ${icon.animation ? "animate" : ""}`}
          style={{
            left: icon.position.x,
            top: icon.position.y,
            opacity: icon.opacity,
            fontSize: icon.size === "lg" ? "2rem" : icon.size === "md" ? "1.5rem" : "1.25rem",
          }}
        >
          {icon.emoji}
        </div>
      ))}
    </>
  );
}

// Occasion banner for holidays/achievements
export function OccasionBanner({ occasion }: { occasion: ContextualFlair["occasion"] }) {
  if (!occasion) return null;

  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium animate-fade-in"
      style={{
        background: occasion.color || "var(--theme-accent-subtle)",
        color: "var(--theme-accent)",
      }}
    >
      <span>{occasion.emoji}</span>
      <span>{occasion.message}</span>
    </div>
  );
}

// Personalized greeting with flair
export function PersonalizedGreeting({
  name,
  flair,
}: {
  name: string;
  flair: ContextualFlair;
}) {
  const baseGreeting = getTimeBasedGreeting();
  const greeting = flair.greeting || baseGreeting;

  return (
    <div>
      <h1 className="greeting flex items-center gap-2">
        <span>{greeting}, {name}</span>
        {flair.greetingEmoji && (
          <span className="greeting-emoji">{flair.greetingEmoji}</span>
        )}
      </h1>
      {flair.subGreeting && (
        <p className="greeting-sub">{flair.subGreeting}</p>
      )}
    </div>
  );
}

function getTimeBasedGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Main component that wraps everything
export function ContextualFlairProvider({
  briefing,
  children,
}: {
  briefing: DailyBriefing;
  children: (flair: ContextualFlair) => React.ReactNode;
}) {
  const flair = useContextualFlair(briefing);
  return <>{children(flair)}</>;
}
