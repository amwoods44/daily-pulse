"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import type { TrackedItem } from "@/types";
import { formatRelativeTime } from "@/lib/utils";

interface EmailsSectionProps {
  emails: {
    important: TrackedItem[];
    needsReply: TrackedItem[];
    fromVips: TrackedItem[];
  };
  onOpenEmail?: (emailId: string) => void;
  onDraftReply?: (emailId: string) => void;
  onSnooze?: (emailId: string) => void;
}

export function EmailsSection({
  emails,
  onOpenEmail,
  onDraftReply,
  onSnooze,
}: EmailsSectionProps) {
  const allEmails = [
    ...emails.fromVips,
    ...emails.needsReply.filter(
      (e) => !emails.fromVips.some((v) => v.id === e.id)
    ),
    ...emails.important.filter(
      (e) =>
        !emails.fromVips.some((v) => v.id === e.id) &&
        !emails.needsReply.some((n) => n.id === e.id)
    ),
  ];

  const uniqueEmails = Array.from(
    new Map(allEmails.map((e) => [e.id, e])).values()
  );

  if (uniqueEmails.length === 0) return null;

  const isVip = (email: TrackedItem) =>
    emails.fromVips.some((v) => v.id === email.id);
  const needsReply = (email: TrackedItem) =>
    emails.needsReply.some((n) => n.id === email.id);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <span className="text-xl">📧</span>
            Email Triage
          </CardTitle>
          <Badge variant="secondary">{uniqueEmails.length}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {uniqueEmails.slice(0, 8).map((email) => (
            <EmailItem
              key={email.id}
              email={email}
              isVip={isVip(email)}
              needsReply={needsReply(email)}
              onOpen={() => onOpenEmail?.(email.id)}
              onDraftReply={() => onDraftReply?.(email.id)}
              onSnooze={() => onSnooze?.(email.id)}
            />
          ))}
        </div>

        {uniqueEmails.length > 8 && (
          <Button variant="ghost" className="w-full mt-3">
            View {uniqueEmails.length - 8} more emails
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

function EmailItem({
  email,
  isVip,
  needsReply,
  onOpen,
  onDraftReply,
  onSnooze,
}: {
  email: TrackedItem;
  isVip: boolean;
  needsReply: boolean;
  onOpen?: () => void;
  onDraftReply?: () => void;
  onSnooze?: () => void;
}) {
  const getUrgencyColor = (level: TrackedItem["urgencyLevel"]) => {
    switch (level) {
      case "critical":
        return "border-l-[var(--color-danger)]";
      case "urgent":
        return "border-l-[var(--color-warning)]";
      case "attention":
        return "border-l-[var(--color-info)]";
      default:
        return "border-l-transparent";
    }
  };

  return (
    <div
      className={`bg-[var(--color-bg-secondary)] rounded-lg p-3 border-l-4 ${getUrgencyColor(
        email.urgencyLevel
      )} hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer`}
      onClick={onOpen}
    >
      <div className="flex items-start gap-3">
        <Avatar name={email.fromName || email.fromEmail || "?"} size="sm" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm truncate">
              {email.fromName || email.fromEmail}
            </span>
            {isVip && (
              <Badge variant="warning" className="text-[10px] shrink-0">
                VIP
              </Badge>
            )}
            {needsReply && (
              <Badge variant="danger" className="text-[10px] shrink-0">
                Needs Reply
              </Badge>
            )}
          </div>

          <div className="text-sm font-medium truncate mb-1">{email.title}</div>

          {email.aiSummary && (
            <div className="text-xs text-[var(--color-text-secondary)] line-clamp-2">
              {email.aiSummary}
            </div>
          )}

          <div className="flex items-center gap-2 mt-2 text-xs text-[var(--color-text-tertiary)]">
            <span>{formatRelativeTime(email.createdAt)}</span>
            {email.daysWaiting !== undefined && email.daysWaiting > 0 && (
              <span className="text-[var(--color-warning)]">
                • {email.daysWaiting}d waiting
              </span>
            )}
            {email.pointsAtStake > 0 && (
              <span className="text-[var(--color-danger)]">
                • -{email.pointsAtStake} pts at risk
              </span>
            )}
          </div>
        </div>

        <div
          className="flex flex-col gap-1 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {email.aiDraftReply && (
            <Button size="sm" onClick={onDraftReply}>
              Draft Ready
            </Button>
          )}
          {!email.aiDraftReply && needsReply && (
            <Button size="sm" variant="outline" onClick={onDraftReply}>
              Draft
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={onSnooze}>
            Snooze
          </Button>
        </div>
      </div>
    </div>
  );
}
