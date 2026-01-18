"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // Profile
    name: "Aaron Woods",
    email: "aaron@example.com",
    timezone: "America/Los_Angeles",

    // Notifications
    morningBriefingTime: "06:45",
    eveningSummaryTime: "20:00",
    enablePushNotifications: true,

    // Productivity Mode
    productivityMode: "balanced" as "gentle" | "balanced" | "focused" | "hardcore",

    // Weather & Location
    weatherLocation: "San Francisco, CA",

    // Sports
    mlbTeams: ["SF", "OAK"],
  });

  const updateSetting = <K extends keyof typeof settings>(
    key: K,
    value: (typeof settings)[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => updateSetting("name", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={settings.email}
              disabled
              className="w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-tertiary)]"
            />
            <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
              Email is managed through your Google account
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => updateSetting("timezone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/New_York">Eastern Time (ET)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Productivity Mode */}
      <Card>
        <CardHeader>
          <CardTitle>Productivity Mode</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-text-secondary)] mb-4">
            Choose how aggressively Daily Pulse should nudge you
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {(
              [
                {
                  value: "gentle",
                  label: "Gentle",
                  description: "Soft reminders, no pressure",
                  emoji: "🌱",
                },
                {
                  value: "balanced",
                  label: "Balanced",
                  description: "Helpful nudges when needed",
                  emoji: "⚖️",
                },
                {
                  value: "focused",
                  label: "Focused",
                  description: "Clear priorities, firm deadlines",
                  emoji: "🎯",
                },
                {
                  value: "hardcore",
                  label: "Hardcore",
                  description: "No excuses, maximum accountability",
                  emoji: "🔥",
                },
              ] as const
            ).map((mode) => (
              <button
                key={mode.value}
                onClick={() => updateSetting("productivityMode", mode.value)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  settings.productivityMode === mode.value
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-subtle)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-border)]"
                }`}
              >
                <span className="text-2xl">{mode.emoji}</span>
                <div className="font-medium mt-2">{mode.label}</div>
                <div className="text-xs text-[var(--color-text-secondary)] mt-1">
                  {mode.description}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Briefing Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Briefing Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Morning Briefing</div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                Daily summary delivered to you each morning
              </div>
            </div>
            <input
              type="time"
              value={settings.morningBriefingTime}
              onChange={(e) =>
                updateSetting("morningBriefingTime", e.target.value)
              }
              className="px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)]"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Evening Summary</div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                Optional end-of-day recap
              </div>
            </div>
            <input
              type="time"
              value={settings.eveningSummaryTime}
              onChange={(e) =>
                updateSetting("eveningSummaryTime", e.target.value)
              }
              className="px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)]"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Push Notifications</div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                Receive notifications on your devices
              </div>
            </div>
            <button
              onClick={() =>
                updateSetting(
                  "enablePushNotifications",
                  !settings.enablePushNotifications
                )
              }
              className={`relative w-12 h-7 rounded-full transition-colors ${
                settings.enablePushNotifications
                  ? "bg-[var(--color-success)]"
                  : "bg-[var(--color-bg-tertiary)]"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  settings.enablePushNotifications
                    ? "translate-x-6"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Lifestyle */}
      <Card>
        <CardHeader>
          <CardTitle>Lifestyle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Weather Location
            </label>
            <input
              type="text"
              value={settings.weatherLocation}
              onChange={(e) => updateSetting("weatherLocation", e.target.value)}
              placeholder="City, State"
              className="w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              MLB Teams (for scores)
            </label>
            <p className="text-xs text-[var(--color-text-tertiary)] mb-2">
              Enter team abbreviations separated by commas (e.g., SF, OAK, NYY)
            </p>
            <input
              type="text"
              value={settings.mlbTeams.join(", ")}
              onChange={(e) =>
                updateSetting(
                  "mlbTeams",
                  e.target.value.split(",").map((t) => t.trim().toUpperCase())
                )
              }
              placeholder="SF, OAK"
              className="w-full px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button size="lg">Save Changes</Button>
      </div>
    </div>
  );
}
