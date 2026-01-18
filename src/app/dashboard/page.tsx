"use client";

import { useState } from "react";
import { formatDate } from "@/lib/utils";
import {
  PulseScoreSection,
  AISummarySection,
  CalendarSection,
  PeopleWaitingSection,
  TasksSection,
  EmailsSection,
  HealthSection,
  FinanceSection,
  VehiclesSection,
  HabitsSection,
  RelationshipsSection,
  LifeAdminSection,
  WeatherSection,
} from "@/components/sections";
import { mockBriefing } from "@/lib/mock-data";
import {
  useContextualFlair,
  PersonalizedGreeting,
  HeaderAccentDisplay,
  AmbientIconsDisplay,
  OccasionBanner,
} from "@/components/contextual-flair-display";

export default function DashboardPage() {
  const briefing = mockBriefing;
  const [habitsToday, setHabitsToday] = useState(briefing.habitsToday);
  const flair = useContextualFlair(briefing);

  // Event handlers
  const handleToggleTask = (taskId: string, completed: boolean) => {
    console.log("Toggle task:", taskId, completed);
    // TODO: Implement task toggle
  };

  const handleToggleHabit = (habitId: string, completed: boolean) => {
    setHabitsToday((prev) =>
      prev.map((h) =>
        h.habit.id === habitId ? { ...h, completed } : h
      )
    );
    // TODO: Persist to server
  };

  const handleOpenEmail = (emailId: string) => {
    console.log("Open email:", emailId);
    // TODO: Open Gmail thread
  };

  const handleDraftReply = (emailId: string) => {
    console.log("Draft reply:", emailId);
    // TODO: Open draft
  };

  const handleSnooze = (itemId: string) => {
    console.log("Snooze:", itemId);
    // TODO: Implement snooze
  };

  const handleLogContact = (relationshipId: string) => {
    console.log("Log contact:", relationshipId);
    // TODO: Implement contact logging
  };

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Ambient floating icons */}
      {flair.ambientIcons && <AmbientIconsDisplay icons={flair.ambientIcons} />}

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        {/* Greeting & Date */}
        <div className="flex items-start gap-4">
          <div>
            <PersonalizedGreeting
              name={briefing.user.name.split(" ")[0]}
              flair={flair}
            />
            <p className="text-[var(--theme-text-secondary)] mt-1 text-sm">
              {formatDate(new Date())}
            </p>
            {flair.occasion && (
              <div className="mt-3">
                <OccasionBanner occasion={flair.occasion} />
              </div>
            )}
          </div>
          {flair.headerAccent && (
            <HeaderAccentDisplay accent={flair.headerAccent} />
          )}
        </div>

        {/* Weather & Sports Bar */}
        <WeatherSection weather={briefing.weather} sports={briefing.sports} />
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Primary Focus */}
        <div className="lg:col-span-8 space-y-6">
          {/* AI Summary */}
          <AISummarySection
            summary={briefing.aiSummary}
            topPriorities={briefing.topPriorities}
          />

          {/* People Waiting - Critical Section */}
          <PeopleWaitingSection
            items={briefing.peopleWaiting}
            onReply={handleDraftReply}
            onSnooze={handleSnooze}
            onDismiss={(id) => console.log("Dismiss:", id)}
          />

          {/* Calendar */}
          <CalendarSection events={briefing.calendar} />

          {/* Emails */}
          <EmailsSection
            emails={briefing.emails}
            onOpenEmail={handleOpenEmail}
            onDraftReply={handleDraftReply}
            onSnooze={handleSnooze}
          />

          {/* Tasks */}
          <TasksSection
            tasks={briefing.tasks}
            onToggle={handleToggleTask}
            onSnooze={handleSnooze}
          />
        </div>

        {/* Right Column - Pulse Score & Secondary */}
        <div className="lg:col-span-4 space-y-6">
          {/* Pulse Score */}
          <PulseScoreSection score={briefing.score} streak={briefing.streak} />

          {/* Habits */}
          <HabitsSection
            habitsToday={habitsToday}
            onToggleHabit={handleToggleHabit}
          />

          {/* Health */}
          <HealthSection health={briefing.health} />

          {/* Relationships */}
          <RelationshipsSection
            relationshipsNeedingAttention={briefing.relationshipsNeedingAttention}
            birthdays={briefing.birthdays}
            onLogContact={handleLogContact}
          />

          {/* Finance */}
          <FinanceSection finance={briefing.finance} />

          {/* Vehicles */}
          <VehiclesSection vehicleAlerts={briefing.vehicleAlerts} />

          {/* Life Admin */}
          <LifeAdminSection
            expiringDocuments={briefing.expiringDocuments}
            packages={briefing.packages}
            flights={briefing.flights}
          />
        </div>
      </div>

      {/* Quick Actions Bar - Fixed at bottom on mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-[var(--color-bg-primary)] border-t border-[var(--color-border)] p-4 lg:hidden">
        <div className="flex justify-around gap-2 max-w-lg mx-auto">
          <QuickActionButton icon="📧" label="Gmail" href="https://mail.google.com" />
          <QuickActionButton icon="📅" label="Calendar" href="https://calendar.google.com" />
          <QuickActionButton icon="✅" label="Tasks" href="https://tasks.google.com" />
          <QuickActionButton icon="⚙️" label="Settings" href="/settings" />
        </div>
      </div>
    </div>
  );
}

function QuickActionButton({
  icon,
  label,
  href,
}: {
  icon: string;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg hover:bg-[var(--color-bg-secondary)] transition-colors"
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs text-[var(--color-text-secondary)]">{label}</span>
    </a>
  );
}
