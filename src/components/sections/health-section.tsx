"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Heart, Moon, Activity, Footprints, Battery } from "lucide-react";
import type { HealthData } from "@/types";

interface HealthSectionProps {
  health?: HealthData;
}

export function HealthSection({ health }: HealthSectionProps) {
  if (!health) return null;

  const getScoreVariant = (score: number) => {
    if (score >= 85) return "success";
    if (score >= 70) return "warning";
    return "danger";
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle
          icon={<Heart className="h-4 w-4" />}
          iconVariant="gradient"
          action={
            health.readinessScore && (
              <Badge variant={getScoreVariant(health.readinessScore) as "success" | "warning" | "danger"}>
                Ready: {health.readinessScore}
              </Badge>
            )
          }
        >
          Health
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {/* Sleep */}
          {health.sleepScore && (
            <div
              className="space-y-2 p-3 rounded-[var(--radius-md)] bg-[var(--theme-bg-secondary)]/50 opacity-0 animate-fade-in"
              style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2 text-xs text-[var(--theme-text-tertiary)] font-medium">
                <Moon className="h-3.5 w-3.5" />
                Sleep
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tabular-nums">{health.sleepScore}</span>
                {health.sleepDuration && (
                  <span className="text-xs text-[var(--theme-text-tertiary)]">
                    {formatDuration(health.sleepDuration)}
                  </span>
                )}
              </div>
              <Progress
                value={health.sleepScore}
                variant={getScoreVariant(health.sleepScore) as "success" | "warning" | "danger"}
                size="sm"
              />
            </div>
          )}

          {/* Readiness */}
          {health.readinessScore && (
            <div
              className="space-y-2 p-3 rounded-[var(--radius-md)] bg-[var(--theme-bg-secondary)]/50 opacity-0 animate-fade-in"
              style={{ animationDelay: "150ms", animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2 text-xs text-[var(--theme-text-tertiary)] font-medium">
                <Battery className="h-3.5 w-3.5" />
                Readiness
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tabular-nums">{health.readinessScore}</span>
              </div>
              <Progress
                value={health.readinessScore}
                variant={getScoreVariant(health.readinessScore) as "success" | "warning" | "danger"}
                size="sm"
              />
            </div>
          )}

          {/* Steps */}
          {health.steps !== undefined && (
            <div
              className="space-y-2 p-3 rounded-[var(--radius-md)] bg-[var(--theme-bg-secondary)]/50 opacity-0 animate-fade-in"
              style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2 text-xs text-[var(--theme-text-tertiary)] font-medium">
                <Footprints className="h-3.5 w-3.5" />
                Steps
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tabular-nums">
                  {health.steps.toLocaleString()}
                </span>
              </div>
              <Progress
                value={health.steps}
                max={10000}
                variant={health.steps >= 10000 ? "success" : health.steps >= 5000 ? "warning" : "danger"}
                size="sm"
              />
            </div>
          )}

          {/* Activity */}
          {health.exerciseMinutes !== undefined && (
            <div
              className="space-y-2 p-3 rounded-[var(--radius-md)] bg-[var(--theme-bg-secondary)]/50 opacity-0 animate-fade-in"
              style={{ animationDelay: "250ms", animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2 text-xs text-[var(--theme-text-tertiary)] font-medium">
                <Activity className="h-3.5 w-3.5" />
                Exercise
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tabular-nums">{health.exerciseMinutes}</span>
                <span className="text-xs text-[var(--theme-text-tertiary)]">min</span>
              </div>
              <Progress
                value={health.exerciseMinutes}
                max={30}
                variant={health.exerciseMinutes >= 30 ? "success" : health.exerciseMinutes >= 15 ? "warning" : "danger"}
                size="sm"
              />
            </div>
          )}
        </div>

        {/* HRV if available */}
        {health.hrv && (
          <div
            className="mt-4 pt-3 border-t border-[var(--theme-border-subtle)] opacity-0 animate-fade-in"
            style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--theme-text-secondary)] font-medium">HRV</span>
              <span className="font-semibold tabular-nums">{health.hrv} ms</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
