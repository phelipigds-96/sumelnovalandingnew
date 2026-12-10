import logo from "@/assets/sumel-logo.png.asset.json";
import { company, links, nav, socials } from "@/config/site";
import { DripDivider, Sparkle } from "@/components/decorations/Dividers";

export function Footer() {
  return (
    <footer className="relative bg-blue-deep text-white">
      <div className="absolute inset-x-0 top-[2px] -translate-y-full"><DripDivider fill="var(--sumel-blue-deep)" flip className="h-14 sm:h-20" /></div>
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-[1.5rem] bg-white px-5 py-3"><img src={logo.url} alt="Sumel" width={158} height={92} loading="lazy" className="h-14 w-auto" /></div>
            <p className="mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-none text-lemon">{company.tagline}</p>
          </div>
          <nav aria-label="Rodapé">
            <h2 className="font-display text-xl text-pink">Navegue</h2>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => <li key={n.href}><a className="text-white/85 hover:text-lemon" href={n.href}>{n.label}</a></li>)}
              <li><a className="text-white/85 hover:text-lemon" href={links.offers} target="_blank" rel="noopener noreferrer">Ofertas</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-xl text-pink">Siga a Sumel</h2>
            <ul className="mt-4 space-y-2">
              <li><a className="text-white/85 hover:text-lemon" href={socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className="text-white/85 hover:text-lemon" href={socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a className="text-white/85 hover:text-lemon" href={socials.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className="text-white/85 hover:text-lemon" href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
        </div>
        <p aria-hidden className="mt-16 select-none text-center font-display text-[clamp(4rem,18vw,15rem)] font-bold leading-none text-white/10">
          sweet <Sparkle className="inline size-[0.5em] text-red" /> universe
        </p>
        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName} · CNPJ {company.cnpj}</p>
          {links.privacy && <a href={links.privacy} className="hover:text-lemon">Política de Privacidade</a>}
        </div>
      </div>
    </footer>
  );
}
