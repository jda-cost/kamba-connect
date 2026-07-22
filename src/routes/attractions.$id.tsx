import { createFileRoute, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { attractionsService, hotelsService, reviewsService, weatherService } from "@/services";
import { WeatherCard } from "@/components/WeatherCard";
import { HotelCard } from "@/components/HotelCard";
import { Rating } from "@/components/Rating";
import { MapPin, Navigation } from "lucide-react";

export const Route = createFileRoute("/attractions/$id")({
  head: () => ({
    meta: [
      { title: "Ponto Turístico — Kamba Tour" },
      { name: "description", content: "Detalhes de um ponto turístico em Malanje." },
      { property: "og:title", content: "Ponto Turístico — Kamba Tour" },
      { property: "og:description", content: "Detalhes de um ponto turístico em Malanje." },
    ],
  }),
  component: AttractionDetail,
});

function AttractionDetail() {
  const { id } = Route.useParams();
  const { data: item } = useQuery({ queryKey: ["attraction", id], queryFn: async () => {
    const a = await attractionsService.get(id); if (!a) throw notFound(); return a;
  }});
  const { data: reviews } = useQuery({ queryKey: ["reviews", "attraction", id], queryFn: () => reviewsService.forTarget("attraction", id) });
  const { data: weather } = useQuery({ queryKey: ["weather", item?.municipality], queryFn: () => weatherService.get(item!.municipality), enabled: !!item });
  const { data: hotels } = useQuery({ queryKey: ["hotels"], queryFn: () => hotelsService.list() });

  if (!item) return <MainLayout><div className="mx-auto max-w-4xl px-4 py-20 text-center">A carregar...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="relative h-80 md:h-[440px]">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-walnut via-walnut/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 py-8 text-walnut-foreground">
          <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold">{item.category}</span>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{item.name}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm"><MapPin className="h-4 w-4 text-fern" /> {item.municipality}, {item.province}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1fr_320px]">
        <div>
          <section>
            <h2 className="font-display text-2xl font-bold text-walnut">Descrição</h2>
            <p className="mt-2 text-sm leading-relaxed text-walnut/90">{item.description}</p>
          </section>
          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold text-walnut">História</h2>
            <p className="mt-2 text-sm leading-relaxed text-walnut/90">{item.history}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold text-walnut">Localização</h2>
            <div className="mt-3 flex h-48 items-center justify-center rounded-2xl bg-fern/15 ring-1 ring-fern/25">
              <div className="text-center">
                <MapPin className="mx-auto h-8 w-8 text-fern" />
                <p className="mt-1 text-sm text-walnut">Lat: {item.location.lat} · Lng: {item.location.lng}</p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${item.location.lat},${item.location.lng}`}
                  target="_blank" rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground"
                ><Navigation className="h-3.5 w-3.5" /> Como chegar</a>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold text-walnut">Avaliações</h2>
            <div className="mt-3 space-y-3">
              {reviews?.length ? reviews.map((r) => (
                <div key={r.id} className="rounded-xl bg-card p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-walnut">{r.author}</p>
                    <Rating value={r.rating} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.comment}</p>
                </div>
              )) : <p className="text-sm text-muted-foreground">Ainda sem avaliações.</p>}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          {weather && <WeatherCard weather={weather} />}
          <div>
            <h3 className="mb-3 font-display text-lg font-bold text-walnut">Hotéis próximos</h3>
            <div className="space-y-3">
              {hotels?.slice(0, 2).map((h) => <HotelCard key={h.id} hotel={h} />)}
            </div>
          </div>
        </aside>
      </div>
    </MainLayout>
  );
}
