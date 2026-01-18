"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Vehicle, VehicleAlert } from "@/types";
import { formatDate } from "@/lib/utils";

interface VehiclesSectionProps {
  vehicleAlerts: { vehicle: Vehicle; alerts: VehicleAlert[] }[];
}

export function VehiclesSection({ vehicleAlerts }: VehiclesSectionProps) {
  // Only show if there are alerts
  const vehiclesWithAlerts = vehicleAlerts.filter((v) => v.alerts.length > 0);

  if (vehiclesWithAlerts.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">🚗</span>
          Vehicle Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {vehiclesWithAlerts.map(({ vehicle, alerts }) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} alerts={alerts} />
        ))}
      </CardContent>
    </Card>
  );
}

function VehicleCard({
  vehicle,
  alerts,
}: {
  vehicle: Vehicle;
  alerts: VehicleAlert[];
}) {
  const getAlertIcon = (type: VehicleAlert["type"]) => {
    switch (type) {
      case "oil":
        return "🛢️";
      case "registration":
        return "📋";
      case "insurance":
        return "🛡️";
      case "inspection":
        return "🔍";
      case "tires":
        return "🔧";
      default:
        return "⚠️";
    }
  };

  const getSeverityColor = (severity: VehicleAlert["severity"]) => {
    switch (severity) {
      case "overdue":
        return "bg-[var(--color-danger)] text-white";
      case "urgent":
        return "bg-[var(--color-warning)] text-black";
      case "warning":
        return "bg-[var(--color-warning-subtle)] text-[var(--color-warning)]";
      case "info":
      default:
        return "bg-[var(--color-info-subtle)] text-[var(--color-info)]";
    }
  };

  return (
    <div className="bg-[var(--color-bg-secondary)] rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </div>
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {vehicle.currentMileage.toLocaleString()} miles
          </div>
        </div>
        {vehicle.color && (
          <div className="text-xs text-[var(--color-text-tertiary)]">
            {vehicle.color}
          </div>
        )}
      </div>

      <div className="space-y-2">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`flex items-center justify-between rounded-lg px-3 py-2 ${getSeverityColor(
              alert.severity
            )}`}
          >
            <div className="flex items-center gap-2">
              <span>{getAlertIcon(alert.type)}</span>
              <span className="text-sm font-medium">{alert.message}</span>
            </div>
            {alert.dueDate && (
              <span className="text-xs opacity-80">
                {formatDate(alert.dueDate, { month: "short", day: "numeric" })}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <Button size="sm" variant="outline" className="flex-1">
          Update Mileage
        </Button>
        <Button size="sm" variant="ghost">
          View Details
        </Button>
      </div>
    </div>
  );
}
