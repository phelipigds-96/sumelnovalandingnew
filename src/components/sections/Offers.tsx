import { links } from "@/config/site";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/Reveal";
import { Sparkle } from "@/components/decorations/Dividers";

export function Offers() {
  return (
    <section aria-labelledby="offers-title" className="px-3 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-lemon px-6 py-16 sm:px-14 sm:py-20">
        <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full border-[18px] border-red/90" />
        <div aria-hidden className="absolute -bottom-20 right-1/4 size-40 rounded-full bg-red" />
        <Sparkle className="absolute right-12 bottom-12 size-10 text-blue" />
        <Reveal className="relative max-w-2xl">
          <h2 id="offers-title" className="text-[clamp(3rem,8vw,6.5rem)] font-bold text-blue">
            Economia é uma <span className="text-red">delícia!</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg font-medium text-blue-deep">
            Descubra nossas ofertas e aproveite oportunidades especiais para suas receitas, seu negócio e seu dia a dia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PillButton href={links.offers} external variant="red">Confira nossas ofertas</PillButton>
            <PillButton href={links.club} external variant="outline-blue">Conheça o Clube Sumel</PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
