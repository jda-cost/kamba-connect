import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { guidesService, notificationsService } from "@/services";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/guide/dashboard")({
  head: () => ({
    meta: [
      { title: "Painel do Guia — Kamba Tour" },
      { name: "description", content: "Painel do guia com pedidos, histórico e notificações." },
      { property: "og:title", content: "Painel do Guia — Kamba Tour" },
      { property: "og:description", content: "Painel do guia Kamba Tour." },
    ],
  }),
  component: GuideDashboard,
});

function GuideDashboard() {
  const { user } = useAuth();
  const { data: reqs } = useQuery({ queryKey: ["reqs"], queryFn: () => guidesService.requests() });
  const { data: notifs } = useQuery({ queryKey: ["notifs", user?.id ?? "g-1"], queryFn: () => notificationsService.listFor(user?.id ?? "g-1") });

  const pending = reqs?.filter((r) => r.status === "pendente") ?? [];
  const history = reqs?.filter((r) => r.status !== "pendente") ?? [];

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut">Painel do Guia</h1>
        <p className="mt-1 text-sm text-muted-foreground">Gerir pedidos, histórico e comunicações.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card title="Pedidos pendentes" value={String(pending.length)} />
          <Card title="Histórico" value={String(history.length)} />
          <Card title="Notificações" value={String(notifs?.filter(n=>!n.read).length ?? 0)} />
        </div>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-walnut">Pedidos recebidos</h2>
          <div className="mt-4 space-y-3">
            {pending.length === 0 && <p className="text-sm text-muted-foreground">Sem pedidos pendentes.</p>}
            {pending.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-sm">
                <div>
                  <p className="font-semibold text-walnut">{r.destination}</p>
                  <p className="text-xs text-muted-foreground">{r.date} · {r.time}</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full bg-fern px-4 py-2 text-xs font-semibold text-fern-foreground">Aceitar</button>
                  <button className="rounded-full border border-border px-4 py-2 text-xs font-semibold">Recusar</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-walnut">Histórico</h2>
          <div className="mt-4 overflow-hidden rounded-2xl bg-card shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-linen text-xs uppercase text-walnut">
                <tr><th className="px-4 py-3">Destino</th><th className="px-4 py-3">Data</th><th className="px-4 py-3">Estado</th></tr>
              </thead>
              <tbody>
                {history.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="px-4 py-3">{r.destination}</td>
                    <td className="px-4 py-3">{r.date}</td>
                    <td className="px-4 py-3 capitalize">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{title}</p>
      <p className="mt-1 font-display text-3xl font-bold text-walnut">{value}</p>
    </div>
  );
}
