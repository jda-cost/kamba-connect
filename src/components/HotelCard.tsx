import { Link } from "@tanstack/react-router";
import { Star, MapPin } from "lucide-react";
import type { Hotel } from "@/types";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <Link to="/hotels/$id" params={{ id: hotel.id }} className="group block overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-walnut">{hotel.name}</h3>
          <span className="flex items-center gap-0.5 text-brand">
            {Array.from({ length: hotel.stars }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-brand" />)}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-fern" /> {hotel.location}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-walnut">{hotel.pricePerNight.toLocaleString("pt-AO")} Kz<span className="text-xs font-normal text-muted-foreground">/noite</span></span>
          <span className="text-xs text-muted-foreground">⭐ {hotel.rating}</span>
        </div>
      </div>
    </Link>
  );
}
