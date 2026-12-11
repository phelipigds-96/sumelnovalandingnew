import type { CSSProperties } from "react";
import confeitariaPro from "@/assets/confeitaria-pro.jpg";
import brig from "@/assets/brigadeiro.png";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/Reveal";
import { CreamDivider, Sparkle } from "@/components/decorations/Dividers";

export function Confeitaria() {
  return (
    <section
      aria-labelledby="conf-title"
      className="relative isolate overflow-hidden bg-blue-deep pb-28 pt-16 text-white sm:pb-32 sm:pt-24"
    >
      {/* studio depth backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_26%_48%,oklch(0.44_0.19_265/0.35),transparent_56%)]"
      />
      <div aria-hidden className="pointer-events-none absolute left-[8%] top-1/4 -z-10 size-72 rounded-full bg-pink/15 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal className="relative order-2 mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:order-1 lg:max-w-[440px]">
          {/* offset architectural accent frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-[7rem] rounded-b-[2.25rem] border-2 border-pink/40 sm:translate-x-3.5 sm:translate-y-3.5 sm:rounded-t-[9rem] sm:rounded-b-[2.5rem]"
          />

          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[7rem] rounded-b-[2.25rem] ring-4 ring-pink/90 shadow-[0_32px_64px_-24px_oklch(0.12_0.08_266/0.85)] sm:rounded-t-[9rem] sm:rounded-b-[2.5rem]">
            <img
              src={confeitariaPro}
              alt="Mãos de confeiteiro finalizando bolo em bailarina profissional com saco de confeitar, ganache e utensílios"
              loading="lazy"
              width={864}
              height={1152}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-blue-deep/40 via-transparent to-transparent"
            />
          </div>

          <img
            src={brig}
            alt=""
            aria-hidden
            loading="lazy"
            width={770}
            height={533}
            className="pointer-events-none absolute -bottom-7 -right-3 z-10 w-36 animate-float drop-shadow-[0_18px_24px_oklch(0.12_0.08_266/0.65)] sm:-bottom-9 sm:-right-6 sm:w-52"
            style={{ "--r": "2deg", "--fy": "-9px", "--fr": "-2.5deg", "--fd": "6.4s" } as CSSProperties}
          />

          <div className="absolute left-2 top-6 z-10 -rotate-6 rounded-full bg-lemon px-4 py-2 font-display text-sm font-bold text-blue-deep shadow-lg ring-2 ring-white/40 sm:-left-5 sm:top-8 sm:px-5 sm:py-2.5 sm:text-base">
            desde 2000
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="text-xs font-bold tracking-[0.22em] text-pink sm:text-sm sm:tracking-[0.25em]">
            PARA QUEM FAZ ACONTECER
          </p>
          <h2
            id="conf-title"
            className="mt-4 text-[clamp(2.35rem,9vw,3.2rem)] font-bold leading-[0.98] sm:text-[clamp(3rem,5.4vw,5.2rem)]"
          >
            Seu talento.
            <br />
            <span className="inline-block text-pink sm:ml-[0.45em]">Nossa</span>{" "}
            <span className="text-lemon">especialidade.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:mt-7 sm:text-lg">
            Da primeira receita ao seu próprio negócio, a Sumel está presente em cada etapa da sua jornada. Encontre ingredientes, chocolates, coberturas, acessórios e tudo o que você precisa para transformar criatividade em grandes resultados.
          </p>
          <div className="mt-8 sm:mt-10">
            <PillButton href="#lojas" variant="red">
              Encontre uma Sumel
            </PillButton>
          </div>
        </Reveal>
      </div>

      <Sparkle
        className="pointer-events-none absolute right-[7%] top-12 size-8 animate-float text-pink/85 sm:size-11"
        style={{ "--r": "0deg", "--fy": "-7px", "--fr": "8deg", "--fd": "5.2s" } as CSSProperties}
      />
      <div className="absolute inset-x-0 bottom-0">
        <CreamDivider fill="var(--candy-pink)" className="h-14 sm:h-24" />
      </div>
    </section>
  );
}
