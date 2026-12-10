import confeitaria from "@/assets/confeitaria.webp.asset.json";
import chocolates from "@/assets/chocolates.webp.asset.json";
import guloseimas from "@/assets/guloseimas.webp.asset.json";
import embalagens from "@/assets/embalagens.webp.asset.json";
import festas from "@/assets/festas.webp.asset.json";
import cupcake from "@/assets/cupcake.webp.asset.json";
import { Reveal } from "@/components/Reveal";
import { Sparkle, ScallopDivider } from "@/components/decorations/Dividers";

function Tile({ img, alt, title, text, tone, className = "", titleClass = "", children }: { img: string; alt: string; title: string; text: string; tone: string; className?: string; titleClass?: string; children?: React.ReactNode }) {
  return (
    <article className={`group relative overflow-hidden rounded-[2.2rem] ${tone} ${className}`}>
      <img src={img} alt={alt} loading="lazy" width={1200} height={1200} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-linear-to-t from-[oklch(0.2_0.08_266/0.75)] via-transparent to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-6 text-white sm:p-8">
        <h3 className={`text-[clamp(2rem,4vw,3.4rem)] font-bold ${titleClass}`}>{title}</h3>
        <p className="mt-2 max-w-xs text-base font-medium text-white/90">{text}</p>
      </div>
      {children}
    </article>
  );
}

export function Universe() {
  return (
    <section id="universo" aria-labelledby="uni-title" className="relative bg-cream pb-28 pt-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.25em] text-red">UM MUNDO DE SABORES</p>
            <h2 id="uni-title" className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold text-blue">Qual é a sua <span className="text-red">paixão?</span></h2>
          </div>
          <p className="max-w-sm text-lg text-blue-deep/80 md:justify-self-end">Da sua próxima receita ao seu doce favorito, tudo começa na Sumel.</p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[240px] lg:grid-cols-12 lg:auto-rows-[200px] lg:gap-5">
          <Reveal className="sm:col-span-2 sm:row-span-2 lg:col-span-7 lg:row-span-3">
            <article className="group relative h-full overflow-visible rounded-[2.6rem] bg-pink">
              <div className="absolute inset-0 overflow-hidden rounded-[2.6rem]">
                <img src={confeitaria.url} alt="Mãos confeitando um bolo com saco de confeitar" loading="lazy" width={800} height={1200} className="absolute right-0 top-0 h-full w-[62%] object-cover transition-transform duration-700 group-hover:scale-105 [mask-image:linear-gradient(to_right,transparent,black_35%)]" />
              </div>
              <div className="relative flex h-full max-w-[58%] flex-col justify-between p-7 sm:p-10">
                <span className="font-display text-7xl font-bold text-red/90 sm:text-8xl">01</span>
                <div>
                  <h3 className="text-[clamp(2.6rem,6vw,5.2rem)] font-bold text-blue">Confeitaria</h3>
                  <p className="mt-3 max-w-xs text-lg font-medium text-blue-deep">Solte sua criatividade e transforme ingredientes em grandes criações.</p>
                </div>
              </div>
              <img src={cupcake.url} alt="" aria-hidden loading="lazy" width={600} height={900} className="pointer-events-none absolute -bottom-8 right-8 w-28 rotate-[-10deg] drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-6 sm:w-40" />
              <Sparkle className="absolute right-6 top-6 size-8 text-lemon transition-transform duration-500 group-hover:rotate-90" />
            </article>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:row-span-2">
            <Tile img={chocolates.url} alt="Chocolate derretido sobre barras e gotas" title="Chocolates" text="O ingrediente que transforma tudo." tone="bg-choco" className="h-full" titleClass="text-[oklch(0.9_0.08_70)]" />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:row-span-2">
            <Tile img={guloseimas.url} alt="Balas de gelatina e marshmallows coloridos" title="Guloseimas" text="Felicidade em cada mordida." tone="bg-lemon" className="h-full" titleClass="text-lemon" />
          </Reveal>
          <Reveal delay={200} className="lg:col-span-4 lg:row-span-1">
            <Tile img={embalagens.url} alt="Caixas e embalagens para bolos e doces" title="Embalagens" text="Valorize cada detalhe das suas criações." tone="bg-bubble" className="h-full" />
          </Reveal>
          <Reveal delay={250} className="sm:col-span-2 lg:col-span-3 lg:row-span-1">
            <Tile img={festas.url} alt="Mesa de festa com balões e confetes" title="Festas" text="Tudo para celebrar momentos especiais." tone="bg-red" className="h-full" titleClass="!text-[clamp(1.8rem,3vw,2.4rem)]" />
          </Reveal>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0"><ScallopDivider fill="var(--sumel-blue-deep)" className="h-10 sm:h-14" /></div>
    </section>
  );
}
