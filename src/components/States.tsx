import { AlertCircle, Inbox } from "lucide-react";

export function EmptyState({ message = "Sem resultados" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center">
      <Inbox className="h-10 w-10 text-muted-foreground" />
      <p className="mt-3 text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

export function ErrorState({ message = "Ocorreu um erro" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 py-16 text-center">
      <AlertCircle className="h-10 w-10 text-destructive" />
      <p className="mt-3 text-sm text-destructive">{message}</p>
    </div>
  );
}
