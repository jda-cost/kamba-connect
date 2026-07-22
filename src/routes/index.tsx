import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, Compass, Search, ShieldCheck, MapPin } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { guidesService, attractionsService, hotelsService, gastronomyService, cultureService } from "@/services";
import { GuideCard } from "@/components/GuideCard";
import { AttractionCard } from "@/components/AttractionCard";
import { HotelCard } from "@/components/HotelCard";
import { CardSkeleton } from "@/components/Skeleton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kamba Tour — Guias turísticos verificados em Malanje, Angola" },
      { name: "description", content: "Encontre guias verificados, explore pontos turísticos, hotéis e a cultura de Malanje com o Kamba Tour." },
      { property: "og:title", content: "Kamba Tour — Descubra Angola" },
      { property: "og:description", content: "Guias verificados, atrações, hotéis e cultura de Malanje." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const guides = useQuery({ queryKey: ["guides", "top"], queryFn: () => guidesService.list() });
  const attractions = useQuery({ queryKey: ["attractions"], queryFn: () => attractionsService.list() });
  const hotels = useQuery({ queryKey: ["hotels"], queryFn: () => hotelsService.list() });
  const gastro = useQuery({ queryKey: ["gastro"], queryFn: () => gastronomyService.list() });
  const culture = useQuery({ queryKey: ["culture"], queryFn: () => cultureService.list() });

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1920&auto=format&fit=crop"
            alt="Quedas de Kalandula, Malanje"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-walnut/85 via-walnut/60 to-brand/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-fern-foreground/90">
            <MapPin className="h-4 w-4" /> Malanje, Angola
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-6xl">
            Descubra Angola. <span className="text-fern">Viva</span> a nossa cultura.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Conecte-se a guias turísticos verificados em Malanje. Segurança, autenticidade e experiências inesquecíveis.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); navigate({ to: "/guides", search: { q } as never }); }}
            className="mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur md:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Procure um guia, destino ou especialidade..."
                className="w-full rounded-xl bg-transparent py-3 pl-10 pr-3 text-sm outline-none"
              />
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground hover:opacity-90">
              Encontrar Guia <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/80">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-fern" /> Guias verificados</span>
            <span className="flex items-center gap-2"><Compass className="h-4 w-4 text-fern" /> Roteiros autênticos</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-fern" /> Focados em Malanje</span>
          </div>
        </div>
      </section>

      {/* Destinos em destaque */}
      <Section title="Destinos em destaque" subtitle="Os locais mais icónicos de Malanje" href="/attractions">
        {attractions.isLoading ? (
          <Grid><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /></Grid>
        ) : (
          <Grid>{attractions.data?.map((a) => <AttractionCard key={a.id} item={a} />)}</Grid>
        )}
      </Section>

      {/* Guias recomendados */}
      <Section title="Guias recomendados" subtitle="Profissionais verificados e bem avaliados" href="/guides">
        {guides.isLoading ? (
          <Grid><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /></Grid>
        ) : (
          <Grid>{guides.data?.slice(0, 4).map((g) => <GuideCard key={g.id} guide={g} />)}</Grid>
        )}
      </Section>

      {/* Hotéis */}
      <Section title="Onde ficar" subtitle="Hotéis selecionados em Malanje" href="/hotels">
        {hotels.isLoading ? (
          <Grid><CardSkeleton /><CardSkeleton /><CardSkeleton /></Grid>
        ) : (
          <Grid>{hotels.data?.map((h) => <HotelCard key={h.id} hotel={h} />)}</Grid>
        )}
      </Section>

      {/* Gastronomia + Cultura */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold text-walnut">Gastronomia</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sabores autênticos de Angola</p>
          <div className="mt-6 space-y-4">
            {gastro.data?.map((g) => (
              <div key={g.id} className="flex gap-4 overflow-hidden rounded-2xl bg-card p-3 shadow-sm">
                <img src={g.image} alt={g.name} className="h-20 w-20 rounded-xl object-cover" loading="lazy" />
                <div>
                  <h4 className="font-semibold text-walnut">{g.name}</h4>
                  <p className="text-xs text-muted-foreground">{g.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold text-walnut">Cultura</h2>
          <p className="mt-1 text-sm text-muted-foreground">História e património de Malanje</p>
          <div className="mt-6 space-y-4">
            {culture.data?.map((c) => (
              <div key={c.id} className="flex gap-4 overflow-hidden rounded-2xl bg-card p-3 shadow-sm">
                <img src={c.image} alt={c.title} className="h-20 w-20 rounded-xl object-cover" loading="lazy" />
                <div>
                  <h4 className="font-semibold text-walnut">{c.title}</h4>
                  <p className="text-xs text-muted-foreground">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="ethnic-pattern overflow-hidden rounded-3xl bg-walnut px-8 py-12 text-center text-walnut-foreground md:px-16 md:py-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Pronto para viver Angola?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">Crie a sua conta grátis e comece a planear a sua próxima aventura em Malanje.</p>
          <Link to="/register" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground hover:opacity-90">
            Criar conta grátis <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}

function Section({ title, subtitle, href, children }: { title: string; subtitle?: string; href: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-walnut md:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <Link to={href} className="hidden text-sm font-semibold text-brand hover:underline md:inline">Ver todos →</Link>
      </div>
      {children}
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}
