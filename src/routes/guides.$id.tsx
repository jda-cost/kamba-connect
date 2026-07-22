import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { guidesService, reviewsService } from "@/services";
import { Rating } from "@/components/Rating";
import { BadgeCheck, MapPin, Languages, Award, Users } from "lucide-react";
import { CardSkeleton } from "@/components/Skeleton";

export const Route = createFileRoute("/guides/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Perfil de guia — Kamba Tour` },
      { name: "description", content: `Perfil detalhado do guia ${params.id} no Kamba Tour.` },
      { property: "og:title", content: "Perfil de guia — Kamba Tour" },
      { property: "og:description", content: "Perfil detalhado do guia no Kamba Tour." },
    ],
  }),
  component: GuideDetailPage,
  notFoundComponent: () => (
    <MainLayout><div className="mx-auto max-w-2xl px-4 py-20 text-center">Guia não encontrado.</div></MainLayout>
  ),
  errorComponent: () => (
    <MainLayout><div className="mx-auto max-w-2xl px-4 py-20 text-center">Erro ao carregar o perfil.</div></MainLayout>
  ),
});

function GuideDetailPage() {
  const { id } = Route.useParams();
  const { data: guide, isLoading } = useQuery({ queryKey: ["guide", id], queryFn: async () => {
    const g = await guidesService.get(id);
    if (!g) throw notFound();
    return g;
  }});
  const { data: reviews } = useQuery({ queryKey: ["reviews", "guide", id], queryFn: () => reviewsService.forTarget("guide", id) });

  if (isLoading) return <MainLayout><div className="mx-auto max-w-5xl px-4 py-10"><CardSkeleton /></div></MainLayout>;
  if (!guide) return null;

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[300px_1fr]">
          <div>
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img src={guide.photo} alt={guide.name} className="aspect-square w-full object-cover" />
            </div>
            <Link
              to="/guides/$id/request"
              params={{ id: guide.id }}
              className="mt-4 block w-full rounded-full bg-brand py-3 text-center text-sm font-semibold text-brand-foreground hover:opacity-90"
            >Solicitar Guia</Link>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-3xl font-bold text-walnut">{guide.name}</h1>
              {guide.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-fern px-2.5 py-1 text-xs font-semibold text-fern-foreground">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verificado
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <Rating value={guide.rating} count={guide.reviewsCount} />
              <span>{guide.age} anos</span>
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-fern" /> {guide.municipality}, {guide.province}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-walnut/90">{guide.bio}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat icon={<Award className="h-4 w-4" />} label="Experiência" value={`${guide.experienceYears} anos`} />
              <Stat icon={<Users className="h-4 w-4" />} label="Passeios" value={String(guide.toursCompleted)} />
              <Stat icon={<Languages className="h-4 w-4" />} label="Idiomas" value={String(guide.languages.length)} />
              <Stat icon={<MapPin className="h-4 w-4" />} label="Zonas" value={String(guide.zones.length)} />
            </div>

            <Block title="Idiomas">{guide.languages.map((l) => <Chip key={l}>{l}</Chip>)}</Block>
            <Block title="Especialidades">{guide.specialties.map((s) => <Chip key={s}>{s}</Chip>)}</Block>
            <Block title="Zonas de atuação">{guide.zones.map((z) => <Chip key={z}>{z}</Chip>)}</Block>

            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-walnut">Avaliações</h3>
              <div className="mt-3 space-y-3">
                {(reviews ?? []).length === 0 && <p className="text-sm text-muted-foreground">Sem avaliações ainda.</p>}
                {reviews?.map((r) => (
                  <div key={r.id} className="rounded-xl bg-card p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-walnut">{r.author}</p>
                      <Rating value={r.rating} />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{r.comment}</p>
                    <p className="mt-1 text-xs text-muted-foreground/70">{r.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-card p-3 shadow-sm">
      <div className="flex items-center gap-1 text-xs text-muted-foreground">{icon}{label}</div>
      <p className="mt-1 font-semibold text-walnut">{value}</p>
    </div>
  );
}
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-linen px-3 py-1 text-xs font-medium text-walnut">{children}</span>;
}
