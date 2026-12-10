import cake from "@/assets/hero-cake.webp.asset.json";
import cupcake from "@/assets/cupcake.webp.asset.json";
import brig from "@/assets/brigadeiro.webp.asset.json";
import candy from "@/assets/candy.webp.asset.json";
import { PillButton } from "@/components/ui/PillButton";
import { Sparkle, Sprinkles, DripDivider } from "@/components/decorations/Dividers";

export function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-blue text-white">
      {/* background graphics */}
      <svg aria-hidden viewBox="0 0 800 800" className="absolute -right-40 top-10 -z-10 w-[min(80vw,900px)] animate-spin-slow opacity-20">
        <path fill="none" stroke="var(--bubble-blue)" strokeWidth="2" strokeDasharray="6 14" d="M400 50a350 350 0 1 1 0 700a350 350 0 1 1 0-700" />
      </svg>
      <div aria-hidden className="absolute -left-24 bottom-24 -z-10 size-72 rounded-full bg-blue-deep/50 blur-3xl" />
      <div className="mx-auto grid min-h-[88svh] max-w-7xl items-center gap-6 px-5 pb-28 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <p className="animate-rise text-sm font-bold tracking-[0.25em] text-bubble">UM UNIVERSO DE POSSIBILIDADES</p>
          <h1 id="hero-title" className="mt-5 animate-rise text-[clamp(3rem,7.4vw,6.4rem)] font-bold [animation-delay:120ms]">
            <span className="whitespace-nowrap">A vida tem mais</span><br />
            <span className="relative inline-block -rotate-2 text-lemon">
              sabor aqui!
              <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full"><path d="M4 14c80-12 200-14 292-4" stroke="var(--sumel-red)" strokeWidth="7" fill="none" strokeLinecap="round" /></svg>
            </span>
          </h1>
          <p className="mt-7 max-w-md animate-rise text-lg font-medium text-white/90 [animation-delay:240ms] sm:text-xl">
            Para quem ama doces. Para quem cria. Para quem faz acontecer.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap gap-4 [animation-delay:360ms]">
            <PillButton href="#universo">Explore nosso universo</PillButton>
            <PillButton href="#lojas" variant="outline-light">Encontre uma Sumel</PillButton>
          </div>
        </div>

        {/* gastronomic universe */}
        <div className="relative mx-auto aspect-square w-full max-w-[640px]">
          <div aria-hidden className="absolute inset-[8%] rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-pink/90" />
          <div aria-hidden className="absolute inset-[16%] rounded-full border-4 border-dashed border-white/40 animate-spin-slow" />
          <img src={cake.url} alt="Bolo confeitado com cobertura rosa, morangos e granulados" width={900} height={900} fetchPriority="high" className="absolute inset-[4%] z-10 h-[92%] w-[92%] animate-rise object-contain drop-shadow-[0_30px_30px_oklch(0.2_0.1_266/0.45)] [animation-delay:200ms]" />
          <img src={cupcake.url} alt="" width={600} height={900} className="absolute -left-[4%] bottom-[2%] z-20 w-[30%] animate-float drop-shadow-xl" style={{ "--r": "-8deg" } as React.CSSProperties} />
          <img src={brig.url} alt="" width={900} height={600} className="absolute -right-[2%] bottom-[6%] z-20 w-[34%] animate-float drop-shadow-xl [animation-delay:1.2s]" style={{ "--r": "6deg" } as React.CSSProperties} />
          <img src={candy.url} alt="" width={900} height={600} className="absolute -top-[2%] right-[2%] z-0 w-[34%] animate-float opacity-95 [animation-delay:2s]" style={{ "--r": "12deg" } as React.CSSProperties} />
          <Sparkle className="absolute left-[6%] top-[10%] size-10 animate-float text-lemon" />
          <Sparkle className="absolute right-[10%] top-[48%] z-30 size-6 animate-float text-white [animation-delay:1s]" />
          <Sprinkles className="absolute left-[18%] top-[2%] w-28 animate-float [animation-delay:.6s]" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20"><DripDivider fill="var(--sumel-red)" flip className="h-16 sm:h-24" /></div>
    </section>
  );
}
