// Central config: company data, links, stores, brands and categories.
// Fields marked PENDENTE must be confirmed/filled by Sumel before launch.

export const company = {
  name: "Sumel",
  legalName: "Sumel Alimentos, Festa e Embalagens",
  cnpj: "07.109.191/0001-73",
  founded: 2000,
  email: "contato@sumel.com.br",
  tagline: "Viva a Alegria Sumel!",
  siteUrl: "https://sumel.com.br/", // canonical — ajuste quando a nova página for publicada
};

export const links = {
  offers: "https://sumel.com.br/", // PENDENTE: URL da página de ofertas
  club: "https://sumel.com.br/", // PENDENTE: URL do Clube Sumel
  privacy: "", // PENDENTE: URL da Política de Privacidade (oculto enquanto vazio)
};

export const socials = {
  instagram: "https://www.instagram.com/sumellojas/",
  facebook: "https://www.facebook.com/sumellojas/",
  whatsapp: "https://wa.me/555134744368",
};

export type Store = {
  id: string;
  name: string;
  address: string;
  city: string | null;
  hours: string[];
  phone: string | null;
  mapsUrl: string | null;
  whatsappUrl: string | null;
  photo: string | null; // PENDENTE: foto real da fachada
  pending?: boolean;
};

export const stores: Store[] = [
  {
    id: "sapucaia",
    name: "Sumel Sapucaia do Sul",
    address: "Av. João Pereira de Vargas, 609 — Camboim",
    city: "Sapucaia do Sul — RS",
    hours: ["Seg a sex: 8h30–12h e 13h30–18h30", "Sábado: 9h–17h"],
    phone: "(51) 3474-4368",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sumel+Av.+Jo%C3%A3o+Pereira+de+Vargas+609+Sapucaia+do+Sul",
    whatsappUrl: "https://api.whatsapp.com/send?phone=5551991817746", // PENDENTE: confirmar número da unidade
    photo: null,
  },
  {
    id: "esteio",
    name: "Sumel Esteio",
    address: "Av. Padre Claret, 382 — Centro",
    city: "Esteio — RS",
    hours: ["Seg a sex: 9h–12h e 13h30–18h30", "Sábado: 9h–17h"],
    phone: "(51) 3473-4857",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sumel+Av.+Padre+Claret+382+Esteio",
    whatsappUrl: "https://api.whatsapp.com/send?phone=5551992738359", // PENDENTE: confirmar número da unidade
    photo: null,
  },
  {
    id: "nova-unidade",
    name: "Nova unidade",
    address: "Pendente de confirmação",
    city: null,
    hours: ["Pendente de confirmação"],
    phone: null,
    mapsUrl: null,
    whatsappUrl: null,
    photo: null,
    pending: true,
  },
];

// Text placeholders until official logo files are supplied.
export const brands = ["Harald", "Nestlé", "Fini", "Docile", "Dori", "Mix", "Riclan", "Peccin", "Genuine"];

export const nav = [
  { label: "Nosso Universo", href: "#universo" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Nossas Lojas", href: "#lojas" },
];
