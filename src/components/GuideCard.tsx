import { Link } from "@tanstack/react-router";
import { Star, MapPin, Languages, BadgeCheck } from "lucide-react";
import type { Guide } from "@/types";

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={guide.photo} alt={guide.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
        {guide.verified && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-fern px-2.5 py-1 text-xs font-semibold text-fern-foreground">
            <BadgeCheck className="h-3.5 w-3.5" /> Verificado
          </span>
        )}
        <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${guide.availability === "Disponível" ? "bg-fern text-fern-foreground" : "bg-muted text-muted-foreground"}`}>
          {guide.availability}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-walnut">{guide.name}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-fern" /> {guide.municipality}, {guide.province}
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-brand text-brand" />
            <span className="font-semibold">{guide.rating}</span>
            <span className="text-muted-foreground">({guide.reviewsCount})</span>
          </div>
        </div>

        <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <Languages className="h-3.5 w-3.5" /> {guide.languages.slice(0, 3).join(" · ")}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{guide.experienceYears} anos de experiência</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-walnut">
            {guide.pricePerDay.toLocaleString("pt-AO")} Kz<span className="text-xs font-normal text-muted-foreground">/dia</span>
          </span>
          <Link
            to="/guides/$id"
            params={{ id: guide.id }}
            className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground hover:opacity-90"
          >Ver Perfil</Link>
        </div>
      </div>
    </div>
  );
}
