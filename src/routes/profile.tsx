import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Perfil — Kamba Tour" },
      { name: "description", content: "As suas informações pessoais no Kamba Tour." },
      { property: "og:title", content: "Perfil — Kamba Tour" },
      { property: "og:description", content: "As suas informações pessoais no Kamba Tour." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut">O meu perfil</h1>
        <div className="mt-6 rounded-2xl bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-bold text-brand-foreground">
              {(user?.name ?? "?").slice(0,1)}
            </div>
            <div>
              <p className="font-display text-xl font-bold text-walnut">{user?.name ?? "Visitante"}</p>
              <p className="text-sm text-muted-foreground">{user?.email ?? "Faça login para ver o seu perfil"}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-fern">{user?.role ?? "—"}</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
