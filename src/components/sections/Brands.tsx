import { brands } from "@/config/site";

export function Brands() {
  const list = [...brands, ...brands];
  return (
    <section aria-labelledby="brands-title" className="bg-white py-20">
      <h2 id="brands-title" className="mx-auto max-w-3xl px-5 text-center text-[clamp(2.2rem,5vw,4rem)] font-bold text-blue">
        As marcas que você <span className="text-red">ama</span> estão aqui!
      </h2>
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-5 [animation-duration:45s] hover:[animation-play-state:paused]">
          {list.map((b, i) => (
            <li key={i} aria-hidden={i >= brands.length} className="grid h-24 min-w-44 place-items-center rounded-[1.6rem] border-2 border-blue/15 bg-cream px-8 font-display text-2xl font-semibold text-blue-deep/70">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
