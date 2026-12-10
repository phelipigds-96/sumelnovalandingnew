import { stores } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function Stores() {
  return (
    <section id="lojas" aria-labelledby="stores-title" className="bg-cream pb-36 pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 id="stores-title" className="max-w-4xl text-[clamp(2.6rem,6vw,5.2rem)] font-bold text-blue">
            Tem sempre uma Sumel <span className="text-red">esperando por você!</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {stores.map((s, i) => (
            <Reveal key={s.id} delay={i * 120} as="article" className={i % 2 ? "md:mt-16" : ""}>
              <div className="overflow-hidden rounded-[2.5rem] bg-white shadow-[0_20px_50px_-30px_oklch(0.27_0.13_266/0.5)]">
                <div className={`relative grid aspect-[16/9] place-items-center ${i % 2 ? "bg-pink" : "bg-bubble"}`}>
                  {s.photo ? (
                    <img src={s.photo} alt={`Fachada da ${s.name}`} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <p className="rounded-full border-2 border-dashed border-blue/40 px-5 py-2 text-sm font-semibold text-blue-deep/70">Foto da fachada — a ser enviada</p>
                  )}
                  <span className="absolute -bottom-6 left-8 rounded-full bg-red px-5 py-2 font-display text-lg font-bold text-white">{s.city}</span>
                </div>
                <div className="p-8 pt-10">
                  <h3 className="text-3xl font-bold text-blue sm:text-4xl">{s.name}</h3>
                  <p className="mt-3 text-base font-medium text-blue-deep">{s.address}</p>
                  <ul className="mt-4 space-y-1 text-sm text-blue-deep/80">
                    {s.hours.map((h) => <li key={h}>{h}</li>)}
                    <li>Telefone: <a className="font-semibold underline-offset-2 hover:underline" href={`tel:+55${s.phone.replace(/\D/g, "")}`}>{s.phone}</a></li>
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-blue px-6 font-semibold text-white transition-transform hover:-translate-y-0.5">Como chegar</a>
                    <a href={s.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border-2 border-blue px-6 font-semibold text-blue transition-colors hover:bg-blue hover:text-white">WhatsApp</a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
