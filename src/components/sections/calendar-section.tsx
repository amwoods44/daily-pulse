"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Calendar, Video, MapPin, Clock } from "lucide-react";
import { formatTime } from "@/lib/utils";
import type { CalendarEvent } from "@/types";

interface CalendarSectionProps {
  events: CalendarEvent[];
}

export function CalendarSection({ events }: CalendarSectionProps) {
  const now = new Date();

  const getEventStatus = (event: CalendarEvent) => {
    const start = new Date(event.startTime);
    const end = new Date(event.endTime);

    if (now >= start && now <= end) return "now";

    const diffMs = start.getTime() - now.getTime();
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin > 0 && diffMin <= 15) return "soon";
    return "upcoming";
  };

  return (
    <Card variant="default" className="animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle
          icon={<Calendar className="h-4 w-4" />}
          iconVariant="gradient"
          action={
            events.length > 0 && (
              <Badge variant="accent">
                {events.length} {events.length === 1 ? "meeting" : "meetings"}
              </Badge>
            )
          }
        >
          Schedule
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--theme-success-subtle)] mb-3">
              <span className="text-2xl">🎉</span>
            </div>
            <p className="text-sm text-[var(--theme-text-secondary)]">
              No meetings today
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((event, index) => {
              const status = getEventStatus(event);
              const isNow = status === "now";
              const isSoon = status === "soon";

              return (
                <div
                  key={event.id}
                  className={`p-4 rounded-[var(--radius-md)] border transition-all duration-200 opacity-0 animate-fade-in ${
                    isNow
                      ? "border-[var(--theme-success)]/30 bg-[var(--theme-success-subtle)] shadow-[0_0_0_1px_var(--theme-success-subtle),_var(--shadow-sm)]"
                      : isSoon
                      ? "border-[var(--theme-warning)]/30 bg-[var(--theme-warning-subtle)] shadow-[0_0_0_1px_var(--theme-warning-subtle),_var(--shadow-sm)]"
                      : "border-[var(--theme-border)] hover:border-[var(--theme-accent)]/30 hover:shadow-[var(--shadow-md)]"
                  }`}
                  style={{ animationDelay: `${index * 80}ms`, animationFillMode: "forwards" }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-[var(--theme-text-tertiary)] flex items-center gap-1.5 font-medium">
                          <Clock className="h-3 w-3" />
                          {formatTime(event.startTime)} - {formatTime(event.endTime)}
                        </span>
                        {isNow && (
                          <Badge variant="success" size="sm" dot dotColor="var(--theme-success)">
                            NOW
                          </Badge>
                        )}
                        {isSoon && (
                          <Badge variant="warning" size="sm" dot dotColor="var(--theme-warning)">
                            SOON
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold truncate text-[15px]">{event.title}</h3>
                      {event.location && (
                        <p className="text-xs text-[var(--theme-text-secondary)] flex items-center gap-1.5 mt-1.5">
                          <MapPin className="h-3 w-3 text-[var(--theme-text-tertiary)]" />
                          {event.location}
                        </p>
                      )}
                      {event.attendees.length > 0 && (
                        <div className="mt-3">
                          <AvatarGroup max={4} size="xs">
                            {event.attendees.map((attendee, i) => (
                              <Avatar
                                key={i}
                                name={attendee.name || attendee.email}
                                size="xs"
                              />
                            ))}
                          </AvatarGroup>
                        </div>
                      )}
                    </div>
                    {event.meetingLink && (
                      <Button
                        size="sm"
                        variant={isNow || isSoon ? "premium" : "secondary"}
                        onClick={() => window.open(event.meetingLink!, "_blank")}
                        className="flex-shrink-0"
                      >
                        <Video className="h-4 w-4" />
                        Join
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
