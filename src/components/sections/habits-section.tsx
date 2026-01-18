"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Check, Flame } from "lucide-react";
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
    <Card className="animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle
          icon={<Sparkles className="h-4 w-4" />}
          iconVariant="gradient"
          action={
            <span className="text-sm font-medium text-[var(--theme-text-secondary)] tabular-nums">
              {completedCount}/{totalCount}
            </span>
          }
        >
          Today&apos;s Habits
        </CardTitle>

        {/* Progress bar */}
        <div className="mt-3">
          <Progress
            value={completedCount}
            max={totalCount}
            variant={allComplete ? "success" : "gradient"}
            size="md"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {habitsToday.map(({ habit, completed, streak }, index) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              completed={completed}
              streak={streak}
              index={index}
              onToggle={onToggleHabit}
            />
          ))}
        </div>

        {allComplete && (
          <div
            className="mt-4 p-4 rounded-[var(--radius-md)] text-center opacity-0 animate-scale-in"
            style={{
              background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.05) 100%)",
              animationDelay: "200ms",
              animationFillMode: "forwards",
            }}
          >
            <span className="text-2xl">🎉</span>
            <span className="ml-2 text-sm font-semibold text-[var(--theme-success)]">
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
  index,
  onToggle,
}: {
  habit: Habit;
  completed: boolean;
  streak: number;
  index: number;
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
      className={`flex items-center justify-between p-3.5 rounded-[var(--radius-md)] transition-all duration-200 cursor-pointer opacity-0 animate-fade-in ${
        completed
          ? "bg-[var(--theme-success-subtle)] shadow-[0_0_0_1px_rgba(16,185,129,0.15)]"
          : "bg-[var(--theme-bg-secondary)]/50 hover:bg-[var(--theme-bg-secondary)] hover:shadow-[var(--shadow-sm)]"
      }`}
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: "forwards" }}
      onClick={handleToggle}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            completed
              ? "bg-[var(--theme-success)] border-[var(--theme-success)] shadow-[0_0_8px_rgba(16,185,129,0.4)]"
              : "border-[var(--theme-border)] hover:border-[var(--theme-accent)]"
          } ${isAnimating ? "scale-125" : ""}`}
        >
          {completed && (
            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          )}
        </div>

        {/* Habit info */}
        <div>
          <div className="flex items-center gap-2">
            {habit.emoji && <span className="text-base">{habit.emoji}</span>}
            <span
              className={`font-medium text-[15px] transition-colors ${
                completed ? "text-[var(--theme-success)]" : ""
              }`}
            >
              {habit.name}
            </span>
          </div>
          {habit.description && (
            <div className="text-xs text-[var(--theme-text-tertiary)] mt-0.5">
              {habit.description}
            </div>
          )}
        </div>
      </div>

      {/* Streak badge */}
      {streak > 0 && (
        <Badge
          variant={streak >= 7 ? "warning" : "secondary"}
          size="sm"
          className="gap-1"
        >
          <Flame className="h-3 w-3" />
          {streak}
        </Badge>
      )}
    </div>
  );
}
