import type { Locale } from "./config";

/** Textos da página 404 em todos os idiomas (usados também fora do layout de idioma). */
export const notFoundText: Record<
  Locale,
  {
    metaTitle: string;
    title: string;
    message: string;
    home: string;
    whatsapp: string;
    whatsappMessage: string;
    linksTitle: string;
    links: { label: string; hash: string }[];
  }
> = {
  pt: {
    metaTitle: "Página não encontrada | Ágave Lab",
    title: "Essa página saiu do código.",
    message:
      "O endereço que você procurou não existe ou mudou de lugar. Mas o seu próximo projeto pode começar agora mesmo.",
    home: "Voltar ao início",
    whatsapp: "Falar no WhatsApp",
    whatsappMessage:
      "Olá! Cheguei a uma página que não existe no site da Ágave Lab e gostaria de ajuda.",
    linksTitle: "Talvez você esteja procurando",
    links: [
      { label: "Serviços", hash: "#servicos" },
      { label: "Sobre", hash: "#sobre" },
      { label: "Processo", hash: "#processo" },
      { label: "Contato", hash: "#contato" },
    ],
  },
  en: {
    metaTitle: "Page not found | Ágave Lab",
    title: "This page slipped out of the code.",
    message:
      "The address you were looking for doesn't exist or has moved. But your next project can start right now.",
    home: "Back to home",
    whatsapp: "Chat on WhatsApp",
    whatsappMessage:
      "Hi! I landed on a page that doesn't exist on the Ágave Lab website and would like some help.",
    linksTitle: "You might be looking for",
    links: [
      { label: "Services", hash: "#servicos" },
      { label: "About", hash: "#sobre" },
      { label: "Process", hash: "#processo" },
      { label: "Contact", hash: "#contato" },
    ],
  },
  es: {
    metaTitle: "Página no encontrada | Ágave Lab",
    title: "Esta página se salió del código.",
    message:
      "La dirección que buscabas no existe o cambió de lugar. Pero tu próximo proyecto puede empezar ahora mismo.",
    home: "Volver al inicio",
    whatsapp: "Hablar por WhatsApp",
    whatsappMessage:
      "¡Hola! Llegué a una página que no existe en el sitio de Ágave Lab y me gustaría recibir ayuda.",
    linksTitle: "Quizás estás buscando",
    links: [
      { label: "Servicios", hash: "#servicos" },
      { label: "Nosotros", hash: "#sobre" },
      { label: "Proceso", hash: "#processo" },
      { label: "Contacto", hash: "#contato" },
    ],
  },
  fr: {
    metaTitle: "Page introuvable | Ágave Lab",
    title: "Cette page s'est échappée du code.",
    message:
      "L'adresse que vous cherchez n'existe pas ou a changé. Mais votre prochain projet peut commencer dès maintenant.",
    home: "Retour à l'accueil",
    whatsapp: "Écrire sur WhatsApp",
    whatsappMessage:
      "Bonjour ! Je suis arrivé sur une page qui n'existe pas sur le site d'Ágave Lab et j'aimerais de l'aide.",
    linksTitle: "Vous cherchez peut-être",
    links: [
      { label: "Services", hash: "#servicos" },
      { label: "À propos", hash: "#sobre" },
      { label: "Processus", hash: "#processo" },
      { label: "Contact", hash: "#contato" },
    ],
  },
  de: {
    metaTitle: "Seite nicht gefunden | Ágave Lab",
    title: "Diese Seite ist aus dem Code gefallen.",
    message:
      "Die gesuchte Adresse existiert nicht oder wurde verschoben. Aber Ihr nächstes Projekt kann sofort beginnen.",
    home: "Zur Startseite",
    whatsapp: "Per WhatsApp schreiben",
    whatsappMessage:
      "Hallo! Ich bin auf einer Seite gelandet, die es auf der Website von Ágave Lab nicht gibt, und brauche Hilfe.",
    linksTitle: "Vielleicht suchen Sie",
    links: [
      { label: "Leistungen", hash: "#servicos" },
      { label: "Über uns", hash: "#sobre" },
      { label: "Ablauf", hash: "#processo" },
      { label: "Kontakt", hash: "#contato" },
    ],
  },
};

/** Páginas em pt-BR sugeridas na 404 em português. */
export const ptNotFoundLinks = [
  { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
  { label: "Landing pages", href: "/criacao-de-landing-pages" },
  { label: "Sistemas web", href: "/desenvolvimento-de-sistemas-web" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
];
