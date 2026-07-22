import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { guidesService, notificationsService } from "@/services";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/tourist/dashboard")({
  head: () => ({
    meta: [
      { title: "Painel do Turista — Kamba Tour" },
      { name: "description", content: "Painel do turista com pedidos, notificações e avaliações." },
      { property: "og:title", content: "Painel do Turista — Kamba Tour" },
      { property: "og:description", content: "Painel do turista Kamba Tour." },
    ],
  }),
  component: TouristDashboard,
});

function TouristDashboard() {
  const { user } = useAuth();
  const { data: requests } = useQuery({ queryKey: ["reqs"], queryFn: () => guidesService.requests() });
  const { data: notifs } = useQuery({ queryKey: ["notifs", user?.id ?? "t-1"], queryFn: () => notificationsService.listFor(user?.id ?? "t-1") });

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut">Olá, {user?.name?.split(" ")[0] ?? "Turista"} 👋</h1>
        <p className="mt-1 text-sm text-muted-foreground">Bem-vindo ao seu painel Kamba Tour.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card title="Pedidos" value={String(requests?.length ?? 0)} />
          <Card title="Notificações" value={String(notifs?.filter(n=>!n.read).length ?? 0)} />
          <Card title="Perfil" value="Ativo" />
        </div>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-walnut">Os seus pedidos</h2>
          <div className="mt-4 overflow-hidden rounded-2xl bg-card shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-linen text-xs uppercase text-walnut">
                <tr><th className="px-4 py-3">Destino</th><th className="px-4 py-3">Data</th><th className="px-4 py-3">Horário</th><th className="px-4 py-3">Estado</th></tr>
              </thead>
              <tbody>
                {requests?.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-walnut">{r.destination}</td>
                    <td className="px-4 py-3">{r.date}</td>
                    <td className="px-4 py-3">{r.time}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-semibold ${r.status === "confirmado" ? "bg-fern/20 text-fern" : "bg-brand/20 text-brand"}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4">
            <Link to="/guides" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground">Encontrar novo guia</Link>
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
