"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Users, Mail, Clock, Send, AlarmClock, Check } from "lucide-react";
import type { TrackedItem } from "@/types";

interface PeopleWaitingSectionProps {
  items: TrackedItem[];
  onReply?: (itemId: string) => void;
  onSnooze?: (itemId: string) => void;
  onDismiss?: (itemId: string) => void;
}

export function PeopleWaitingSection({ items, onReply, onSnooze, onDismiss }: PeopleWaitingSectionProps) {
  const getUrgencyBadge = (item: TrackedItem) => {
    const days = item.daysWaiting || 0;

    if (days >= 4)
      return { variant: "danger" as const, label: `${days}d`, urgent: true };
    if (days >= 2)
      return { variant: "warning" as const, label: `${days}d`, urgent: false };
    if (days >= 1)
      return { variant: "default" as const, label: `${days}d`, urgent: false };
    return null;
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="h-4 w-4" />
          People Waiting on You
          <Badge variant="danger" className="ml-auto">
            {items.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items.map((item) => {
            const urgency = getUrgencyBadge(item);

            return (
              <div
                key={item.id}
                className={`p-3 rounded-[10px] border transition-all ${
                  urgency?.urgent
                    ? "border-[var(--color-danger)] bg-[var(--color-danger-subtle)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-accent)]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Avatar
                    name={item.fromName || item.fromEmail}
                    size="sm"
                  />
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium truncate">
                        {item.fromName || item.fromEmail}
                      </span>
                      {urgency && (
                        <Badge variant={urgency.variant}>
                          <Clock className="h-3 w-3 mr-1" />
                          {urgency.label}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] truncate">
                      {item.title}
                    </p>
                    {item.aiSummary && (
                      <p className="text-xs text-[var(--color-text-tertiary)] mt-1 line-clamp-2">
                        {item.aiSummary}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 ml-11">
                  <Button
                    size="sm"
                    variant="default"
                    onClick={() => onReply?.(item.id)}
                  >
                    <Send className="h-3 w-3" />
                    {item.aiDraftReply ? "Send Draft" : "Reply"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onSnooze?.(item.id)}
                  >
                    <AlarmClock className="h-3 w-3" />
                    Snooze
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDismiss?.(item.id)}
                  >
                    <Check className="h-3 w-3" />
                    Done
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
