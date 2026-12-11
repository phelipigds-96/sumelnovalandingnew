import type { CSSProperties } from "react";
import candyworld from "@/assets/candyworld.webp";
import candy from "@/assets/candy.png";
import candyAccent from "@/assets/candy-pop-accent.png";
import { Reveal } from "@/components/Reveal";
import { Sparkle, Sprinkles, WaveDivider } from "@/components/decorations/Dividers";

export function CandyExperience() {
  return (
    <section aria-labelledby="candy-title" className="relative isolate overflow-hidden bg-pink pb-24 pt-14 sm:pb-32 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative">
          <Reveal className="relative z-20 text-center">
            <h2
              id="candy-title"
              className="mx-auto max-w-5xl text-[clamp(2.4rem,9.2vw,3.3rem)] font-bold leading-[0.98] text-red sm:text-[clamp(3.2rem,6.8vw,5.8rem)]"
            >
              A felicidade tem{" "}
              <span className="mt-1 inline-block -rotate-1 rounded-[1.2rem] bg-blue px-4 py-1 text-lemon shadow-[0_12px_26px_-10px_oklch(0.25_0.14_266/0.55)] sm:mt-0 sm:rounded-[1.6rem] sm:px-6 sm:py-1.5">
                muitos sabores!
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-blue-deep sm:mt-6 sm:text-lg">
              Doces, chocolates, balas, marshmallows e aquelas pequenas delícias que deixam qualquer momento mais especial.
            </p>
          </Reveal>

          <Sprinkles
            className="pointer-events-none absolute -left-8 -top-4 hidden w-40 animate-float opacity-85 sm:block lg:-left-4 lg:w-48"
            style={{ "--r": "-8deg", "--fy": "-7px", "--fr": "3deg", "--fd": "6.2s" } as CSSProperties}
          />
          <Sprinkles
            className="pointer-events-none absolute -right-8 top-10 hidden w-40 animate-float opacity-85 sm:block lg:-right-4 lg:w-48"
            style={{ "--r": "38deg", "--fy": "-8px", "--fr": "-3deg", "--fd": "7s", animationDelay: "1.2s" } as CSSProperties}
          />
        </div>

        <Reveal delay={140} className="relative mx-auto mt-8 max-w-5xl pb-8 pt-4 sm:mt-10 sm:pb-10 sm:pt-6">
          {/* atmospheric candy-pop studio halos */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[12%] inset-y-[6%] -z-10 rounded-full bg-white/50 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-[16%] top-[16%] -z-10 size-44 rounded-full bg-lemon/35 blur-3xl sm:size-64"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[18%] inset-y-[4%] -z-10 hidden rounded-full border-[3px] border-dashed border-white/55 animate-spin-slow sm:block"
          />

          {/* borderless radial-feathered central candy cloud */}
          <div className="relative mx-auto w-[94%] max-w-4xl sm:w-[82%]">
            <img
              src={candyworld}
              alt="Explosão de balas, pirulitos, chocolates, marshmallows e jujubas coloridas"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[16/10] w-full object-cover [mask-image:radial-gradient(ellipse_49%_49%_at_50%_50%,black_38%,transparent_98%)]"
            />
          </div>

          {/* foreground 3D floating candy clusters */}
          <img
            src={candy}
            alt=""
            aria-hidden
            loading="lazy"
            width={920}
            height={668}
            className="pointer-events-none absolute -bottom-2 left-0 z-20 w-40 animate-float drop-shadow-[0_22px_28px_oklch(0.35_0.16_350/0.45)] sm:-bottom-4 sm:left-[1%] sm:w-64 lg:left-[2%] lg:w-72"
            style={{ "--r": "-8deg", "--fy": "-10px", "--fr": "3deg", "--fd": "5.8s" } as CSSProperties}
          />
          <img
            src={candyAccent}
            alt=""
            aria-hidden
            loading="lazy"
            width={721}
            height={804}
            className="pointer-events-none absolute -top-4 right-0 z-20 w-32 animate-float drop-shadow-[0_22px_28px_oklch(0.35_0.16_350/0.45)] sm:-top-10 sm:right-[1%] sm:w-52 lg:right-[2%] lg:w-60"
            style={{ "--r": "8deg", "--fy": "-9px", "--fr": "-3deg", "--fd": "6.8s", animationDelay: "0.7s" } as CSSProperties}
          />

          <Sparkle
            className="pointer-events-none absolute left-[8%] top-[10%] z-30 size-6 animate-float text-white sm:size-8"
            style={{ "--r": "0deg", "--fy": "-7px", "--fr": "10deg", "--fd": "4.9s" } as CSSProperties}
          />
          <Sparkle
            className="pointer-events-none absolute bottom-[10%] right-[12%] z-30 size-5 animate-float text-lemon sm:size-7"
            style={{ "--r": "12deg", "--fy": "-6px", "--fr": "-8deg", "--fd": "5.5s", animationDelay: "0.9s" } as CSSProperties}
          />
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <WaveDivider fill="var(--white, #fff)" className="h-12 sm:h-20" />
      </div>
    </section>
  );
}
