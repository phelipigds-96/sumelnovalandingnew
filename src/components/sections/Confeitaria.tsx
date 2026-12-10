import confeitaria from "@/assets/confeitaria.webp.asset.json";
import brig from "@/assets/brigadeiro.webp.asset.json";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/Reveal";
import { CreamDivider, Sparkle } from "@/components/decorations/Dividers";

export function Confeitaria() {
  return (
    <section aria-labelledby="conf-title" className="relative overflow-hidden bg-blue-deep pb-32 pt-20 text-white sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-8 border-pink">
            <img src={confeitaria.url} alt="Confeiteira finalizando a cobertura de um bolo" loading="lazy" width={800} height={1200} className="h-full w-full object-cover" />
          </div>
          <img src={brig.url} alt="" aria-hidden loading="lazy" width={900} height={600} className="absolute -bottom-10 -right-6 w-48 animate-float drop-shadow-2xl sm:w-60" />
          <div className="absolute -left-4 top-10 -rotate-12 rounded-full bg-lemon px-5 py-3 font-display text-lg font-bold text-blue-deep shadow-lg">desde 2000</div>
        </Reveal>
        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="text-sm font-bold tracking-[0.25em] text-pink">PARA QUEM FAZ ACONTECER</p>
          <h2 id="conf-title" className="mt-4 text-[clamp(3rem,7vw,6.2rem)] font-bold">
            Seu talento.<br />
            <span className="ml-[0.6em] inline-block text-pink">Nossa</span> <span className="text-lemon">especialidade.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/85">
            Da primeira receita ao seu próprio negócio, a Sumel está presente em cada etapa da sua jornada. Encontre ingredientes, chocolates, coberturas, acessórios e tudo o que você precisa para transformar criatividade em grandes resultados.
          </p>
          <div className="mt-10"><PillButton href="#lojas" variant="red">Encontre uma Sumel</PillButton></div>
        </Reveal>
      </div>
      <Sparkle className="absolute right-[8%] top-16 size-12 animate-float text-pink" />
      <div className="absolute inset-x-0 bottom-0"><CreamDivider fill="var(--candy-pink)" className="h-14 sm:h-24" /></div>
    </section>
  );
}
