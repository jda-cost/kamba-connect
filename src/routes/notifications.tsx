import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { notificationsService } from "@/services";
import { useAuth } from "@/contexts/AuthContext";
import { Bell } from "lucide-react";
import { EmptyState } from "@/components/States";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notificações — Kamba Tour" },
      { name: "description", content: "Notificações da sua conta Kamba Tour." },
      { property: "og:title", content: "Notificações — Kamba Tour" },
      { property: "og:description", content: "Notificações da sua conta Kamba Tour." },
    ],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const { user } = useAuth();
  const uid = user?.id ?? "t-1";
  const { data } = useQuery({ queryKey: ["notifications", uid], queryFn: () => notificationsService.listFor(uid) });

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut">Notificações</h1>
        <div className="mt-6 space-y-3">
          {!data?.length && <EmptyState message="Sem notificações." />}
          {data?.map((n) => (
            <div key={n.id} className={`flex gap-3 rounded-2xl bg-card p-4 shadow-sm ${n.read ? "opacity-70" : ""}`}>
              <div className="rounded-full bg-fern/15 p-2 text-fern"><Bell className="h-4 w-4" /></div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-walnut">{n.title}</p>
                  <span className="text-xs text-muted-foreground">{n.date}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
