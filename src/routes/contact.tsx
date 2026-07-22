import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { MainLayout } from "@/layouts/MainLayout";
import { Mail, MapPin, Phone } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.string().email("Email inválido"),
  message: z.string().min(10, "Mensagem muito curta").max(1000, "Máx 1000 caracteres"),
});
type FormData = z.infer<typeof schema>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contactar — Kamba Tour" },
      { name: "description", content: "Entre em contacto com a equipa Kamba Tour." },
      { property: "og:title", content: "Contactar — Kamba Tour" },
      { property: "og:description", content: "Entre em contacto com a equipa Kamba Tour." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const onSubmit = async (_d: FormData) => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success("Mensagem enviada!");
    reset();
  };
  return (
    <MainLayout>
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold text-walnut">Falar connosco</h1>
          <p className="mt-2 text-muted-foreground">Estamos por perto. Envie-nos uma mensagem e responderemos rapidamente.</p>
          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-fern" /> hi@kambatour.ao</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-fern" /> +244 900 000 000</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-fern" /> Malanje, Angola</li>
          </ul>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl bg-card p-6 shadow-sm">
          <Field label="Nome" error={errors.name?.message}><input {...register("name")} className="input" /></Field>
          <Field label="Email" error={errors.email?.message}><input {...register("email")} type="email" className="input" /></Field>
          <Field label="Mensagem" error={errors.message?.message}><textarea {...register("message")} rows={5} className="input" /></Field>
          <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-brand py-3 font-semibold text-brand-foreground hover:opacity-90 disabled:opacity-50">
            {isSubmitting ? "A enviar..." : "Enviar mensagem"}
          </button>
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
