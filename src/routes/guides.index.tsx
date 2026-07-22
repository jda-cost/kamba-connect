import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { SearchBar } from "@/components/SearchBar";
import { GuideCard } from "@/components/GuideCard";
import { CardSkeleton } from "@/components/Skeleton";
import { EmptyState, ErrorState } from "@/components/States";
import { guidesService } from "@/services";
import { Filter } from "lucide-react";

export const Route = createFileRoute("/guides/")({
  validateSearch: (s: Record<string, unknown>) => ({ q: (s.q as string) ?? "" }),
  head: () => ({
    meta: [
      { title: "Encontrar Guia — Kamba Tour" },
      { name: "description", content: "Explore guias turísticos verificados em Malanje. Filtre por município, idioma, especialidade e disponibilidade." },
      { property: "og:title", content: "Encontrar Guia — Kamba Tour" },
      { property: "og:description", content: "Guias turísticos verificados em Malanje." },
    ],
  }),
  component: GuidesListPage,
});

const MUNICIPALITIES = ["Malanje", "Cacuso", "Kalandula", "Cangandala"];
const LANGUAGES = ["Português", "Inglês", "Francês", "Espanhol", "Kimbundu"];
const SPECIALTIES = ["Natureza", "Cultura", "História", "Aventura", "Gastronomia", "Ecoturismo", "Fotografia"];

function GuidesListPage() {
  const { q: initialQ } = Route.useSearch();
  const [q, setQ] = useState(initialQ);
  const [municipality, setMunicipality] = useState("");
  const [language, setLanguage] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [minExperience, setMinExp] = useState(0);
  const [availability, setAvailability] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filters = useMemo(() => ({ q, municipality, language, specialty, minExperience, availability }), [q, municipality, language, specialty, minExperience, availability]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["guides", filters],
    queryFn: () => guidesService.list(filters),
  });

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-walnut md:text-4xl">Encontre o guia ideal</h1>
          <p className="mt-1 text-sm text-muted-foreground">Guias verificados em Malanje, prontos para o receber.</p>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <div className="flex-1"><SearchBar value={q} onChange={setQ} placeholder="Pesquisar por nome..." /></div>
          <button onClick={() => setShowFilters(!showFilters)} className="inline-flex items-center justify-center gap-2 rounded-full bg-walnut px-5 py-3 text-sm font-semibold text-walnut-foreground md:hidden">
            <Filter className="h-4 w-4" /> Filtros
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[280px_1fr]">
          <aside className={`${showFilters ? "block" : "hidden"} md:block`}>
            <div className="sticky top-24 space-y-4 rounded-2xl bg-card p-5 shadow-sm">
              <FilterSelect label="Município" value={municipality} onChange={setMunicipality} options={MUNICIPALITIES} />
              <FilterSelect label="Idioma" value={language} onChange={setLanguage} options={LANGUAGES} />
              <FilterSelect label="Especialidade" value={specialty} onChange={setSpecialty} options={SPECIALTIES} />
              <div>
                <label className="mb-1 block text-sm font-medium text-walnut">Experiência mínima: {minExperience} anos</label>
                <input type="range" min={0} max={20} value={minExperience} onChange={(e) => setMinExp(Number(e.target.value))} className="w-full accent-[var(--brand)]" />
              </div>
              <FilterSelect label="Disponibilidade" value={availability} onChange={setAvailability} options={["Disponível", "Ocupado"]} />
              <button onClick={() => { setMunicipality(""); setLanguage(""); setSpecialty(""); setMinExp(0); setAvailability(""); }} className="w-full rounded-full border border-border py-2 text-xs font-semibold">Limpar filtros</button>
            </div>
          </aside>

          <section>
            {isError && <ErrorState message="Não foi possível carregar os guias." />}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
              </div>
            ) : data && data.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {data.map((g) => <GuideCard key={g.id} guide={g} />)}
              </div>
            ) : (
              <EmptyState message="Nenhum guia encontrado com estes filtros." />
            )}
          </section>
        </div>
      </div>
    </MainLayout>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-walnut">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm">
        <option value="">Todos</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
