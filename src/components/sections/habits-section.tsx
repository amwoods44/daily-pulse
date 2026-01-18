"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Habit } from "@/types";

interface HabitsSectionProps {
  habitsToday: { habit: Habit; completed: boolean; streak: number }[];
  onToggleHabit?: (habitId: string, completed: boolean) => void;
}

export function HabitsSection({
  habitsToday,
  onToggleHabit,
}: HabitsSectionProps) {
  if (habitsToday.length === 0) return null;

  const completedCount = habitsToday.filter((h) => h.completed).length;
  const totalCount = habitsToday.length;
  const allComplete = completedCount === totalCount;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            Today's Habits
          </CardTitle>
          <div className="text-sm text-[var(--color-text-secondary)]">
            {completedCount}/{totalCount}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden mt-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              allComplete ? "bg-[var(--color-success)]" : "bg-[var(--color-accent)]"
            }`}
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {habitsToday.map(({ habit, completed, streak }) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              completed={completed}
              streak={streak}
              onToggle={onToggleHabit}
            />
          ))}
        </div>

        {allComplete && (
          <div className="mt-4 p-3 bg-[var(--color-success-subtle)] rounded-lg text-center">
            <span className="text-lg">🎉</span>
            <span className="ml-2 text-sm font-medium text-[var(--color-success)]">
              All habits complete!
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function HabitItem({
  habit,
  completed,
  streak,
  onToggle,
}: {
  habit: Habit;
  completed: boolean;
  streak: number;
  onToggle?: (habitId: string, completed: boolean) => void;
}) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    if (onToggle) {
      setIsAnimating(true);
      onToggle(habit.id, !completed);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg transition-all cursor-pointer ${
        completed
          ? "bg-[var(--color-success-subtle)]"
          : "bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)]"
      }`}
      onClick={handleToggle}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            completed
              ? "bg-[var(--color-success)] border-[var(--color-success)]"
              : "border-[var(--color-border)]"
          } ${isAnimating ? "scale-110" : ""}`}
        >
          {completed && (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>

        {/* Habit info */}
        <div>
          <div className="flex items-center gap-2">
            {habit.emoji && <span>{habit.emoji}</span>}
            <span
              className={`font-medium ${
                completed ? "text-[var(--color-success)]" : ""
              }`}
            >
              {habit.name}
            </span>
          </div>
          {habit.description && (
            <div className="text-xs text-[var(--color-text-tertiary)]">
              {habit.description}
            </div>
          )}
        </div>
      </div>

      {/* Streak badge */}
      {streak > 0 && (
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            streak >= 7
              ? "bg-[var(--color-warning-subtle)] text-[var(--color-warning)]"
              : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)]"
          }`}
        >
          🔥 {streak}
        </div>
      )}
    </div>
  );
}
