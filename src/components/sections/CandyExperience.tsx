import candyworld from "@/assets/candyworld.webp.asset.json";
import candy from "@/assets/candy.webp.asset.json";
import { Reveal } from "@/components/Reveal";
import { Sprinkles, WaveDivider } from "@/components/decorations/Dividers";

export function CandyExperience() {
  return (
    <section aria-labelledby="candy-title" className="relative overflow-hidden bg-pink pb-32 pt-16 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative">
          <Reveal className="relative z-10 text-center">
            <h2 id="candy-title" className="mx-auto max-w-5xl text-[clamp(3rem,9vw,8rem)] font-bold text-red">
              A felicidade tem <span className="inline-block rotate-2 rounded-[1.5rem] bg-blue px-4 text-lemon">muitos sabores!</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg font-medium text-blue-deep">
              Doces, chocolates, balas, marshmallows e aquelas pequenas delícias que deixam qualquer momento mais especial.
            </p>
          </Reveal>
          <Sprinkles className="absolute -left-4 top-0 w-36 animate-float sm:w-52" />
          <Sprinkles className="absolute -right-4 bottom-0 w-36 rotate-45 animate-float [animation-delay:1.5s] sm:w-52" />
        </div>
        <Reveal delay={150} className="relative mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-[48%_52%_40%_60%/30%_35%_65%_70%] border-[10px] border-white shadow-[0_30px_60px_-30px_oklch(0.4_0.2_20/0.6)]">
            <img src={candyworld.url} alt="Explosão de balas, pirulitos, marshmallows e jujubas coloridas" loading="lazy" width={1200} height={800} className="aspect-[16/10] w-full object-cover" />
          </div>
          <img src={candy.url} alt="" aria-hidden loading="lazy" width={900} height={600} className="absolute -bottom-12 -left-6 w-40 animate-float drop-shadow-2xl sm:-left-16 sm:w-72" style={{ "--r": "-10deg" } as React.CSSProperties} />
        </Reveal>
      </div>
      <div className="absolute inset-x-0 bottom-0"><WaveDivider fill="var(--white, #fff)" className="h-12 sm:h-20" /></div>
    </section>
  );
}
