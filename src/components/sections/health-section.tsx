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
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Heart className="h-4 w-4" />
          Health
          {health.readinessScore && (
            <Badge
              variant={getScoreVariant(health.readinessScore) as "success" | "warning" | "danger"}
              className="ml-auto"
            >
              Ready: {health.readinessScore}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {/* Sleep */}
          {health.sleepScore && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <Moon className="h-4 w-4" />
                Sleep
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">{health.sleepScore}</span>
                {health.sleepDuration && (
                  <span className="text-xs text-[var(--color-text-tertiary)]">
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
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <Battery className="h-4 w-4" />
                Readiness
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">{health.readinessScore}</span>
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
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <Footprints className="h-4 w-4" />
                Steps
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">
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
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <Activity className="h-4 w-4" />
                Exercise
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">{health.exerciseMinutes}</span>
                <span className="text-xs text-[var(--color-text-tertiary)]">min</span>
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
          <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">HRV</span>
              <span className="font-medium">{health.hrv} ms</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
