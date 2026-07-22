import { Cloud, Droplets, Wind } from "lucide-react";
import type { Weather } from "@/types";

export function WeatherCard({ weather }: { weather: Weather }) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Tempo em</p>
          <h3 className="font-display text-lg font-bold text-walnut">{weather.location}</h3>
        </div>
        <Cloud className="h-10 w-10 text-fern" />
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-4xl font-bold text-walnut">{weather.tempC}°</span>
        <span className="text-sm text-muted-foreground">{weather.condition}</span>
      </div>
      <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Droplets className="h-3.5 w-3.5" /> {weather.humidity}%</span>
        <span className="flex items-center gap-1"><Wind className="h-3.5 w-3.5" /> {weather.wind} km/h</span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1 border-t border-border pt-3">
        {weather.forecast.map((f) => (
          <div key={f.day} className="text-center">
            <p className="text-[10px] text-muted-foreground">{f.day}</p>
            <p className="text-sm font-semibold">{f.tempC}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
