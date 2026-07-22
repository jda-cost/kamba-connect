import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { MainLayout } from "@/layouts/MainLayout";
import { useAuth } from "@/contexts/AuthContext";

const schema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { path: ["confirm"], message: "As palavras-passe não coincidem" });

type FormData = z.infer<typeof schema>;

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Criar conta — Kamba Tour" },
      { name: "description", content: "Crie a sua conta de turista no Kamba Tour." },
      { property: "og:title", content: "Criar conta — Kamba Tour" },
      { property: "og:description", content: "Crie a sua conta de turista no Kamba Tour." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const { register: doRegister } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: FormData) => {
    await doRegister(d.name, d.email, d.password);
    toast.success("Conta criada!");
    navigate({ to: "/tourist/dashboard" });
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-md px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-walnut">Criar conta de turista</h1>
        <p className="mt-2 text-sm text-muted-foreground">Junte-se e comece a explorar Malanje.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4 rounded-2xl bg-card p-6 shadow-sm">
          <Field label="Nome completo" error={errors.name?.message}><input {...register("name")} className="input" /></Field>
          <Field label="Email" error={errors.email?.message}><input {...register("email")} type="email" className="input" /></Field>
          <Field label="Palavra-passe" error={errors.password?.message}><input {...register("password")} type="password" className="input" /></Field>
          <Field label="Confirmar palavra-passe" error={errors.confirm?.message}><input {...register("confirm")} type="password" className="input" /></Field>
          <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-brand py-3 font-semibold text-brand-foreground hover:opacity-90 disabled:opacity-50">
            {isSubmitting ? "A criar..." : "Criar conta"}
          </button>
          <p className="text-center text-sm text-muted-foreground">
            Já tem conta? <Link to="/login" className="font-semibold text-brand hover:underline">Entrar</Link>
          </p>
        </form>
      </div>
      <style>{`.input { width:100%; border-radius:.5rem; border:1px solid var(--border); background:var(--background); padding:.65rem .8rem; font-size:.875rem; outline:none; } .input:focus { border-color:var(--brand); box-shadow:0 0 0 3px color-mix(in oklab, var(--brand) 20%, transparent);}`}</style>
    </MainLayout>
  );
}
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-walnut">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
