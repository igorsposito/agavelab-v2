import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ágave Lab — Criação de Sites e Sistemas Web",
    short_name: "Ágave Lab",
    description:
      "Estúdio de desenvolvimento web em Vitória da Conquista-BA: sites, landing pages e sistemas em Next.js.",
    start_url: "/",
    display: "standalone",
    background_color: "#050b18",
    theme_color: "#050B14",
    lang: "pt-BR",
    icons: [{ src: "/favicon.png", sizes: "500x500", type: "image/png", purpose: "any" }],
  };
}
