import type { Faq, Keywords, Section } from "@/content/types";

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** ISO 8601 */
  published: string;
  modified?: string;
  readingMinutes: number;
  intro: string;
  sections: Section[];
  faq: Faq[];
  related: { label: string; href: string }[];
  whatsappMessage: string;
  keywords: Keywords;
};

export const posts: Post[] = [
  {
    slug: "quanto-custa-um-site",
    title: "Quanto custa um site profissional em 2026?",
    metaTitle: "Quanto Custa um Site Profissional em 2026? | Ágave Lab",
    description:
      "Entenda o que define o preço de um site, quanto custa um site institucional, uma landing page ou uma loja virtual e o que observar antes de contratar.",
    published: "2026-12-10",
    readingMinutes: 6,
    intro:
      "\"Quanto custa um site?\" é a pergunta que mais recebemos, e a resposta honesta é: depende. Neste guia, mostramos o que realmente influencia o preço, quais custos existem além do desenvolvimento e como comparar orçamentos sem cair em armadilhas.",
    whatsappMessage:
      "Olá! Li o artigo sobre quanto custa um site e quero um orçamento para o meu projeto.",
    keywords: {
      primary: "quanto custa um site",
      secondary: ["preço de site", "valor de site institucional", "quanto custa uma landing page"],
    },
    sections: [
      {
        title: "O que define o preço de um site",
        blocks: [
          {
            type: "p",
            text: "Um site não é um produto de prateleira. O valor muda conforme o trabalho envolvido, e os principais fatores são:",
          },
          {
            type: "list",
            items: [
              "**Quantidade de páginas:** uma landing page de uma só página custa menos que um site com dez páginas de serviço.",
              "**Design:** template adaptado ou layout exclusivo criado para a sua marca.",
              "**Conteúdo:** se você já tem textos e fotos ou se eles precisam ser produzidos.",
              "**Funcionalidades:** agendamento, área do cliente, loja virtual, vários idiomas, integrações.",
              "**Tecnologia e desempenho:** sites rápidos e bem otimizados exigem mais cuidado técnico.",
              "**SEO:** estrutura para aparecer no Google desde o início.",
            ],
          },
        ],
      },
      {
        title: "Faixas de investimento por tipo de projeto",
        blocks: [
          {
            type: "p",
            text: "Na Ágave Lab, os projetos começam **a partir de R$ 899**. Esse é o ponto de partida para projetos enxutos, e o valor final é definido depois de entendermos o escopo, podendo ser menor ou maior conforme o que for necessário.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Landing page",
                text: "Uma página focada em uma oferta. Costuma ser o investimento inicial mais acessível. [Saiba mais](/criacao-de-landing-pages).",
              },
              {
                title: "Site institucional",
                text: "Várias páginas apresentando a empresa e os serviços. O valor cresce com o número de páginas. [Saiba mais](/criacao-de-sites-institucionais).",
              },
              {
                title: "Loja virtual",
                text: "Catálogo, carrinho e pagamentos. Depende do número de produtos e integrações. [Saiba mais](/criacao-de-loja-virtual).",
              },
              {
                title: "Sistema web",
                text: "Projeto sob medida, orçado a partir das funcionalidades. [Saiba mais](/desenvolvimento-de-sistemas-web).",
              },
            ],
          },
        ],
      },
      {
        title: "Custos além do desenvolvimento",
        blocks: [
          {
            type: "list",
            items: [
              "**Domínio:** o endereço .com.br é registrado no Registro.br, com renovação anual.",
              "**Hospedagem:** pode ter plano gratuito ou pago, conforme o tráfego e o tipo de site.",
              "**E-mail profissional:** opcional, cobrado pelo provedor escolhido.",
              "**Manutenção:** atualizações de conteúdo e melhorias depois da entrega, quando combinadas.",
            ],
          },
        ],
      },
      {
        title: "Como comparar orçamentos",
        blocks: [
          {
            type: "p",
            text: "Desconfie de propostas que não explicam o que está incluído. Pergunte se o design é exclusivo, se o site é seu (código e domínio no seu nome), se há SEO técnico, qual é a velocidade esperada no celular e como funciona o suporte depois da publicação. Um site barato que não aparece no Google e demora para abrir sai caro em clientes perdidos.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual é o valor mínimo de um site na Ágave Lab?",
        a: "Os projetos começam a partir de R$ 899. O valor final depende do escopo e é definido em proposta, depois de uma conversa sem compromisso.",
      },
      {
        q: "O domínio e a hospedagem estão incluídos?",
        a: "O domínio é registrado no seu nome e pago diretamente ao órgão registrador. A hospedagem é definida conforme o projeto e explicada na proposta.",
      },
    ],
    related: [
      { label: "Landing page ou site institucional?", href: "/blog/landing-page-ou-site-institucional" },
      { label: "Next.js ou WordPress?", href: "/blog/nextjs-vs-wordpress" },
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
    ],
  },
  {
    slug: "landing-page-ou-site-institucional",
    title: "Landing page ou site institucional: qual escolher?",
    metaTitle: "Landing Page ou Site Institucional? | Ágave Lab",
    description:
      "Veja a diferença entre landing page e site institucional, quando usar cada um e por que muitas empresas começam pela landing page e evoluem para o site.",
    published: "2026-12-10",
    readingMinutes: 5,
    intro:
      "Landing page e site institucional parecem parecidos, mas têm objetivos diferentes. Escolher o formato certo evita gastar dinheiro com o que você ainda não precisa e acelera os resultados.",
    whatsappMessage:
      "Olá! Li o artigo sobre landing page e site institucional e quero ajuda para escolher o melhor formato.",
    keywords: {
      primary: "landing page ou site institucional",
      secondary: ["diferença entre landing page e site", "o que é landing page"],
    },
    sections: [
      {
        title: "A diferença em uma frase",
        blocks: [
          {
            type: "p",
            text: "A **landing page** existe para uma ação (pedir orçamento, se cadastrar, comprar). O **site institucional** existe para apresentar a empresa inteira e ser encontrado no Google por vários serviços.",
          },
        ],
      },
      {
        title: "Quando escolher uma landing page",
        blocks: [
          {
            type: "list",
            items: [
              "Você vai anunciar no Instagram, Facebook ou Google e quer medir o retorno.",
              "Vai lançar um produto, curso, evento ou serviço específico.",
              "Precisa de algo no ar rápido e com investimento menor.",
              "Quer um link de bio do Instagram que converta.",
            ],
          },
          {
            type: "p",
            text: "Saiba como trabalhamos em [criação de landing pages](/criacao-de-landing-pages).",
          },
        ],
      },
      {
        title: "Quando escolher um site institucional",
        blocks: [
          {
            type: "list",
            items: [
              "Você oferece vários serviços e quer aparecer no Google para cada um deles.",
              "Precisa transmitir credibilidade para clientes, parceiros e investidores.",
              "Quer publicar conteúdo (blog) e construir autoridade ao longo do tempo.",
              "Atende uma cidade ou região e quer aparecer nas buscas locais.",
            ],
          },
          {
            type: "p",
            text: "Veja os detalhes em [criação de sites institucionais](/criacao-de-sites-institucionais).",
          },
        ],
      },
      {
        title: "Dá para ter os dois?",
        blocks: [
          {
            type: "p",
            text: "Sim, e é o mais comum em empresas que anunciam. O site institucional é a base que aparece no Google; as landing pages ficam dentro do mesmo domínio para cada campanha. Muitos clientes começam pela landing page para validar a oferta e depois evoluem para o site completo, aproveitando o design e os textos já aprovados.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Landing page aparece no Google?",
        a: "Pode aparecer, mas ela é feita principalmente para receber tráfego de anúncios e links. Para ranquear em várias buscas, o site institucional com páginas por serviço é mais indicado.",
      },
    ],
    related: [
      { label: "Quanto custa um site?", href: "/blog/quanto-custa-um-site" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
    ],
  },
  {
    slug: "nextjs-vs-wordpress",
    title: "Next.js ou WordPress: qual é melhor para o seu site?",
    metaTitle: "Next.js ou WordPress: Qual é Melhor? | Ágave Lab",
    description:
      "Comparativo honesto entre Next.js e WordPress: velocidade, SEO, segurança, custo e facilidade de edição. Saiba qual tecnologia faz mais sentido para você.",
    published: "2026-12-10",
    readingMinutes: 7,
    intro:
      "WordPress é a plataforma mais usada do mundo; Next.js é a escolha de empresas que precisam de desempenho máximo. Neste comparativo, mostramos as vantagens e limitações de cada um, sem torcida.",
    whatsappMessage:
      "Olá! Li o comparativo entre Next.js e WordPress e quero saber qual é melhor para o meu site.",
    keywords: {
      primary: "Next.js ou WordPress",
      secondary: ["Next.js vs WordPress", "WordPress é lento", "melhor plataforma para site"],
    },
    sections: [
      {
        title: "Como cada um funciona",
        blocks: [
          {
            type: "p",
            text: "O **WordPress** é um sistema de gerenciamento de conteúdo (CMS): você instala um tema, adiciona plugins e edita tudo por um painel. O **Next.js** é um framework de desenvolvimento em React: o site é programado sob medida e pode ser pré-gerado em páginas estáticas que abrem quase instantaneamente.",
          },
        ],
      },
      {
        title: "Comparativo por critério",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Velocidade",
                text: "Next.js costuma sair na frente, porque envia só o necessário. No WordPress, temas e plugins pesados são a causa mais comum de lentidão.",
              },
              {
                title: "SEO",
                text: "Os dois podem ranquear bem. No Next.js, o controle técnico (metadados, dados estruturados, Core Web Vitals) é total; no WordPress, depende de plugins.",
              },
              {
                title: "Segurança",
                text: "WordPress é alvo frequente de ataques por plugins desatualizados. Um site Next.js estático tem muito menos pontos de ataque.",
              },
              {
                title: "Edição de conteúdo",
                text: "Vantagem do WordPress: o painel é conhecido. No Next.js, a edição pode ser feita por um painel conectado (CMS headless) quando necessário.",
              },
              {
                title: "Custo",
                text: "WordPress pode começar mais barato com temas prontos. Next.js exige desenvolvimento sob medida, mas reduz custos com plugins pagos e manutenção corretiva.",
              },
              {
                title: "Flexibilidade",
                text: "Next.js permite evoluir de site para sistema web sem trocar de tecnologia.",
              },
            ],
          },
        ],
      },
      {
        title: "Qual escolher",
        blocks: [
          {
            type: "list",
            items: [
              "**WordPress** faz sentido para blogs com muitos autores, equipes que já dominam o painel ou orçamentos muito restritos com template pronto.",
              "**Next.js** faz sentido quando velocidade, SEO, segurança e um visual exclusivo são prioridade, ou quando o site pode crescer para um sistema.",
            ],
          },
          {
            type: "p",
            text: "Na Ágave Lab, desenvolvemos em Next.js. Se o seu site atual em WordPress está lento, veja [otimização de velocidade](/otimizacao-de-velocidade-de-sites) e [redesign de sites](/redesign-de-sites).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Consigo editar um site feito em Next.js?",
        a: "Sim. Quando o projeto pede, conectamos um painel de conteúdo para você editar textos e imagens sem programar.",
      },
      {
        q: "Vale a pena migrar do WordPress para o Next.js?",
        a: "Vale quando o site está lento, inseguro ou limitado pelo tema. A migração deve preservar as URLs e o conteúdo que já trazem visitas do Google.",
      },
    ],
    related: [
      { label: "Desenvolvimento Next.js e React", href: "/desenvolvimento-nextjs-react" },
      { label: "Redesign de sites", href: "/redesign-de-sites" },
      { label: "Quanto custa um site?", href: "/blog/quanto-custa-um-site" },
    ],
  },
];

export const postPath = (slug: string) => `/blog/${slug}`;

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Bahia",
  });
