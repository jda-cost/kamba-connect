import { Link } from "@tanstack/react-router";
import { MapPin, Instagram, Facebook, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-walnut text-walnut-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <MapPin className="h-6 w-6 text-fern" />
            Kamba<span className="text-fern">Tour</span>
          </div>
          <p className="mt-3 text-sm text-white/70">Descubra Angola. Viva a nossa cultura.</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/90">Explorar</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/guides" className="hover:text-white">Encontrar Guia</Link></li>
            <li><Link to="/attractions" className="hover:text-white">Pontos Turísticos</Link></li>
            <li><Link to="/hotels" className="hover:text-white">Hotéis</Link></li>
            <li><Link to="/explore" className="hover:text-white">Explorar Malanje</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/90">Empresa</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-white">Sobre nós</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contactar</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/90">Contacto</h4>
          <div className="flex gap-3 text-white/80">
            <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
            <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
            <a href="mailto:hi@kambatour.ao" aria-label="Email"><Mail className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Kamba Tour · Feito com orgulho em Angola
      </div>
    </footer>
  );
}
