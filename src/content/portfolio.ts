/** Projetos reais publicados. Acrescente novos itens aqui. */
export type Project = {
  slug: string;
  name: string;
  client: string;
  segment: string;
  url: string;
  /** Captura da página inicial (1200x750) em /public/img/portfolio. */
  image: string;
  summary: string;
  description: string[];
  highlights: string[];
  stack: string[];
  related: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "dra-natalia-coutinho",
    name: "Dra. Natália Coutinho",
    client: "Dra. Natália Coutinho",
    segment: "Farmacêutica esteta e tricologista",
    url: "https://www.dranataliacoutinho.com.br/",
    image: "/img/portfolio/dra-natalia-coutinho.webp",
    summary:
      "Site profissional para farmacêutica esteta e tricologista, com foco em autoridade e agendamento pelo WhatsApp.",
    description: [
      "A Dra. Natália Coutinho atua com estética e tricologia (saúde dos cabelos e do couro cabeludo). O desafio era apresentar uma especialidade ainda pouco conhecida por muitos pacientes de forma clara e acolhedora, transmitindo a credibilidade de uma profissional da saúde.",
      "O site organiza os tratamentos, apresenta a profissional e leva o visitante ao agendamento pelo WhatsApp, com carregamento rápido no celular.",
    ],
    highlights: [
      "Apresentação da especialidade e dos tratamentos",
      "Agendamento pelo WhatsApp com mensagem pronta",
      "Layout responsivo, pensado primeiro para o celular",
      "Base de SEO técnico para buscas locais",
    ],
    stack: ["Next.js", "React", "TypeScript"],
    related: { label: "Sites para clínicas", href: "/sites-para/clinicas" },
  },
  {
    slug: "elizabeth-alicia",
    name: "Elizabeth Alícia",
    client: "Elizabeth Alícia",
    segment: "Tricologia clínica",
    url: "https://www.elizabethalicia.com.br/",
    image: "/img/portfolio/elizabeth-alicia.webp",
    summary:
      "Site para especialista em tricologia clínica, com apresentação dos atendimentos e contato direto.",
    description: [
      "Elizabeth Alícia é especialista em tricologia clínica. O projeto precisava comunicar a seriedade do trabalho clínico e, ao mesmo tempo, aproximar a paciente que chega com dúvidas sobre queda de cabelo e saúde capilar.",
      "O site apresenta a profissional, explica os atendimentos e concentra o contato em um caminho simples até o WhatsApp.",
    ],
    highlights: [
      "Identidade visual elegante e acolhedora",
      "Conteúdo explicativo sobre os atendimentos",
      "Contato direto pelo WhatsApp",
      "Desempenho otimizado no celular",
    ],
    stack: ["Next.js", "React", "TypeScript"],
    related: { label: "Sites para clínicas", href: "/sites-para/clinicas" },
  },
  {
    slug: "entre-a-bula-e-a-lei",
    name: "Entre a Bula e a Lei",
    client: "Taís Rodrigues",
    segment: "Direito Médico e advocacia preventiva",
    url: "https://www.entreabulaealei.com.br/",
    image: "/img/portfolio/entre-a-bula-e-a-lei.webp",
    summary:
      "Site da advogada Taís Rodrigues, voltado ao Direito Médico e à advocacia preventiva para profissionais da saúde.",
    description: [
      "O Entre a Bula e a Lei é o projeto da advogada Taís Rodrigues, que atua em Direito Médico e advocacia preventiva para profissionais e empresas da área da saúde.",
      "O site une a linguagem da saúde e do direito, apresenta as áreas de atuação com visual sóbrio e conteúdo informativo, dentro das regras de publicidade da advocacia.",
    ],
    highlights: [
      "Visual sóbrio e profissional para a área jurídica",
      "Apresentação das áreas de atuação",
      "Conteúdo informativo, alinhado à publicidade da OAB",
      "Contato direto e responsivo",
    ],
    stack: ["Next.js", "React", "TypeScript"],
    related: { label: "Sites para advogados", href: "/sites-para/advogados" },
  },
];
