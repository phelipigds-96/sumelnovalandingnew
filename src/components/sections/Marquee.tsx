const words = ["CRIE", "CONFEITE", "CELEBRE", "DIVIRTA-SE", "VIVA A ALEGRIA SUMEL"];

export function Marquee() {
  const row = words.flatMap((w) => [w, "✦"]);
  return (
    <section aria-label="Crie, confeite, celebre, divirta-se, viva a alegria Sumel" className="relative -mt-px overflow-hidden bg-red py-5 text-white">
      <div aria-hidden className="flex w-max animate-marquee gap-8 font-display text-[clamp(1.8rem,4vw,3.2rem)] font-bold whitespace-nowrap">
        {[...row, ...row, ...row, ...row].map((w, i) => (
          <span key={i} className={w === "✦" ? "text-lemon" : ""}>{w}</span>
        ))}
      </div>
    </section>
  );
}
