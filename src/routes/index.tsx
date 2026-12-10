import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Universe } from "@/components/sections/Universe";
import { Confeitaria } from "@/components/sections/Confeitaria";
import { CandyExperience } from "@/components/sections/CandyExperience";
import { Brands } from "@/components/sections/Brands";
import { About } from "@/components/sections/About";
import { Offers } from "@/components/sections/Offers";
import { Stores } from "@/components/sections/Stores";
import { Footer } from "@/components/sections/Footer";
import { company, stores, socials } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  url: company.siteUrl,
  email: company.email,
  foundingDate: String(company.founded),
  sameAs: [socials.instagram, socials.facebook],
  department: stores
    .filter((s) => !s.pending)
    .map((s) => ({
      "@type": "Store",
      name: s.name,
      ...(s.phone ? { telephone: s.phone } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: s.address,
        ...(s.city ? { addressLocality: s.city } : {}),
        addressCountry: "BR",
      },
    })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumel — A vida tem mais sabor aqui!" },
      { name: "description", content: "Confeitaria, chocolates, guloseimas, embalagens e festas em Esteio e Sapucaia do Sul. Viva a Alegria Sumel!" },
      { property: "og:title", content: "Sumel — A vida tem mais sabor aqui!" },
      { property: "og:description", content: "Um universo de possibilidades para quem ama doces, cria e faz acontecer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: company.siteUrl }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lemon focus:px-4 focus:py-2">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Universe />
        <Confeitaria />
        <CandyExperience />
        <Brands />
        <About />
        <Offers />
        <Stores />
      </main>
      <Footer />
    </>
  );
}
