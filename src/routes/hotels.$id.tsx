import { createFileRoute, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { hotelsService, reviewsService } from "@/services";
import { Rating } from "@/components/Rating";
import { MapPin, Star, Wifi, Utensils } from "lucide-react";

export const Route = createFileRoute("/hotels/$id")({
  head: () => ({
    meta: [
      { title: "Hotel — Kamba Tour" },
      { name: "description", content: "Detalhes de um hotel em Malanje." },
      { property: "og:title", content: "Hotel — Kamba Tour" },
      { property: "og:description", content: "Detalhes de um hotel em Malanje." },
    ],
  }),
  component: HotelDetail,
});

function HotelDetail() {
  const { id } = Route.useParams();
  const { data: hotel } = useQuery({ queryKey: ["hotel", id], queryFn: async () => {
    const h = await hotelsService.get(id); if (!h) throw notFound(); return h;
  }});
  const { data: reviews } = useQuery({ queryKey: ["reviews", "hotel", id], queryFn: () => reviewsService.forTarget("hotel", id) });
  if (!hotel) return <MainLayout><div className="mx-auto max-w-4xl px-4 py-20 text-center">A carregar...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="overflow-hidden rounded-3xl shadow-sm">
          <img src={hotel.image} alt={hotel.name} className="h-80 w-full object-cover md:h-96" />
        </div>
        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-walnut">{hotel.name}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-fern" /> {hotel.location}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="flex items-center gap-0.5 text-brand">
                {Array.from({ length: hotel.stars }).map((_, i) => <Star key={i} className="h-4 w-4 fill-brand" />)}
              </span>
              <Rating value={hotel.rating} />
            </div>
          </div>
          <div className="rounded-2xl bg-card p-4 text-right shadow-sm">
            <p className="text-xs text-muted-foreground">Desde</p>
            <p className="font-display text-2xl font-bold text-walnut">{hotel.pricePerNight.toLocaleString("pt-AO")} Kz</p>
            <p className="text-xs text-muted-foreground">/noite</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-walnut/90">{hotel.description}</p>

        <div className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Serviços</h3>
          <div className="flex flex-wrap gap-2">
            {hotel.amenities.map((a) => (
              <span key={a} className="inline-flex items-center gap-1 rounded-full bg-linen px-3 py-1 text-xs text-walnut">
                {a === "Wi-Fi" ? <Wifi className="h-3 w-3" /> : a === "Restaurante" ? <Utensils className="h-3 w-3" /> : null}
                {a}
              </span>
            ))}
          </div>
        </div>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-bold text-walnut">Avaliações</h2>
          <div className="mt-3 space-y-3">
            {reviews?.length ? reviews.map((r) => (
              <div key={r.id} className="rounded-xl bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between"><p className="font-semibold text-walnut">{r.author}</p><Rating value={r.rating} /></div>
                <p className="mt-1 text-sm text-muted-foreground">{r.comment}</p>
              </div>
            )) : <p className="text-sm text-muted-foreground">Ainda sem avaliações.</p>}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
