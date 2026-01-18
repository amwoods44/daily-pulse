"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckSquare, Square, Clock, AlertCircle } from "lucide-react";
import { daysUntil } from "@/lib/utils";
import type { TrackedItem } from "@/types";

interface TasksSectionProps {
  tasks: TrackedItem[];
  onToggle?: (taskId: string, completed: boolean) => void;
  onSnooze?: (taskId: string) => void;
}

export function TasksSection({ tasks, onToggle, onSnooze }: TasksSectionProps) {
  const sortedTasks = [...tasks].sort((a, b) => {
    // Overdue first, then by due date
    const aOverdue = a.dueDate && new Date(a.dueDate) < new Date();
    const bOverdue = b.dueDate && new Date(b.dueDate) < new Date();
    if (aOverdue && !bOverdue) return -1;
    if (!aOverdue && bOverdue) return 1;
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
    return 0;
  });

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = sortedTasks.filter((t) => t.status !== "completed");

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <CheckSquare className="h-4 w-4" />
          Tasks
          <Badge variant="default" className="ml-auto">
            {completedCount}/{tasks.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {pendingTasks.length === 0 ? (
          <p className="text-sm text-[var(--color-text-secondary)] py-4 text-center">
            All tasks complete! 🎉
          </p>
        ) : (
          <div className="space-y-2">
            {pendingTasks.map((task) => {
              const isOverdue =
                task.dueDate && new Date(task.dueDate) < new Date();
              const days = task.dueDate ? daysUntil(task.dueDate) : null;
              const isDueToday = days === 0;
              const isDueSoon = days !== null && days > 0 && days <= 2;

              return (
                <div
                  key={task.id}
                  className={`flex items-start gap-3 p-2 rounded-[8px] transition-all hover:bg-[var(--color-bg-secondary)] ${
                    isOverdue ? "bg-[var(--color-danger-subtle)]" : ""
                  }`}
                >
                  <button
                    onClick={() => onToggle?.(task.id, true)}
                    className="flex-shrink-0 mt-0.5 text-[var(--color-text-tertiary)] hover:text-[var(--color-success)] transition-colors"
                  >
                    <Square className="h-5 w-5" />
                  </button>
                  <div className="flex-grow min-w-0">
                    <p
                      className={`text-sm ${
                        isOverdue ? "text-[var(--color-danger)]" : ""
                      }`}
                    >
                      {task.title}
                    </p>
                    {task.dueDate && (
                      <div className="flex items-center gap-1 mt-1">
                        {isOverdue ? (
                          <AlertCircle className="h-3 w-3 text-[var(--color-danger)]" />
                        ) : (
                          <Clock className="h-3 w-3 text-[var(--color-text-tertiary)]" />
                        )}
                        <span
                          className={`text-xs ${
                            isOverdue
                              ? "text-[var(--color-danger)] font-medium"
                              : isDueToday
                              ? "text-[var(--color-warning)] font-medium"
                              : isDueSoon
                              ? "text-[var(--color-text-secondary)]"
                              : "text-[var(--color-text-tertiary)]"
                          }`}
                        >
                          {isOverdue
                            ? `${Math.abs(days!)} days overdue`
                            : isDueToday
                            ? "Due today"
                            : `Due in ${days} days`}
                        </span>
                      </div>
                    )}
                  </div>
                  {(isOverdue || isDueToday) && (
                    <Badge
                      variant={isOverdue ? "danger" : "warning"}
                      className="flex-shrink-0"
                    >
                      {isOverdue ? "Overdue" : "Today"}
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
