/**
 * Dados oficiais da Ágave Lab — fonte única para NAP (nome, endereço,
 * telefone), schema e textos. Mantenha igual ao Google Business Profile.
 */
export const site = {
  url: "https://www.agavelab.com.br",
  name: "Ágave Lab",
  legalName: "Ágave Lab",
  alternateName: "Agave Lab",
  cnpj: "51.801.455/0001-47",
  email: "contato@agavelab.com.br",
  phone: "+55 77 98131-5730",
  phoneE164: "+5577981315730",
  whatsappNumber: "5577981315730",
  city: "Vitória da Conquista",
  state: "BA",
  stateName: "Bahia",
  country: "BR",
  /** Centro de Vitória da Conquista (atendimento por área, sem endereço público). */
  geo: { latitude: -14.8619, longitude: -40.8442 },
  priceFrom: 899,
  googleMapsUrl: "https://maps.app.goo.gl/wuXUhoVPn8SDtBrN6",
  logo: "/logo-agave.png",
  ogImage: "/og-image.jpg",
  sameAs: [
    "https://www.instagram.com/agavelab.dev/",
    "https://www.linkedin.com/company/agavelab",
    "https://github.com/igorsposito/",
  ],
} as const;

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
