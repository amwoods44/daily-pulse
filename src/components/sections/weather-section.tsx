"use client";

import type { WeatherData, SportsScore } from "@/types";

interface WeatherSectionProps {
  weather?: WeatherData;
  sports: SportsScore[];
}

export function WeatherSection({ weather, sports }: WeatherSectionProps) {
  if (!weather && sports.length === 0) return null;

  return (
    <div className="flex items-center justify-between gap-4 px-1 py-2">
      {/* Weather */}
      {weather && (
        <div className="flex items-center gap-2">
          <span className="text-2xl">{weather.emoji}</span>
          <div className="text-sm">
            <span className="font-medium">{weather.temperature}°</span>
            <span className="text-[var(--color-text-tertiary)] ml-1">
              H:{weather.temperatureHigh}° L:{weather.temperatureLow}°
            </span>
          </div>
        </div>
      )}

      {/* Sports Scores */}
      {sports.length > 0 && (
        <div className="flex items-center gap-3">
          {sports.slice(0, 3).map((game, index) => (
            <div
              key={index}
              className="flex items-center gap-1 text-xs bg-[var(--color-bg-secondary)] px-2 py-1 rounded-full"
            >
              <span className="font-medium">{game.awayTeam}</span>
              <span className="text-[var(--color-text-tertiary)]">
                {game.awayScore}-{game.homeScore}
              </span>
              <span className="font-medium">{game.homeTeam}</span>
              {game.isLive ? (
                <span className="text-[var(--color-success)] font-medium">
                  LIVE
                </span>
              ) : (
                <span className="text-[var(--color-text-tertiary)]">
                  {game.status}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
