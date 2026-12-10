import { company } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="relative bg-white pb-24 pt-8">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <h2 id="about-title" className="text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold text-blue">
            Muito mais que doces.
            <span className="mt-2 block text-red">Uma história cheia de sabor.</span>
          </h2>
        </Reveal>
        <Reveal delay={120} className="self-end">
          <div className="relative rounded-[2.5rem_2.5rem_2.5rem_0.5rem] bg-bubble p-8 sm:p-10">
            <p className="text-lg leading-relaxed text-blue-deep">
              Desde {company.founded}, a Sumel faz parte de momentos especiais, grandes receitas e histórias de quem transforma criatividade em oportunidades. Trabalhamos para oferecer variedade, qualidade e economia em confeitaria, guloseimas, embalagens e muito mais.
            </p>
            <p className="mt-6 -rotate-2 font-display text-3xl font-bold text-red">{company.tagline}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
