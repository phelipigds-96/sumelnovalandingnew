import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { stores } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function Stores() {
  return (
    <section id="lojas" aria-labelledby="stores-title" className="bg-cream pb-24 pt-14 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-red">PERTINHO DE VOCÊ</p>
            <h2 id="stores-title" className="mt-2 text-[clamp(2rem,4.2vw,3.4rem)] font-bold text-blue">
              Encontre sua <span className="text-red">Sumel.</span>
            </h2>
          </div>
          <p className="text-base font-medium text-blue-deep/80 md:text-right">
            Três lojas. Infinitas possibilidades.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 border-t border-blue/15 pt-7 md:grid-cols-3 md:gap-0">
          {stores.map((s, i) => (
            <Reveal
              key={s.id}
              delay={i * 80}
              as="article"
              className="flex flex-col justify-between border-b border-blue/12 pb-6 last:border-b-0 last:pb-0 md:border-b-0 md:border-l md:border-blue/12 md:px-7 md:pb-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <h3 className="text-xl font-bold text-blue sm:text-2xl">{s.name}</h3>
                <dl className="mt-3 space-y-2 text-sm text-blue-deep/85">
                  <div className="flex items-start gap-2">
                    <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-red" />
                    <div>
                      <dt className="sr-only">Endereço</dt>
                      <dd className="font-medium text-blue-deep">{s.address}</dd>
                      {s.city && <dd className="text-xs text-blue-deep/70">{s.city}</dd>}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-blue/75" />
                    <div>
                      <dt className="sr-only">Horário de funcionamento</dt>
                      {s.hours.map((h) => (
                        <dd key={h}>{h}</dd>
                      ))}
                    </div>
                  </div>
                  {s.phone && (
                    <div className="flex items-center gap-2">
                      <Phone aria-hidden className="size-4 shrink-0 text-blue/75" />
                      <dt className="sr-only">Telefone</dt>
                      <dd>
                        <a
                          href={`tel:+55${s.phone.replace(/\D/g, "")}`}
                          className="font-semibold text-blue-deep underline-offset-2 hover:text-blue hover:underline"
                        >
                          {s.phone}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {(s.mapsUrl || s.whatsappUrl) ? (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  {s.mapsUrl && (
                    <a
                      href={s.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-blue underline-offset-4 transition-colors hover:text-red hover:underline"
                    >
                      Como chegar
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  )}
                  {s.whatsappUrl && (
                    <a
                      href={s.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-red underline-offset-4 transition-colors hover:text-blue hover:underline"
                    >
                      <MessageCircle aria-hidden className="size-4" />
                      WhatsApp
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-4 pt-1 text-xs font-medium text-blue-deep/55">
                  Canais de atendimento em breve
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
