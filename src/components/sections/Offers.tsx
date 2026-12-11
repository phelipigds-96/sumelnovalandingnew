import type { CSSProperties } from "react";
import { Sparkles, Tag } from "lucide-react";
import offersBag from "@/assets/offers-bag.png";
import { links } from "@/config/site";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/Reveal";
import { Sparkle } from "@/components/decorations/Dividers";

export function Offers() {
  return (
    <section aria-labelledby="offers-title" className="px-3 sm:px-6">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.4rem] bg-lemon px-6 py-12 sm:rounded-[3rem] sm:px-12 sm:py-16 lg:px-16 lg:py-14">
        {/* subtle background retail geometry */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_50%,oklch(1_0_0/0.55),transparent_56%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full border-[16px] border-red/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 right-[14%] -z-10 size-48 rounded-full bg-red/15"
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <Reveal className="relative z-10 max-w-xl">
            <p className="text-xs font-bold tracking-[0.22em] text-red sm:text-sm sm:tracking-[0.25em]">
              OFERTAS &amp; CLUBE SUMEL
            </p>
            <h2
              id="offers-title"
              className="mt-3 text-[clamp(2.45rem,9vw,3.4rem)] font-bold leading-[0.98] text-blue sm:text-[clamp(3rem,5.4vw,5rem)]"
            >
              Economia é uma <span className="text-red">delícia!</span>
            </h2>
            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-blue-deep sm:mt-6 sm:text-lg">
              Ofertas especiais da semana e vantagens exclusivas do Clube Sumel para suas receitas, sua festa e seu negócio.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5 sm:mt-9 sm:gap-4">
              <PillButton href={links.offers} external variant="red">
                Confira nossas ofertas
              </PillButton>
              <PillButton href={links.club} external variant="outline-blue">
                Conheça o Clube Sumel
              </PillButton>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="relative mx-auto w-full max-w-[290px] sm:max-w-[350px] lg:max-w-[400px]"
          >
            {/* soft stage backdrop behind the Sumel bag */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[10%] -z-10 rounded-[48%_52%_44%_56%/54%_46%_54%_46%] bg-white/65"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[5%] -z-10 rounded-full border-[3px] border-dashed border-blue/20 animate-spin-slow"
            />

            {/* grounding shadow */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[3%] left-1/2 z-0 h-6 w-[60%] -translate-x-1/2 rounded-full bg-blue-deep/20 blur-md"
            />

            <img
              src={offersBag}
              alt="Sacola azul da Sumel recheada com chocolates, pirulitos, cupcake, saco de confeitar e guloseimas"
              loading="lazy"
              width={589}
              height={787}
              className="relative z-10 mx-auto w-[84%] object-contain drop-shadow-[0_24px_28px_oklch(0.27_0.13_266/0.28)]"
            />

            {/* 3D floating promotional tags */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-1 top-[16%] z-20 flex items-center gap-1.5 rounded-2xl bg-red px-3.5 py-2 font-display text-sm font-bold tracking-wide text-white shadow-[0_6px_0_0_oklch(0.42_0.18_20)] ring-2 ring-white/85 animate-float sm:-left-5 sm:px-4 sm:text-base"
              style={{ "--r": "-6deg", "--fy": "-7px", "--fr": "3deg", "--fd": "5.4s" } as CSSProperties}
            >
              <Tag className="size-4 shrink-0" />
              OFERTAS
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute -right-1 bottom-[20%] z-20 flex items-center gap-1.5 rounded-2xl bg-blue px-3.5 py-2 font-display text-sm font-bold tracking-wide text-lemon shadow-[0_6px_0_0_var(--sumel-blue-deep)] ring-2 ring-white/85 animate-float sm:-right-4 sm:px-4 sm:text-base"
              style={{ "--r": "6deg", "--fy": "-8px", "--fr": "-3deg", "--fd": "6.4s", animationDelay: "0.8s" } as CSSProperties}
            >
              <Sparkles className="size-4 shrink-0" />
              CLUBE SUMEL
            </div>

            <Sparkle
              className="pointer-events-none absolute right-[8%] top-[6%] z-20 size-6 animate-float text-red sm:size-7"
              style={{ "--r": "0deg", "--fy": "-6px", "--fr": "10deg", "--fd": "4.8s" } as CSSProperties}
            />
            <Sparkle
              className="pointer-events-none absolute bottom-[10%] left-[4%] z-20 size-5 animate-float text-blue sm:size-6"
              style={{ "--r": "10deg", "--fy": "-6px", "--fr": "-8deg", "--fd": "5.6s", animationDelay: "0.5s" } as CSSProperties}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
