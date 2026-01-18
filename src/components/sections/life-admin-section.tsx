"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { TrackedDocument, Package, Flight } from "@/types";
import { formatDate } from "@/lib/utils";

interface LifeAdminSectionProps {
  expiringDocuments: TrackedDocument[];
  packages: Package[];
  flights: Flight[];
}

export function LifeAdminSection({
  expiringDocuments,
  packages,
  flights,
}: LifeAdminSectionProps) {
  const hasContent =
    expiringDocuments.length > 0 || packages.length > 0 || flights.length > 0;

  if (!hasContent) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">📋</span>
          Life Admin
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Flights */}
        {flights.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 flex items-center gap-2">
              <span>✈️</span> Upcoming Flights
            </div>
            <div className="space-y-2">
              {flights.map((flight) => (
                <FlightCard key={flight.id} flight={flight} />
              ))}
            </div>
          </div>
        )}

        {/* Packages */}
        {packages.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 flex items-center gap-2">
              <span>📦</span> Package Tracking
            </div>
            <div className="space-y-2">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} package={pkg} />
              ))}
            </div>
          </div>
        )}

        {/* Expiring Documents */}
        {expiringDocuments.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 flex items-center gap-2">
              <span>⚠️</span> Expiring Soon
            </div>
            <div className="space-y-2">
              {expiringDocuments.map((doc) => (
                <DocumentCard key={doc.id} document={doc} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function FlightCard({ flight }: { flight: Flight }) {
  const getStatusColor = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes("on time")) return "text-[var(--color-success)]";
    if (s.includes("delay")) return "text-[var(--color-warning)]";
    if (s.includes("cancel")) return "text-[var(--color-danger)]";
    return "text-[var(--color-text-secondary)]";
  };

  return (
    <div className="bg-[var(--color-bg-secondary)] rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {flight.airline} {flight.flightNumber}
          </span>
          <span className={`text-xs font-medium ${getStatusColor(flight.status)}`}>
            {flight.status}
          </span>
        </div>
        {flight.confirmationCode && (
          <Badge variant="secondary" className="text-xs">
            {flight.confirmationCode}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="flex-1">
          <div className="font-medium">{flight.departure.airport}</div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {formatDate(flight.departure.time, {
              weekday: "short",
              hour: "numeric",
              minute: "2-digit",
            })}
            {flight.departure.terminal && ` • T${flight.departure.terminal}`}
            {flight.departure.gate && ` Gate ${flight.departure.gate}`}
          </div>
        </div>

        <div className="text-[var(--color-text-tertiary)]">→</div>

        <div className="flex-1 text-right">
          <div className="font-medium">{flight.arrival.airport}</div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {formatDate(flight.arrival.time, {
              weekday: "short",
              hour: "numeric",
              minute: "2-digit",
            })}
            {flight.arrival.terminal && ` • T${flight.arrival.terminal}`}
          </div>
        </div>
      </div>
    </div>
  );
}

function PackageCard({ package: pkg }: { package: Package }) {
  const getCarrierEmoji = (carrier: string) => {
    const c = carrier.toLowerCase();
    if (c.includes("ups")) return "🟤";
    if (c.includes("fedex")) return "🟣";
    if (c.includes("usps")) return "🔵";
    if (c.includes("amazon")) return "🟠";
    return "📦";
  };

  return (
    <div className="flex items-center justify-between bg-[var(--color-bg-secondary)] rounded-lg p-3">
      <div className="flex items-center gap-3">
        <span className="text-lg">{getCarrierEmoji(pkg.carrier)}</span>
        <div>
          <div className="font-medium text-sm">{pkg.description}</div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {pkg.carrier} • {pkg.status}
          </div>
          {pkg.expectedDelivery && (
            <div className="text-xs text-[var(--color-text-secondary)]">
              Expected:{" "}
              {formatDate(pkg.expectedDelivery, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </div>
          )}
        </div>
      </div>

      {pkg.trackingUrl && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => window.open(pkg.trackingUrl, "_blank")}
        >
          Track
        </Button>
      )}
    </div>
  );
}

function DocumentCard({ document: doc }: { document: TrackedDocument }) {
  const getTypeEmoji = (type: TrackedDocument["type"]) => {
    switch (type) {
      case "passport":
        return "🛂";
      case "license":
        return "🪪";
      case "warranty":
        return "🛡️";
      case "subscription":
        return "📱";
      case "insurance":
        return "🏥";
      default:
        return "📄";
    }
  };

  const getSeverity = () => {
    if (doc.isExpired) return "danger";
    if (doc.daysUntilExpiry !== undefined && doc.daysUntilExpiry <= 7)
      return "urgent";
    if (doc.daysUntilExpiry !== undefined && doc.daysUntilExpiry <= 30)
      return "warning";
    return "info";
  };

  const severity = getSeverity();
  const severityColors = {
    danger: "bg-[var(--color-danger-subtle)] text-[var(--color-danger)]",
    urgent: "bg-[var(--color-warning-subtle)] text-[var(--color-warning)]",
    warning: "bg-[var(--color-warning-subtle)] text-[var(--color-text-primary)]",
    info: "bg-[var(--color-bg-secondary)]",
  };

  return (
    <div
      className={`flex items-center justify-between rounded-lg p-3 ${severityColors[severity]}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{getTypeEmoji(doc.type)}</span>
        <div>
          <div className="font-medium text-sm">{doc.name}</div>
          <div className="text-xs opacity-80">
            {doc.isExpired ? (
              <span className="font-medium">Expired!</span>
            ) : doc.daysUntilExpiry !== undefined ? (
              `Expires in ${doc.daysUntilExpiry} days`
            ) : (
              doc.vendor
            )}
          </div>
          {doc.recurringCost && (
            <div className="text-xs opacity-70">
              ${doc.recurringCost}/{doc.recurringInterval}
            </div>
          )}
        </div>
      </div>

      <Button size="sm" variant={severity === "danger" ? "danger" : "outline"}>
        {doc.isExpired ? "Renew Now" : "View"}
      </Button>
    </div>
  );
}
