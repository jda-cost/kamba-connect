import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { ShieldCheck, Users, Compass } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Sobre — Kamba Tour" },
      { name: "description", content: "A missão do Kamba Tour: conectar turistas a guias verificados em Angola." },
      { property: "og:title", content: "Sobre — Kamba Tour" },
      { property: "og:description", content: "A missão do Kamba Tour: conectar turistas a guias verificados em Angola." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">Sobre nós</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-walnut md:text-5xl">Conectar turistas a guias verificados em Angola.</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          O Kamba Tour nasce para resolver um problema real: encontrar guias turísticos de confiança em Angola.
          Nesta primeira fase, focamo-nos em Malanje — terra das Quedas de Kalandula e das Pedras Negras de Pungo Andongo.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Feature icon={<ShieldCheck className="h-5 w-5" />} title="Guias verificados" desc="Todos os guias são validados antes de estarem disponíveis." />
          <Feature icon={<Users className="h-5 w-5" />} title="Avaliações reais" desc="Turistas partilham as suas experiências." />
          <Feature icon={<Compass className="h-5 w-5" />} title="Experiências autênticas" desc="Roteiros culturais, naturais e de aventura." />
        </div>
      </div>
    </MainLayout>
  );
}
function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fern/15 text-fern">{icon}</div>
      <h3 className="mt-3 font-display text-lg font-bold text-walnut">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
