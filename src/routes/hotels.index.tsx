import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { hotelsService } from "@/services";
import { HotelCard } from "@/components/HotelCard";
import { CardSkeleton } from "@/components/Skeleton";
import { EmptyState } from "@/components/States";

export const Route = createFileRoute("/hotels/")({
  head: () => ({
    meta: [
      { title: "Hotéis em Malanje — Kamba Tour" },
      { name: "description", content: "Hotéis selecionados em Malanje, Angola." },
      { property: "og:title", content: "Hotéis em Malanje — Kamba Tour" },
      { property: "og:description", content: "Hotéis selecionados em Malanje, Angola." },
    ],
  }),
  component: HotelsPage,
});
function HotelsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["hotels"], queryFn: () => hotelsService.list() });
  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut md:text-4xl">Hotéis</h1>
        <p className="mt-1 text-sm text-muted-foreground">Onde dormir em Malanje.</p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({length:6}).map((_,i)=> <CardSkeleton key={i} />)
            : data?.length ? data.map((h) => <HotelCard key={h.id} hotel={h} />) : <EmptyState />}
        </div>
      </div>
    </MainLayout>
  );
}
