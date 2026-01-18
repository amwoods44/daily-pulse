"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import type { Relationship } from "@/types";

interface RelationshipsSectionProps {
  relationshipsNeedingAttention: Relationship[];
  birthdays: Relationship[];
  onLogContact?: (relationshipId: string) => void;
}

export function RelationshipsSection({
  relationshipsNeedingAttention,
  birthdays,
  onLogContact,
}: RelationshipsSectionProps) {
  const hasContent =
    relationshipsNeedingAttention.length > 0 || birthdays.length > 0;

  if (!hasContent) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">👥</span>
          Relationships
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Birthdays */}
        {birthdays.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 flex items-center gap-2">
              <span>🎂</span> Birthdays
            </div>
            <div className="space-y-2">
              {birthdays.map((person) => (
                <BirthdayItem key={person.id} person={person} />
              ))}
            </div>
          </div>
        )}

        {/* Needs Attention */}
        {relationshipsNeedingAttention.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 flex items-center gap-2">
              <span>💭</span> Reach Out To
            </div>
            <div className="space-y-2">
              {relationshipsNeedingAttention.map((person) => (
                <RelationshipItem
                  key={person.id}
                  person={person}
                  onLogContact={onLogContact}
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function BirthdayItem({ person }: { person: Relationship }) {
  const isTodayBirthday = () => {
    if (!person.birthday) return false;
    const today = new Date();
    const [month, day] = person.birthday.split("-").map(Number);
    return today.getMonth() + 1 === month && today.getDate() === day;
  };

  const isToday = isTodayBirthday();

  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg ${
        isToday
          ? "bg-[var(--color-warning-subtle)]"
          : "bg-[var(--color-bg-secondary)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <Avatar name={person.name} size="md" />
        <div>
          <div className="font-medium">{person.name}</div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {isToday ? "🎉 Today!" : "Coming up"}
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button size="sm" variant={isToday ? "default" : "outline"}>
          {isToday ? "Send Wish" : "Remind Me"}
        </Button>
      </div>
    </div>
  );
}

function RelationshipItem({
  person,
  onLogContact,
}: {
  person: Relationship;
  onLogContact?: (relationshipId: string) => void;
}) {
  const getTierEmoji = (tier: Relationship["tier"]) => {
    switch (tier) {
      case "family":
        return "👨‍👩‍👧‍👦";
      case "close":
        return "❤️";
      case "professional":
        return "💼";
      default:
        return "👤";
    }
  };

  const getHealthColor = (score: number) => {
    if (score >= 4) return "text-[var(--color-success)]";
    if (score >= 3) return "text-[var(--color-warning)]";
    return "text-[var(--color-danger)]";
  };

  const getHealthText = (score: number) => {
    if (score >= 4) return "Healthy";
    if (score >= 3) return "Needs attention";
    return "Overdue";
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-secondary)]">
      <div className="flex items-center gap-3">
        <Avatar name={person.name} size="md" />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{person.name}</span>
            <span className="text-xs">{getTierEmoji(person.tier)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className={getHealthColor(person.healthScore)}>
              {getHealthText(person.healthScore)}
            </span>
            {person.daysSinceContact !== undefined && (
              <span className="text-[var(--color-text-tertiary)]">
                • {person.daysSinceContact} days since contact
              </span>
            )}
          </div>
          {person.lastContactType && (
            <div className="text-xs text-[var(--color-text-tertiary)]">
              Last: {person.lastContactType}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        {person.email && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.open(`mailto:${person.email}`, "_blank")}
          >
            Email
          </Button>
        )}
        {person.phone && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.open(`tel:${person.phone}`, "_blank")}
          >
            Call
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onLogContact?.(person.id)}
        >
          Log
        </Button>
      </div>
    </div>
  );
}
