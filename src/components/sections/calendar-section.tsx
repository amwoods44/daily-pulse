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
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Calendar className="h-4 w-4" />
          Schedule
          {events.length > 0 && (
            <Badge variant="default" className="ml-auto">
              {events.length} {events.length === 1 ? "meeting" : "meetings"}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <p className="text-sm text-[var(--color-text-secondary)] py-4 text-center">
            No meetings today 🎉
          </p>
        ) : (
          <div className="space-y-3">
            {events.map((event) => {
              const status = getEventStatus(event);
              const isNow = status === "now";
              const isSoon = status === "soon";

              return (
                <div
                  key={event.id}
                  className={`p-3 rounded-[10px] border transition-all ${
                    isNow
                      ? "border-[var(--color-success)] bg-[var(--color-success-subtle)]"
                      : isSoon
                      ? "border-[var(--color-warning)] bg-[var(--color-warning-subtle)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTime(event.startTime)} - {formatTime(event.endTime)}
                        </span>
                        {isNow && (
                          <Badge variant="success" className="text-[10px]">
                            NOW
                          </Badge>
                        )}
                        {isSoon && (
                          <Badge variant="warning" className="text-[10px]">
                            SOON
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-medium truncate">{event.title}</h3>
                      {event.location && (
                        <p className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" />
                          {event.location}
                        </p>
                      )}
                      {event.attendees.length > 0 && (
                        <div className="mt-2">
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
                        variant={isNow || isSoon ? "default" : "secondary"}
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
