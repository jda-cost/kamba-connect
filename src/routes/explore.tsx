import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { attractionsService, hotelsService, gastronomyService, cultureService } from "@/services";
import { AttractionCard } from "@/components/AttractionCard";
import { HotelCard } from "@/components/HotelCard";
import { CardSkeleton } from "@/components/Skeleton";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explorar Malanje — Kamba Tour" },
      { name: "description", content: "Mapa ilustrativo, pontos turísticos, hotéis, gastronomia e cultura de Malanje." },
      { property: "og:title", content: "Explorar Malanje — Kamba Tour" },
      { property: "og:description", content: "Descubra pontos turísticos, hotéis e cultura de Malanje." },
    ],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  const attractions = useQuery({ queryKey: ["attractions"], queryFn: () => attractionsService.list() });
  const hotels = useQuery({ queryKey: ["hotels"], queryFn: () => hotelsService.list() });
  const gastro = useQuery({ queryKey: ["gastro"], queryFn: () => gastronomyService.list() });
  const culture = useQuery({ queryKey: ["culture"], queryFn: () => cultureService.list() });

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut md:text-4xl">Explorar Malanje</h1>
        <p className="mt-1 text-sm text-muted-foreground">Um mergulho pela terra das Pedras Negras e das Quedas de Kalandula.</p>

        {/* Mapa ilustrativo (placeholder) */}
        <div className="mt-6 relative flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-fern/15 ring-1 ring-fern/25">
          <div className="ethnic-pattern absolute inset-0 opacity-50" />
          <div className="relative text-center">
            <MapPin className="mx-auto h-10 w-10 text-fern" />
            <p className="mt-2 font-display text-2xl text-walnut">Malanje, Angola</p>
            <p className="text-xs text-muted-foreground">Mapa ilustrativo — integração com mapas reais em breve</p>
          </div>
        </div>

        <Section title="Pontos Turísticos">
          {attractions.isLoading
            ? <Grid>{Array.from({length:4}).map((_,i) => <CardSkeleton key={i} />)}</Grid>
            : <Grid>{attractions.data?.map((a) => <AttractionCard key={a.id} item={a} />)}</Grid>}
        </Section>

        <Section title="Hotéis">
          {hotels.isLoading
            ? <Grid>{Array.from({length:3}).map((_,i) => <CardSkeleton key={i} />)}</Grid>
            : <Grid>{hotels.data?.map((h) => <HotelCard key={h.id} hotel={h} />)}</Grid>}
        </Section>

        <Section title="Gastronomia">
          <Grid>
            {gastro.data?.map((g) => (
              <div key={g.id} className="overflow-hidden rounded-2xl bg-card shadow-sm">
                <img src={g.image} alt={g.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-4"><h3 className="font-display font-bold text-walnut">{g.name}</h3><p className="mt-1 text-xs text-muted-foreground">{g.description}</p></div>
              </div>
            ))}
          </Grid>
        </Section>

        <Section title="Cultura & Roteiros">
          <Grid>
            {culture.data?.map((c) => (
              <div key={c.id} className="overflow-hidden rounded-2xl bg-card shadow-sm">
                <img src={c.image} alt={c.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-4"><h3 className="font-display font-bold text-walnut">{c.title}</h3><p className="mt-1 text-xs text-muted-foreground">{c.description}</p></div>
              </div>
            ))}
          </Grid>
        </Section>
      </div>
    </MainLayout>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 font-display text-2xl font-bold text-walnut">{title}</h2>
      {children}
    </section>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}
