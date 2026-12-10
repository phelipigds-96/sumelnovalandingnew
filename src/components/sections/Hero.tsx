import type { CSSProperties } from "react";
import cake from "@/assets/hero-cake.png";
import cupcake from "@/assets/cupcake.png";
import brig from "@/assets/brigadeiro.png";
import candy from "@/assets/candy.png";
import { PillButton } from "@/components/ui/PillButton";
import { Sparkle, Sprinkles, HeroIcingDivider } from "@/components/decorations/Dividers";

export function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-blue text-white">
      {/* background depth plane */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_72%_46%,oklch(0.58_0.17_258/0.55),transparent_56%)]"
      />
      <svg aria-hidden viewBox="0 0 800 800" className="pointer-events-none absolute -right-44 top-8 -z-10 w-[min(76vw,860px)] animate-spin-slow opacity-15 lg:opacity-20">
        <path fill="none" stroke="var(--bubble-blue)" strokeWidth="2" strokeDasharray="6 14" d="M400 50a350 350 0 1 1 0 700a350 350 0 1 1 0-700" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-20 -z-10 size-80 rounded-full bg-blue-deep/55 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:min-h-[86svh] lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <p className="animate-rise text-[11px] font-bold tracking-[0.18em] text-bubble sm:text-sm sm:tracking-[0.25em]">
            UM UNIVERSO DE POSSIBILIDADES
          </p>
          <h1
            id="hero-title"
            className="mt-4 animate-rise text-[clamp(2.2rem,10.2vw,3rem)] font-bold leading-[0.96] tracking-[-0.015em] [animation-delay:100ms] sm:mt-5 sm:text-[clamp(3.2rem,5.5vw,5.4rem)]"
          >
            <span className="whitespace-nowrap">A vida tem mais</span>
            <br />
            <span className="relative inline-block -rotate-2 text-lemon">
              sabor aqui!
              <svg
                aria-hidden
                viewBox="0 0 300 22"
                className="pointer-events-none absolute -bottom-[0.16em] left-0 -z-10 w-full"
              >
                <path
                  d="M6 12c78-7 196-8 288-1"
                  stroke="var(--sumel-red)"
                  strokeWidth="6.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-md animate-rise text-base font-medium leading-relaxed text-white/90 [animation-delay:200ms] sm:mt-7 sm:text-xl">
            Para quem ama doces. Para quem cria. Para quem faz acontecer.
          </p>
          <div className="mt-7 flex animate-rise flex-wrap gap-3.5 [animation-delay:300ms] sm:mt-9 sm:gap-4">
            <PillButton href="#universo" className="px-6 text-base sm:px-7 sm:text-lg">
              Explore nosso universo
            </PillButton>
            <PillButton href="#lojas" variant="outline-light" className="px-6 text-base sm:px-7 sm:text-lg">
              Encontre uma Sumel
            </PillButton>
          </div>
        </div>

        {/* gastronomic universe: background halo -> midground centerpiece -> foreground accents */}
        <div className="relative mx-auto aspect-square w-full max-w-[310px] sm:max-w-[440px] lg:max-w-[600px]">
          <div aria-hidden className="absolute inset-[6%] rounded-[44%_56%_40%_60%/52%_44%_56%_48%] bg-pink/25 blur-xl" />
          <div aria-hidden className="absolute inset-[9%] rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-pink/95 shadow-[inset_0_-14px_32px_oklch(0.75_0.12_350/0.35)]" />
          <div aria-hidden className="absolute inset-[15%] rounded-full border-[3px] border-dashed border-white/45 animate-spin-slow" />

          {/* secondary background candy peeking behind upper-right rim */}
          <img
            src={candy}
            alt=""
            width={920}
            height={668}
            className="pointer-events-none absolute right-[0%] top-[3%] z-[4] w-[31%] animate-float opacity-95 drop-shadow-[0_14px_18px_oklch(0.18_0.12_266/0.35)] [animation-delay:1.6s]"
            style={{ "--r": "11deg", "--fy": "-7px", "--fr": "2.5deg", "--fd": "7.4s" } as CSSProperties}
          />

          {/* grounding studio shadow beneath the protagonist cake */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[6%] left-1/2 z-[5] h-[11%] w-[64%] -translate-x-1/2 rounded-full bg-blue-deep/55 blur-xl"
          />

          {/* midground protagonist cake */}
          <img
            src={cake}
            alt="Bolo confeitado com cobertura rosa, morangos e granulados"
            width={683}
            height={821}
            fetchPriority="high"
            className="absolute inset-[5%] z-10 h-[90%] w-[90%] animate-rise object-contain drop-shadow-[0_28px_32px_oklch(0.18_0.12_266/0.5)] [animation-delay:160ms]"
          />

          {/* midground-foreground flanking sweets */}
          <img
            src={cupcake}
            alt=""
            width={678}
            height={875}
            className="pointer-events-none absolute -left-[2%] bottom-[3%] z-20 w-[28%] animate-float drop-shadow-[0_18px_22px_oklch(0.18_0.12_266/0.5)] sm:-left-[3%]"
            style={{ "--r": "-8deg", "--fy": "-10px", "--fr": "3deg", "--fd": "5.4s" } as CSSProperties}
          />
          <img
            src={brig}
            alt=""
            width={770}
            height={533}
            className="pointer-events-none absolute -right-[2%] bottom-[5%] z-20 w-[33%] animate-float drop-shadow-[0_18px_22px_oklch(0.18_0.12_266/0.5)] [animation-delay:0.9s]"
            style={{ "--r": "6deg", "--fy": "-8px", "--fr": "-2.5deg", "--fd": "6.6s" } as CSSProperties}
          />

          {/* foreground confectionery sparkles & sprinkles */}
          <Sparkle
            className="pointer-events-none absolute left-[6%] top-[10%] z-20 size-8 animate-float text-lemon sm:size-10"
            style={{ "--r": "0deg", "--fy": "-9px", "--fr": "10deg", "--fd": "4.8s" } as CSSProperties}
          />
          <Sparkle
            className="pointer-events-none absolute right-[9%] top-[47%] z-30 size-5 animate-float text-white/95 sm:size-6"
            style={{ "--r": "8deg", "--fy": "-7px", "--fr": "-8deg", "--fd": "5.8s", animationDelay: "1.1s" } as CSSProperties}
          />
          <Sparkle
            className="pointer-events-none absolute bottom-[28%] left-[7%] z-30 size-4 animate-float text-pink sm:size-5"
            style={{ "--r": "-12deg", "--fy": "-6px", "--fr": "12deg", "--fd": "5.1s", animationDelay: "0.4s" } as CSSProperties}
          />
          <Sprinkles
            className="pointer-events-none absolute left-[16%] top-[1%] z-20 w-24 animate-float sm:w-28"
            style={{ "--r": "0deg", "--fy": "-6px", "--fr": "2.5deg", "--fd": "6.2s", animationDelay: "0.6s" } as CSSProperties}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20">
        <HeroIcingDivider fill="var(--sumel-red)" className="h-14 sm:h-20" />
      </div>
    </section>
  );
}
