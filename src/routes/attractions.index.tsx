import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { attractionsService } from "@/services";
import { AttractionCard } from "@/components/AttractionCard";
import { CardSkeleton } from "@/components/Skeleton";
import { EmptyState } from "@/components/States";

export const Route = createFileRoute("/attractions/")({
  head: () => ({
    meta: [
      { title: "Pontos Turísticos — Kamba Tour" },
      { name: "description", content: "Descubra os pontos turísticos mais emblemáticos de Malanje." },
      { property: "og:title", content: "Pontos Turísticos — Kamba Tour" },
      { property: "og:description", content: "Descubra os pontos turísticos mais emblemáticos de Malanje." },
    ],
  }),
  component: AttractionsPage,
});

function AttractionsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["attractions"], queryFn: () => attractionsService.list() });
  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut md:text-4xl">Pontos Turísticos</h1>
        <p className="mt-1 text-sm text-muted-foreground">Os locais que definem Malanje.</p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({length:6}).map((_,i) => <CardSkeleton key={i} />)
            : data?.length ? data.map((a) => <AttractionCard key={a.id} item={a} />) : <EmptyState />}
        </div>
      </div>
    </MainLayout>
  );
}
