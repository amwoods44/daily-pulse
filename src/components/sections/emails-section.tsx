"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Mail, Sparkles, Clock, AlertCircle } from "lucide-react";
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
    <Card className="animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle
          icon={<Mail className="h-4 w-4" />}
          iconVariant="gradient"
          action={<Badge variant="accent">{uniqueEmails.length}</Badge>}
        >
          Email Triage
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {uniqueEmails.slice(0, 8).map((email, index) => (
            <EmailItem
              key={email.id}
              email={email}
              isVip={isVip(email)}
              needsReply={needsReply(email)}
              index={index}
              onOpen={() => onOpenEmail?.(email.id)}
              onDraftReply={() => onDraftReply?.(email.id)}
              onSnooze={() => onSnooze?.(email.id)}
            />
          ))}
        </div>

        {uniqueEmails.length > 8 && (
          <Button variant="ghost" className="w-full mt-4 text-[var(--theme-text-secondary)]">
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
  index,
  onOpen,
  onDraftReply,
  onSnooze,
}: {
  email: TrackedItem;
  isVip: boolean;
  needsReply: boolean;
  index: number;
  onOpen?: () => void;
  onDraftReply?: () => void;
  onSnooze?: () => void;
}) {
  const getUrgencyStyles = (level: TrackedItem["urgencyLevel"]) => {
    switch (level) {
      case "critical":
        return "border-l-[var(--theme-danger)] bg-[var(--theme-danger-subtle)]/30";
      case "urgent":
        return "border-l-[var(--theme-warning)] bg-[var(--theme-warning-subtle)]/30";
      case "attention":
        return "border-l-[var(--theme-info)] bg-[var(--theme-info-subtle)]/30";
      default:
        return "border-l-transparent bg-[var(--theme-bg-secondary)]/50";
    }
  };

  return (
    <div
      className={`rounded-[var(--radius-md)] p-4 border-l-4 hover:shadow-[var(--shadow-sm)] transition-all duration-200 cursor-pointer opacity-0 animate-fade-in ${getUrgencyStyles(
        email.urgencyLevel
      )}`}
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: "forwards" }}
      onClick={onOpen}
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar name={email.fromName || email.fromEmail || "?"} size="sm" />
          {isVip && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--theme-warning)] flex items-center justify-center shadow-[0_0_8px_var(--theme-warning)]">
              <span className="text-[8px]">⭐</span>
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm truncate">
              {email.fromName || email.fromEmail}
            </span>
            {needsReply && (
              <Badge variant="danger" size="sm">
                <AlertCircle className="h-2.5 w-2.5 mr-1" />
                Reply
              </Badge>
            )}
          </div>

          <div className="text-sm font-semibold truncate mb-1.5">{email.title}</div>

          {email.aiSummary && (
            <div className="text-xs text-[var(--theme-text-secondary)] line-clamp-2 leading-relaxed">
              {email.aiSummary}
            </div>
          )}

          <div className="flex items-center gap-3 mt-2.5 text-xs text-[var(--theme-text-tertiary)]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatRelativeTime(email.createdAt)}
            </span>
            {email.daysWaiting !== undefined && email.daysWaiting > 0 && (
              <span className="text-[var(--theme-warning)] font-medium">
                {email.daysWaiting}d waiting
              </span>
            )}
            {email.pointsAtStake > 0 && (
              <span className="text-[var(--theme-danger)] font-medium">
                -{email.pointsAtStake} pts
              </span>
            )}
          </div>
        </div>

        <div
          className="flex flex-col gap-1.5 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {email.aiDraftReply && (
            <Button size="sm" variant="premium" onClick={onDraftReply}>
              <Sparkles className="h-3 w-3" />
              Draft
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
