import { useEffect, useState } from "react";
import logo from "@/assets/sumel-logo.png";
import { nav, links } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-1.5 pl-4 pr-2 transition-all duration-300 sm:py-2 sm:pl-5 sm:pr-2.5 ${scrolled ? "bg-white/95 shadow-[0_12px_32px_-12px_oklch(0.27_0.13_266/0.45)] ring-1 ring-blue/10 backdrop-blur" : "bg-white shadow-[0_8px_24px_-12px_oklch(0.2_0.12_266/0.35)] ring-1 ring-white/80"}`}>
        <a href="#topo" className="shrink-0 rounded-full px-1.5 py-0.5 focus-visible:outline-3 focus-visible:outline-blue" aria-label="Sumel — início">
          <img src={logo} alt="Sumel" width={158} height={92} className="h-9 w-auto sm:h-11" />
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="relative rounded-full px-4 py-2 text-[15px] font-semibold text-blue-deep transition-colors hover:bg-pink/60 hover:text-red">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={links.offers} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-red px-5 py-2.5 font-display text-base font-semibold text-white transition-transform hover:-rotate-2 hover:scale-105 sm:inline-flex">
            Confira as Ofertas
          </a>
          <button type="button" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full bg-blue text-white md:hidden">
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      <div id="menu-mobile" hidden={!open} className="mx-auto mt-2 max-w-6xl rounded-[2rem] bg-white p-4 shadow-xl md:hidden">
        <ul className="grid gap-1">
          {nav.map((n) => (
            <li key={n.href}><a onClick={() => setOpen(false)} href={n.href} className="block rounded-2xl px-4 py-3 font-display text-2xl font-semibold text-blue hover:bg-pink/60">{n.label}</a></li>
          ))}
          <li><a href={links.offers} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-2xl bg-red px-4 py-3 text-center font-display text-xl font-semibold text-white">Confira as Ofertas</a></li>
        </ul>
      </div>
    </header>
  );
}
