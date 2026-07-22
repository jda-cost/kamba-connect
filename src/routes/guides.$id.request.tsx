import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { guidesService, attractionsService } from "@/services";

const schema = z.object({
  date: z.string().min(1, "Selecione uma data"),
  time: z.string().min(1, "Selecione um horário"),
  destination: z.string().min(1, "Selecione um destino"),
  notes: z.string().max(500).optional(),
});
type FormData = z.infer<typeof schema>;

export const Route = createFileRoute("/guides/$id/request")({
  head: () => ({
    meta: [
      { title: "Solicitar guia — Kamba Tour" },
      { name: "description", content: "Envie um pedido de guia turístico verificado no Kamba Tour." },
      { property: "og:title", content: "Solicitar guia — Kamba Tour" },
      { property: "og:description", content: "Envie um pedido de guia turístico verificado no Kamba Tour." },
    ],
  }),
  component: RequestPage,
});

function RequestPage() {
  const { id } = Route.useParams();
  const [done, setDone] = useState(false);
  const { data: guide } = useQuery({ queryKey: ["guide", id], queryFn: () => guidesService.get(id) });
  const { data: attractions } = useQuery({ queryKey: ["attractions"], queryFn: () => attractionsService.list() });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: FormData) => {
    await guidesService.createRequest({
      touristId: "t-1", guideId: id, date: d.date, time: d.time, destination: d.destination,
    });
    toast.success("Pedido enviado!");
    setDone(true);
  };

  if (done) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <CheckCircle2 className="mx-auto h-16 w-16 text-fern" />
          <h1 className="mt-4 font-display text-3xl font-bold text-walnut">Pedido enviado!</h1>
          <p className="mt-2 text-sm text-muted-foreground">O guia irá responder em breve. Poderá acompanhar o pedido no seu painel.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/tourist/dashboard" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground">Ver os meus pedidos</Link>
            <Link to="/guides" className="rounded-full border border-border px-5 py-3 text-sm font-semibold">Explorar mais guias</Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-lg px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-walnut">Solicitar guia</h1>
        {guide && <p className="mt-1 text-sm text-muted-foreground">Guia selecionado: <strong className="text-walnut">{guide.name}</strong></p>}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 rounded-2xl bg-card p-6 shadow-sm">
          <Field label="Data" error={errors.date?.message}>
            <input type="date" {...register("date")} className="input" />
          </Field>
          <Field label="Horário" error={errors.time?.message}>
            <input type="time" {...register("time")} className="input" />
          </Field>
          <Field label="Destino" error={errors.destination?.message}>
            <select {...register("destination")} className="input">
              <option value="">Selecionar destino</option>
              {attractions?.map((a) => <option key={a.id} value={a.name}>{a.name}</option>)}
            </select>
          </Field>
          <Field label="Notas (opcional)">
            <textarea {...register("notes")} rows={3} className="input" placeholder="Detalhes adicionais..." />
          </Field>
          <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-brand py-3 font-semibold text-brand-foreground hover:opacity-90 disabled:opacity-50">
            {isSubmitting ? "A enviar..." : "Enviar pedido"}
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
