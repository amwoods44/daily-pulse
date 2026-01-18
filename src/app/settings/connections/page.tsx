"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Connection {
  id: string;
  name: string;
  description: string;
  icon: string;
  connected: boolean;
  lastSync?: string;
  scopes?: string[];
}

const connections: Connection[] = [
  {
    id: "google",
    name: "Google Workspace",
    description: "Calendar, Gmail, Tasks, Drive, Contacts",
    icon: "🔵",
    connected: true,
    lastSync: "2 minutes ago",
    scopes: ["Calendar", "Gmail", "Tasks", "Drive", "Contacts"],
  },
  {
    id: "oura",
    name: "Oura Ring",
    description: "Sleep, readiness, and activity data",
    icon: "💍",
    connected: false,
  },
  {
    id: "apple-health",
    name: "Apple Health",
    description: "Steps, workouts, and health metrics via iOS Shortcut",
    icon: "🍎",
    connected: false,
  },
  {
    id: "plaid",
    name: "Plaid (Banking)",
    description: "Bank accounts, credit cards, and transactions",
    icon: "🏦",
    connected: false,
  },
  {
    id: "plaid-invest",
    name: "Plaid (Investments)",
    description: "Brokerage accounts and investment holdings",
    icon: "📈",
    connected: false,
  },
];

export default function ConnectionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Connected Services</h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Connect your accounts to power your Daily Pulse dashboard
        </p>
      </div>

      <div className="space-y-4">
        {connections.map((connection) => (
          <ConnectionCard key={connection.id} connection={connection} />
        ))}
      </div>

      {/* Data Privacy Notice */}
      <Card className="bg-[var(--color-bg-secondary)]">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <span className="text-xl">🔒</span>
            <div>
              <div className="font-medium">Your data is private</div>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                Daily Pulse never shares your data with third parties. All
                connections use secure OAuth and data is encrypted at rest. You
                can disconnect any service at any time and we&apos;ll delete all
                associated data.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ConnectionCard({ connection }: { connection: Connection }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="text-3xl">{connection.icon}</div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{connection.name}</h3>
                {connection.connected && (
                  <Badge variant="success">Connected</Badge>
                )}
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                {connection.description}
              </p>

              {connection.connected && connection.lastSync && (
                <p className="text-xs text-[var(--color-text-tertiary)] mt-2">
                  Last synced: {connection.lastSync}
                </p>
              )}

              {connection.connected && connection.scopes && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {connection.scopes.map((scope) => (
                    <Badge key={scope} variant="secondary" className="text-xs">
                      {scope}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            {connection.connected ? (
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Sync Now
                </Button>
                <Button variant="ghost" size="sm" className="text-[var(--color-danger)]">
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button>Connect</Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
