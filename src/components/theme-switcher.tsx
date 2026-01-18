"use client";

import * as React from "react";
import { useTheme } from "@/components/theme-provider";
import { getThemeList, type ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { Palette, Check, Sun, Moon, Leaf, BookOpen } from "lucide-react";

// =============================================================================
// THEME SWITCHER — A warm, inviting way to change themes
// =============================================================================

const themeIcons: Record<ThemeId, React.ReactNode> = {
  "analog-journal": <BookOpen className="h-4 w-4" />,
  "midnight-focus": <Moon className="h-4 w-4" />,
  "morning-light": <Sun className="h-4 w-4" />,
  "forest-retreat": <Leaf className="h-4 w-4" />,
};

const themeDescriptions: Record<ThemeId, string> = {
  "analog-journal": "Warm & handcrafted",
  "midnight-focus": "Deep & focused",
  "morning-light": "Bright & energizing",
  "forest-retreat": "Calm & natural",
};

export function ThemeSwitcher() {
  const { themeId, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const themeList = getThemeList();

  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentTheme = themeList.find((t) => t.id === themeId) || themeList[0];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)]",
          "bg-[var(--theme-bg-secondary)] border border-[var(--theme-border-subtle)]",
          "hover:bg-[var(--theme-bg-tertiary)] transition-all duration-200",
          "text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)] focus:ring-offset-2"
        )}
        aria-label="Change theme"
      >
        <Palette className="h-4 w-4" />
        <span className="text-sm font-medium hidden sm:inline">{currentTheme.name}</span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={cn(
            "absolute right-0 top-full mt-2 w-64 z-50",
            "bg-[var(--theme-bg-primary)] border border-[var(--theme-border)]",
            "rounded-[var(--radius-lg)] shadow-xl",
            "animate-fade-in overflow-hidden"
          )}
        >
          <div className="p-2 border-b border-[var(--theme-border-subtle)]">
            <p className="text-xs text-[var(--theme-text-tertiary)] font-medium px-2 py-1">
              Choose your vibe
            </p>
          </div>

          <div className="p-2">
            {themeList.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  setTheme(theme.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)]",
                  "text-left transition-all duration-150",
                  themeId === theme.id
                    ? "bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)]"
                    : "hover:bg-[var(--theme-bg-secondary)] text-[var(--theme-text-primary)]"
                )}
              >
                {/* Theme Preview Swatch */}
                <div
                  className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--theme-border-subtle)] flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors.bgPrimary} 0%, ${theme.colors.bgSecondary} 50%, ${theme.colors.accent} 100%)`,
                  }}
                >
                  {themeIcons[theme.id]}
                </div>

                {/* Theme Info */}
                <div className="flex-grow min-w-0">
                  <div className="font-medium text-sm">{theme.name}</div>
                  <div className="text-xs text-[var(--theme-text-tertiary)] truncate">
                    {themeDescriptions[theme.id]}
                  </div>
                </div>

                {/* Check Icon */}
                {themeId === theme.id && (
                  <Check className="h-4 w-4 flex-shrink-0 text-[var(--theme-accent)]" />
                )}
              </button>
            ))}
          </div>

          {/* Footer hint */}
          <div className="p-2 border-t border-[var(--theme-border-subtle)] bg-[var(--theme-bg-secondary)]">
            <p className="text-[10px] text-[var(--theme-text-tertiary)] text-center">
              Your preference is saved automatically
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
