import { Link } from "@tanstack/react-router";
import { Bell, Menu, MapPin, User } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const linkCls = "text-sm font-medium text-walnut-foreground/90 hover:text-walnut-foreground transition-colors";

  return (
    <header className="sticky top-0 z-40 bg-walnut text-walnut-foreground shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <MapPin className="h-6 w-6 text-fern" />
          <span>Kamba<span className="text-fern">Tour</span></span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/guides" className={linkCls}>Encontrar Guia</Link>
          <Link to="/explore" className={linkCls}>Explorar</Link>
          <Link to="/attractions" className={linkCls}>Pontos Turísticos</Link>
          <Link to="/hotels" className={linkCls}>Hotéis</Link>
          <Link to="/about" className={linkCls}>Sobre</Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Link to="/notifications" className="rounded-full p-2 hover:bg-white/10" aria-label="Notificações">
                <Bell className="h-5 w-5" />
              </Link>
              <Link
                to={user.role === "guide" ? "/guide/dashboard" : "/tourist/dashboard"}
                className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
              >
                <User className="h-4 w-4" />
                {user.name.split(" ")[0]}
              </Link>
              <button onClick={logout} className="text-sm underline underline-offset-4 opacity-80">Sair</button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkCls}>Entrar</Link>
              <Link
                to="/register"
                className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground hover:opacity-90"
              >Criar conta</Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-walnut">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {[
              { to: "/guides", label: "Encontrar Guia" },
              { to: "/explore", label: "Explorar" },
              { to: "/attractions", label: "Pontos Turísticos" },
              { to: "/hotels", label: "Hotéis" },
              { to: "/about", label: "Sobre" },
            ].map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm hover:bg-white/10">{l.label}</Link>
            ))}
            {!user && (
              <div className="mt-2 flex gap-2">
                <Link to="/login" onClick={() => setOpen(false)} className="flex-1 rounded-md border border-white/30 px-3 py-2 text-center text-sm">Entrar</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="flex-1 rounded-md bg-brand px-3 py-2 text-center text-sm font-semibold">Criar conta</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
