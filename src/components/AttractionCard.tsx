import { Link } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";
import type { Attraction } from "@/types";

export function AttractionCard({ item }: { item: Attraction }) {
  return (
    <Link to="/attractions/$id" params={{ id: item.id }} className="group block overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
        <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground">{item.category}</span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-bold text-walnut">{item.name}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-fern" /> {item.municipality}</span>
          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-brand text-brand" /> {item.rating}</span>
        </div>
      </div>
    </Link>
  );
}
