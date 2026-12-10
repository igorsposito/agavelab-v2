import type { Page } from "@/content/types";

const bahia = { type: "State" as const, name: "Bahia" };

/** Páginas de SEO local na raiz: /criacao-de-sites-vitoria-da-conquista e /criacao-de-sites-bahia. */
export const localPages: Page[] = [
  {
    path: "/criacao-de-sites-vitoria-da-conquista",
    metaTitle: "Criação de Sites em Vitória da Conquista-BA | Ágave Lab",
    metaDescription:
      "Empresa de criação de sites em Vitória da Conquista-BA. Sites, landing pages e sistemas rápidos em Next.js, com atendimento local e visita sob agendamento.",
    h1: "Criação de sites em Vitória da Conquista",
    intro:
      "A Ágave Lab é um estúdio de desenvolvimento web de Vitória da Conquista, na Bahia. Criamos sites, landing pages e sistemas web para empresas e profissionais da cidade, com atendimento próximo e a mesma tecnologia usada em projetos de todo o Brasil.",
    breadcrumbName: "Vitória da Conquista",
    serviceName: "Criação de sites em Vitória da Conquista",
    areaServed: [{ type: "City", name: "Vitória da Conquista" }, bahia],
    whatsappMessage:
      "Olá! Sou de Vitória da Conquista e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites em Vitória da Conquista",
      secondary: [
        "empresa de sites Vitória da Conquista",
        "agência de sites Vitória da Conquista",
        "desenvolvedor web Vitória da Conquista",
        "landing page Vitória da Conquista",
      ],
    },
    sections: [
      {
        title: "Um estúdio de desenvolvimento web daqui de Conquista",
        blocks: [
          {
            type: "p",
            text: "Vitória da Conquista é o principal polo de comércio, serviços, saúde e educação do Sudoeste da Bahia, e cada vez mais clientes da cidade e da região pesquisam no Google antes de escolher uma clínica, um escritório, uma loja ou um prestador de serviço. Ter um site profissional faz a sua empresa ser encontrada nessa busca.",
          },
          {
            type: "p",
            text: "Nosso atendimento é feito principalmente por WhatsApp e videochamada, o que deixa o processo rápido para quem tem a agenda cheia. Para clientes de Vitória da Conquista, também fazemos **visita presencial sob agendamento**, quando o cliente prefere conversar pessoalmente.",
          },
        ],
      },
      {
        title: "O que criamos para empresas de Vitória da Conquista",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Sites institucionais",
                text: "Para apresentar a empresa com credibilidade. [Saiba mais](/criacao-de-sites-institucionais).",
              },
              {
                title: "Landing pages",
                text: "Para campanhas no Instagram e no Google. [Saiba mais](/criacao-de-landing-pages).",
              },
              {
                title: "Sistemas web",
                text: "Agendamentos, painéis e áreas de cliente. [Saiba mais](/desenvolvimento-de-sistemas-web).",
              },
              {
                title: "Lojas virtuais",
                text: "Para vender para a cidade e para o Brasil. [Saiba mais](/criacao-de-loja-virtual).",
              },
            ],
          },
        ],
      },
      {
        title: "SEO local: apareça para quem procura na cidade",
        blocks: [
          {
            type: "p",
            text: "Quando alguém pesquisa \"dentista em Vitória da Conquista\" ou \"advogado em Conquista\", o Google mostra o mapa com empresas próximas e os sites mais relevantes. Os sites que desenvolvemos já saem com a base de **SEO local**: cidade nos títulos e textos, dados estruturados de empresa local, páginas por serviço e orientação para configurar o Perfil da Empresa no Google.",
          },
          {
            type: "list",
            items: [
              "Páginas otimizadas para \"serviço + Vitória da Conquista\".",
              "Botão de WhatsApp com mensagem pronta.",
              "Integração com o Google Maps e o Perfil da Empresa.",
              "Carregamento rápido no 4G, onde está a maior parte das buscas locais.",
            ],
          },
        ],
      },
      {
        title: "Quanto custa um site em Vitória da Conquista",
        blocks: [
          {
            type: "p",
            text: "Os projetos começam **a partir de R$ 899**, e o valor final depende do que o seu negócio precisa. Fazemos uma conversa sem compromisso para entender o projeto antes de enviar a proposta. Veja os fatores que influenciam o preço em [quanto custa um site](/blog/quanto-custa-um-site).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "A Ágave Lab tem escritório em Vitória da Conquista?",
        a: "Somos de Vitória da Conquista e trabalhamos de forma remota. Para clientes da cidade, fazemos visita presencial sob agendamento.",
      },
      {
        q: "Vocês atendem cidades da região?",
        a: "Sim. Atendemos todo o Sudoeste da Bahia e o restante do país. Veja também [criação de sites na Bahia](/criacao-de-sites-bahia).",
      },
      {
        q: "Como começo o meu projeto?",
        a: "Chame a gente no WhatsApp contando sobre o seu negócio. Marcamos uma conversa, entendemos o que você precisa e enviamos a proposta.",
      },
    ],
    related: [
      { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
      { label: "Sites para clínicas", href: "/sites-para/clinicas" },
      { label: "Sites para advogados", href: "/sites-para/advogados" },
      { label: "Sobre a Ágave Lab", href: "/sobre" },
    ],
  },
  {
    path: "/criacao-de-sites-bahia",
    metaTitle: "Criação de Sites na Bahia | Empresa Baiana | Ágave Lab",
    metaDescription:
      "Criação de sites, landing pages e sistemas web para empresas de toda a Bahia. Estúdio baiano em Vitória da Conquista, com atendimento online.",
    h1: "Criação de sites na Bahia",
    intro:
      "Somos um estúdio baiano de desenvolvimento web, com base em Vitória da Conquista, e atendemos empresas de todas as regiões do estado: da capital ao interior, do litoral ao sertão.",
    breadcrumbName: "Bahia",
    serviceName: "Criação de sites na Bahia",
    areaServed: [bahia],
    whatsappMessage:
      "Olá! Sou da Bahia e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites na Bahia",
      secondary: [
        "empresa de criação de sites Bahia",
        "agência de sites Bahia",
        "desenvolvimento web Bahia",
      ],
    },
    sections: [
      {
        title: "Atendimento online para todo o estado",
        blocks: [
          {
            type: "p",
            text: "Todo o processo, da primeira conversa à publicação, pode ser feito por WhatsApp e videochamada. Assim, uma empresa de Salvador, Feira de Santana, Itabuna, Ilhéus, Jequié, Barreiras ou Porto Seguro tem o mesmo atendimento de um cliente de Vitória da Conquista.",
          },
          {
            type: "p",
            text: "Ser baiano também ajuda: conhecemos o público, a linguagem e a dinâmica do comércio e dos serviços do estado, e isso aparece no conteúdo e no visual dos sites.",
          },
        ],
      },
      {
        title: "Cidades atendidas",
        blocks: [
          {
            type: "p",
            text: "Atendemos qualquer cidade da Bahia. Algumas páginas com informações específicas por região:",
          },
          {
            type: "list",
            items: [
              "[Criação de sites em Vitória da Conquista](/criacao-de-sites-vitoria-da-conquista)",
              "[Criação de sites em Salvador](/criacao-de-sites/salvador)",
              "[Criação de sites em Feira de Santana](/criacao-de-sites/feira-de-santana)",
              "[Criação de sites em Itabuna e Ilhéus](/criacao-de-sites/itabuna-e-ilheus)",
              "[Criação de sites em Jequié](/criacao-de-sites/jequie)",
            ],
          },
        ],
      },
      {
        title: "Serviços",
        blocks: [
          {
            type: "list",
            items: [
              "[Sites institucionais](/criacao-de-sites-institucionais) para apresentar a empresa.",
              "[Landing pages](/criacao-de-landing-pages) para anúncios e captação.",
              "[Lojas virtuais](/criacao-de-loja-virtual) para vender online.",
              "[Sistemas web](/desenvolvimento-de-sistemas-web) para organizar a operação.",
              "[Sites multilíngues](/sites-multilingues) para turismo e negócios internacionais.",
            ],
          },
          {
            type: "p",
            text: "Projetos a partir de **R$ 899**, sob orçamento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês atendem a minha cidade na Bahia?",
        a: "Sim. Atendemos todo o estado de forma online. Para clientes de Vitória da Conquista, também fazemos visita presencial sob agendamento.",
      },
      {
        q: "O atendimento online funciona bem?",
        a: "Sim. Todas as etapas têm aprovação sua, com chamadas de vídeo e prévias do site no ar antes da publicação.",
      },
    ],
    related: [
      { label: "Vitória da Conquista", href: "/criacao-de-sites-vitoria-da-conquista" },
      { label: "Todas as cidades", href: "/criacao-de-sites" },
      { label: "Sites por segmento", href: "/sites-para" },
    ],
  },
];

type CityPage = Page & { slug: string };

/** /criacao-de-sites/[cidade] — conteúdo próprio por cidade, sem páginas duplicadas. */
export const cityPages: CityPage[] = [
  {
    slug: "salvador",
    path: "/criacao-de-sites/salvador",
    metaTitle: "Criação de Sites em Salvador-BA | Ágave Lab",
    metaDescription:
      "Criação de sites, landing pages e sistemas web para empresas de Salvador. Estúdio baiano com atendimento online e projetos a partir de R$ 899.",
    h1: "Criação de sites em Salvador",
    intro:
      "Salvador concentra o maior mercado da Bahia e, com ele, a maior concorrência no Google. Criamos sites e landing pages rápidos e bem estruturados para empresas soteropolitanas se destacarem nas buscas.",
    breadcrumbName: "Salvador",
    parents: [{ name: "Criação de sites", path: "/criacao-de-sites" }],
    serviceName: "Criação de sites em Salvador",
    areaServed: [{ type: "City", name: "Salvador" }, bahia],
    whatsappMessage: "Olá! Sou de Salvador e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites em Salvador",
      secondary: ["empresa de sites Salvador", "landing page Salvador", "site para empresa em Salvador"],
    },
    sections: [
      {
        title: "Concorrência alta pede um site à altura",
        blocks: [
          {
            type: "p",
            text: "Em uma capital, praticamente todo segmento tem dezenas de empresas disputando as mesmas buscas. Quem aparece primeiro e abre mais rápido no celular sai na frente. Por isso, nossos sites para Salvador são construídos com foco em **velocidade, SEO por bairro e por serviço** e páginas específicas para cada oferta.",
          },
          {
            type: "list",
            items: [
              "Páginas para cada serviço e, quando faz sentido, para os bairros atendidos.",
              "Landing pages para campanhas de Instagram e Google Ads.",
              "Sites multilíngues para turismo, hotelaria e gastronomia que recebem visitantes estrangeiros. Veja [sites multilíngues](/sites-multilingues).",
            ],
          },
        ],
      },
      {
        title: "Como funciona o atendimento",
        blocks: [
          {
            type: "p",
            text: "Somos de Vitória da Conquista e atendemos Salvador de forma online, por WhatsApp e videochamada, com prévias do site para você aprovar em cada etapa. Projetos a partir de **R$ 899**, sob orçamento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês fazem reuniões presenciais em Salvador?",
        a: "O atendimento para Salvador é online, por WhatsApp e videochamada. Isso mantém o processo ágil e o custo do projeto menor.",
      },
    ],
    related: [
      { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
      { label: "Sites multilíngues", href: "/sites-multilingues" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
    ],
  },
  {
    slug: "feira-de-santana",
    path: "/criacao-de-sites/feira-de-santana",
    metaTitle: "Criação de Sites em Feira de Santana-BA | Ágave Lab",
    metaDescription:
      "Sites, lojas virtuais e landing pages para empresas de Feira de Santana. Desenvolvimento rápido em Next.js, atendimento online e orçamento sem compromisso.",
    h1: "Criação de sites em Feira de Santana",
    intro:
      "Feira de Santana é um dos maiores entroncamentos comerciais do Nordeste, com forte presença de comércio, atacado, indústria e logística. Criamos sites e lojas virtuais para empresas feirenses venderem mais, dentro e fora da cidade.",
    breadcrumbName: "Feira de Santana",
    parents: [{ name: "Criação de sites", path: "/criacao-de-sites" }],
    serviceName: "Criação de sites em Feira de Santana",
    areaServed: [{ type: "City", name: "Feira de Santana" }, bahia],
    whatsappMessage: "Olá! Sou de Feira de Santana e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites em Feira de Santana",
      secondary: ["loja virtual Feira de Santana", "empresa de sites Feira de Santana"],
    },
    sections: [
      {
        title: "Sites para quem vende para a região toda",
        blocks: [
          {
            type: "p",
            text: "Muitas empresas de Feira atendem clientes de outras cidades do interior. Um bom site amplia esse alcance: catálogo online, pedidos pelo WhatsApp e páginas de produto que aparecem no Google. Para comércio e atacado, uma [loja virtual](/criacao-de-loja-virtual) ou um catálogo com pedido pelo WhatsApp costuma trazer retorno rápido.",
          },
          {
            type: "list",
            items: [
              "Catálogos online e lojas virtuais com pagamento por Pix e cartão.",
              "Sites institucionais para indústrias, transportadoras e prestadores de serviço.",
              "[Sistemas web](/desenvolvimento-de-sistemas-web) para pedidos, orçamentos e representantes comerciais.",
            ],
          },
        ],
      },
      {
        title: "Atendimento",
        blocks: [
          {
            type: "p",
            text: "Atendemos Feira de Santana de forma online, com o mesmo acompanhamento dos clientes locais. Projetos a partir de **R$ 899**, sob orçamento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Dá para integrar o site com o meu sistema de estoque?",
        a: "Na maioria dos casos, sim, por meio de API ou importação de planilhas. Avaliamos o seu sistema na conversa inicial.",
      },
    ],
    related: [
      { label: "Criação de loja virtual", href: "/criacao-de-loja-virtual" },
      { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
    ],
  },
  {
    slug: "itabuna-e-ilheus",
    path: "/criacao-de-sites/itabuna-e-ilheus",
    metaTitle: "Criação de Sites em Itabuna e Ilhéus-BA | Ágave Lab",
    metaDescription:
      "Sites para empresas de Itabuna e Ilhéus: turismo, cacau e chocolate, comércio e serviços. Rápidos, multilíngues e otimizados para o Google.",
    h1: "Criação de sites em Itabuna e Ilhéus",
    intro:
      "No Sul da Bahia, Itabuna e Ilhéus reúnem comércio, serviços, a tradição do cacau e um turismo que recebe visitantes de todo o país. Criamos sites para empresas da região alcançarem tanto o público local quanto o turista.",
    breadcrumbName: "Itabuna e Ilhéus",
    parents: [{ name: "Criação de sites", path: "/criacao-de-sites" }],
    serviceName: "Criação de sites em Itabuna e Ilhéus",
    areaServed: [
      { type: "City", name: "Itabuna" },
      { type: "City", name: "Ilhéus" },
      bahia,
    ],
    whatsappMessage: "Olá! Sou do Sul da Bahia e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites em Itabuna",
      secondary: ["criação de sites em Ilhéus", "site para pousada", "site para chocolate artesanal"],
    },
    sections: [
      {
        title: "Turismo, cacau e serviços",
        blocks: [
          {
            type: "p",
            text: "Pousadas, agências de passeio, restaurantes e marcas de chocolate de origem precisam ser encontrados por quem está planejando a viagem, muitas vezes de outro estado ou de outro país. Já clínicas, escritórios e lojas de Itabuna e Ilhéus disputam o cliente que pesquisa na própria cidade.",
          },
          {
            type: "list",
            items: [
              "[Sites multilíngues](/sites-multilingues) para turismo e exportação de chocolate e cacau.",
              "[Lojas virtuais](/criacao-de-loja-virtual) para vender produtos da região para todo o Brasil.",
              "[Sites para restaurantes](/sites-para/restaurantes) com cardápio online e reservas.",
              "Sites institucionais com SEO local para as duas cidades.",
            ],
          },
        ],
      },
      {
        title: "Atendimento",
        blocks: [
          {
            type: "p",
            text: "Atendimento online, com prévias do site para aprovação em cada etapa. Projetos a partir de **R$ 899**, sob orçamento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês criam sites em inglês para turistas estrangeiros?",
        a: "Sim. Criamos sites em vários idiomas, com cada versão preparada para aparecer no Google do país do visitante.",
      },
    ],
    related: [
      { label: "Sites multilíngues", href: "/sites-multilingues" },
      { label: "Sites para restaurantes", href: "/sites-para/restaurantes" },
      { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
    ],
  },
  {
    slug: "jequie",
    path: "/criacao-de-sites/jequie",
    metaTitle: "Criação de Sites em Jequié-BA | Ágave Lab",
    metaDescription:
      "Criação de sites e landing pages para empresas e profissionais de Jequié. Estúdio do Sudoeste baiano, com atendimento online e projetos a partir de R$ 899.",
    h1: "Criação de sites em Jequié",
    intro:
      "Jequié é vizinha de Vitória da Conquista no Sudoeste da Bahia, e muitas empresas da cidade ainda dependem só do Instagram para serem encontradas. Um site próprio coloca o seu negócio no Google e transmite mais confiança.",
    breadcrumbName: "Jequié",
    parents: [{ name: "Criação de sites", path: "/criacao-de-sites" }],
    serviceName: "Criação de sites em Jequié",
    areaServed: [{ type: "City", name: "Jequié" }, bahia],
    whatsappMessage: "Olá! Sou de Jequié e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "criação de sites em Jequié",
      secondary: ["empresa de sites Jequié", "landing page Jequié"],
    },
    sections: [
      {
        title: "Do Instagram para o Google",
        blocks: [
          {
            type: "p",
            text: "O Instagram é ótimo para relacionamento, mas quem pesquisa no Google por um serviço na cidade normalmente encontra sites e o mapa de empresas. Com um site profissional e o Perfil da Empresa no Google bem configurado, o seu negócio passa a aparecer também para quem ainda não te segue.",
          },
          {
            type: "list",
            items: [
              "[Site institucional](/criacao-de-sites-institucionais) com SEO local para Jequié.",
              "[Landing page](/criacao-de-landing-pages) para campanhas e para o link da bio.",
              "Botão de WhatsApp com mensagem pronta e integração com o Google Maps.",
            ],
          },
        ],
      },
      {
        title: "Atendimento próximo",
        blocks: [
          {
            type: "p",
            text: "Por estarmos na mesma região, conhecemos o público do Sudoeste baiano. O atendimento é online, rápido e com aprovação sua em cada etapa. Projetos a partir de **R$ 899**, sob orçamento.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês fazem visita em Jequié?",
        a: "O atendimento para Jequié é online. A visita presencial sob agendamento é oferecida para clientes de Vitória da Conquista.",
      },
    ],
    related: [
      { label: "Vitória da Conquista", href: "/criacao-de-sites-vitoria-da-conquista" },
      { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
    ],
  },
];

type NichePage = Page & { slug: string; cardTitle: string };

/** /sites-para/[nicho] */
export const nichePages: NichePage[] = [
  {
    slug: "clinicas",
    cardTitle: "Clínicas e consultórios",
    path: "/sites-para/clinicas",
    metaTitle: "Criação de Sites para Clínicas e Consultórios | Ágave Lab",
    metaDescription:
      "Sites para clínicas, consultórios e profissionais da saúde: agendamento pelo WhatsApp, SEO local e conteúdo dentro das regras dos conselhos.",
    h1: "Criação de sites para clínicas e consultórios",
    intro:
      "Pacientes pesquisam o profissional, a especialidade e as avaliações antes de marcar a consulta. Criamos sites para clínicas e profissionais da saúde que transmitem credibilidade e levam o paciente direto para o agendamento.",
    breadcrumbName: "Clínicas",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para clínicas",
    whatsappMessage: "Olá! Tenho uma clínica e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para clínica",
      secondary: ["site para consultório", "site para médico", "site para dentista", "site para tricologista"],
    },
    sections: [
      {
        title: "Experiência real com a área da saúde",
        blocks: [
          {
            type: "p",
            text: "Desenvolvemos os sites da [Dra. Natália Coutinho](/portfolio/dra-natalia-coutinho), farmacêutica esteta e tricologista, e de [Elizabeth Alícia](/portfolio/elizabeth-alicia), especialista em tricologia clínica. Nos dois projetos, o objetivo foi o mesmo: apresentar a especialidade com clareza, mostrar autoridade e facilitar o agendamento pelo WhatsApp.",
          },
        ],
      },
      {
        title: "O que um site de clínica precisa ter",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Especialidades e tratamentos",
                text: "Uma página por tratamento, explicando para quem é indicado, como funciona e o que esperar.",
              },
              {
                title: "Agendamento fácil",
                text: "Botão de WhatsApp com mensagem pronta em todas as páginas, ou integração com sistema de agenda.",
              },
              {
                title: "SEO local",
                text: "Especialidade + cidade nos títulos e no conteúdo, para aparecer quando o paciente pesquisa na região.",
              },
              {
                title: "Ética e conformidade",
                text: "Conteúdo pensado para respeitar as regras de publicidade dos conselhos profissionais e a LGPD.",
              },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Posso mostrar fotos de antes e depois no site?",
        a: "Depende das regras do seu conselho profissional. Orientamos o conteúdo para que você confirme o que é permitido na sua área.",
      },
      {
        q: "O site pode ter agendamento online?",
        a: "Sim. Pode ser pelo WhatsApp com mensagem pronta ou por integração com um sistema de agendamento.",
      },
    ],
    related: [
      { label: "Portfólio", href: "/portfolio" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
      { label: "Vitória da Conquista", href: "/criacao-de-sites-vitoria-da-conquista" },
    ],
  },
  {
    slug: "advogados",
    cardTitle: "Advogados e escritórios",
    path: "/sites-para/advogados",
    metaTitle: "Criação de Sites para Advogados e Escritórios | Ágave Lab",
    metaDescription:
      "Sites para advogados e escritórios de advocacia, sóbrios e dentro do Provimento 205/2021 da OAB. Conteúdo jurídico, SEO por área de atuação e WhatsApp.",
    h1: "Criação de sites para advogados",
    intro:
      "Na advocacia, confiança é tudo, e o site é um dos primeiros lugares onde o cliente avalia o profissional. Criamos sites para advogados e escritórios com visual sóbrio, conteúdo informativo e respeito às regras de publicidade da OAB.",
    breadcrumbName: "Advogados",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para advogados",
    whatsappMessage: "Olá! Sou advogado(a) e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para advogado",
      secondary: ["site para escritório de advocacia", "marketing jurídico", "site advocacia OAB"],
    },
    sections: [
      {
        title: "Projeto real na área jurídica",
        blocks: [
          {
            type: "p",
            text: "Desenvolvemos o [Entre a Bula e a Lei](/portfolio/entre-a-bula-e-a-lei), site da advogada Taís Rodrigues, que atua em Direito Médico e advocacia preventiva para profissionais da saúde. O projeto combina apresentação das áreas de atuação, conteúdo informativo e contato direto.",
          },
        ],
      },
      {
        title: "Publicidade jurídica dentro das regras",
        blocks: [
          {
            type: "p",
            text: "O Provimento 205/2021 da OAB permite o marketing jurídico de caráter **informativo**, sem captação indevida de clientela. Por isso, os sites que criamos para advogados priorizam conteúdo educativo, apresentação das áreas de atuação e canais de contato discretos.",
          },
          {
            type: "list",
            items: [
              "Páginas por área de atuação, otimizadas para as buscas do seu público.",
              "Blog jurídico para responder às dúvidas mais comuns dos clientes.",
              "Visual sóbrio e profissional, alinhado à identidade do escritório.",
              "Contato por WhatsApp e formulário.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Advogado pode ter site?",
        a: "Sim. O site é permitido e recomendado, desde que o conteúdo siga as regras de publicidade da OAB, com caráter informativo.",
      },
      {
        q: "Vocês escrevem os artigos do blog jurídico?",
        a: "Estruturamos o blog e as pautas com foco em SEO. O conteúdo técnico deve ser escrito ou revisado pelo advogado responsável.",
      },
    ],
    related: [
      { label: "Entre a Bula e a Lei (portfólio)", href: "/portfolio/entre-a-bula-e-a-lei" },
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
      { label: "Sites para contadores", href: "/sites-para/contadores" },
    ],
  },
  {
    slug: "imobiliarias",
    cardTitle: "Imobiliárias e corretores",
    path: "/sites-para/imobiliarias",
    metaTitle: "Criação de Sites para Imobiliárias e Corretores | Ágave Lab",
    metaDescription:
      "Sites para imobiliárias e corretores com busca de imóveis, filtros, fotos otimizadas e contato pelo WhatsApp. Integração com portais e CRMs imobiliários.",
    h1: "Criação de sites para imobiliárias",
    intro:
      "Quem procura imóvel compara muitas opções e quer fotos boas, filtros rápidos e contato fácil. Criamos sites para imobiliárias e corretores que mostram os imóveis do jeito certo e geram mais contatos qualificados.",
    breadcrumbName: "Imobiliárias",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para imobiliárias",
    whatsappMessage: "Olá! Tenho uma imobiliária e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para imobiliária",
      secondary: ["site para corretor de imóveis", "site com busca de imóveis"],
    },
    sections: [
      {
        title: "O que o site da imobiliária precisa ter",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Busca e filtros",
                text: "Por bairro, tipo, faixa de preço e número de quartos, rápidos mesmo com muitos imóveis.",
              },
              {
                title: "Fotos que carregam rápido",
                text: "Galerias otimizadas, que mantêm a qualidade sem deixar a página lenta no celular.",
              },
              {
                title: "Contato por imóvel",
                text: "Botão de WhatsApp com o código do imóvel já na mensagem, para o corretor responder rápido.",
              },
              {
                title: "Integrações",
                text: "Importação dos imóveis de CRMs e portais imobiliários, quando o sistema oferecer integração.",
              },
            ],
          },
          {
            type: "p",
            text: "Para lançamentos, uma [landing page](/criacao-de-landing-pages) específica por empreendimento ajuda a medir o resultado de cada campanha.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Consigo cadastrar os imóveis sozinho?",
        a: "Sim. O site pode ter um painel para cadastrar imóveis ou importar automaticamente do sistema que você já usa.",
      },
    ],
    related: [
      { label: "Sites para construtoras", href: "/sites-para/construtoras" },
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
    ],
  },
  {
    slug: "restaurantes",
    cardTitle: "Restaurantes e delivery",
    path: "/sites-para/restaurantes",
    metaTitle: "Criação de Sites para Restaurantes e Delivery | Ágave Lab",
    metaDescription:
      "Sites para restaurantes, bares e delivery: cardápio online, pedidos pelo WhatsApp, reservas e Google Maps. Venda direto, sem depender só dos aplicativos.",
    h1: "Criação de sites para restaurantes",
    intro:
      "Cardápio atualizado, horário de funcionamento, localização e um jeito fácil de pedir ou reservar: é isso que o cliente procura. Criamos sites para restaurantes que vendem direto, sem depender só dos aplicativos de entrega.",
    breadcrumbName: "Restaurantes",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para restaurantes",
    whatsappMessage: "Olá! Tenho um restaurante e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para restaurante",
      secondary: ["cardápio online", "site para delivery", "pedido pelo WhatsApp"],
    },
    sections: [
      {
        title: "Venda direto para o seu cliente",
        blocks: [
          {
            type: "list",
            items: [
              "**Cardápio online** com fotos, preços e categorias, fácil de atualizar.",
              "**Pedido pelo WhatsApp:** o cliente monta o pedido no site e envia pronto para o seu número.",
              "**Reservas** pelo WhatsApp ou integradas a um sistema de reservas.",
              "**Localização e horários** integrados ao Google Maps e ao Perfil da Empresa.",
              "Versão em outros idiomas para regiões turísticas. Veja [sites multilíngues](/sites-multilingues).",
            ],
          },
          {
            type: "p",
            text: "Para quem quer checkout completo com pagamento online, desenvolvemos uma [loja virtual](/criacao-de-loja-virtual) adaptada para delivery.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Consigo mudar os preços do cardápio sozinho?",
        a: "Sim. O cardápio pode ter um painel simples para você atualizar produtos, preços e disponibilidade.",
      },
    ],
    related: [
      { label: "Criação de loja virtual", href: "/criacao-de-loja-virtual" },
      { label: "Itabuna e Ilhéus", href: "/criacao-de-sites/itabuna-e-ilheus" },
      { label: "Sites multilíngues", href: "/sites-multilingues" },
    ],
  },
  {
    slug: "construtoras",
    cardTitle: "Construtoras e arquitetura",
    path: "/sites-para/construtoras",
    metaTitle: "Criação de Sites para Construtoras e Arquitetos | Ágave Lab",
    metaDescription:
      "Sites para construtoras, incorporadoras, engenheiros e arquitetos: portfólio de obras, páginas de empreendimentos e captação de contatos pelo WhatsApp.",
    h1: "Criação de sites para construtoras e arquitetos",
    intro:
      "Obras e projetos se vendem pela imagem e pela confiança. Criamos sites para construtoras, incorporadoras, engenheiros e escritórios de arquitetura com portfólio de alto impacto visual e páginas para cada empreendimento.",
    breadcrumbName: "Construtoras",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para construtoras",
    whatsappMessage: "Olá! Trabalho com construção/arquitetura e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para construtora",
      secondary: ["site para arquiteto", "site para engenharia", "site para incorporadora"],
    },
    sections: [
      {
        title: "Portfólio que impressiona e carrega rápido",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Portfólio de obras",
                text: "Galerias grandes e otimizadas, organizadas por tipo de projeto, com antes, durante e depois.",
              },
              {
                title: "Páginas de empreendimento",
                text: "Plantas, diferenciais, localização e contato para cada lançamento, prontas para campanhas.",
              },
              {
                title: "Credibilidade",
                text: "Histórico da empresa, responsáveis técnicos e certificações em destaque.",
              },
              {
                title: "Captação",
                text: "WhatsApp e formulários com o empreendimento de interesse já identificado.",
              },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "O site pode ter vídeos e imagens 3D dos projetos?",
        a: "Sim. Otimizamos vídeos e renders para que fiquem bonitos sem deixar o site lento.",
      },
    ],
    related: [
      { label: "Sites para imobiliárias", href: "/sites-para/imobiliarias" },
      { label: "UI/UX design", href: "/ui-ux-design" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
    ],
  },
  {
    slug: "contadores",
    cardTitle: "Contadores e escritórios contábeis",
    path: "/sites-para/contadores",
    metaTitle: "Criação de Sites para Contadores e Contabilidade | Ágave Lab",
    metaDescription:
      "Sites para contadores e escritórios de contabilidade: serviços, área do cliente, conteúdo para empreendedores e contato pelo WhatsApp. Peça orçamento.",
    h1: "Criação de sites para contadores",
    intro:
      "Empreendedores procuram contador no Google na hora de abrir uma empresa, trocar de regime ou resolver uma pendência. Criamos sites para escritórios contábeis que explicam os serviços com clareza e captam novos clientes.",
    breadcrumbName: "Contadores",
    parents: [{ name: "Sites por segmento", path: "/sites-para" }],
    serviceName: "Criação de sites para contadores",
    whatsappMessage: "Olá! Tenho um escritório de contabilidade e quero um orçamento de site com a Ágave Lab.",
    keywords: {
      primary: "site para contador",
      secondary: ["site para escritório de contabilidade", "site contabilidade"],
    },
    sections: [
      {
        title: "Um site que trabalha pelo escritório",
        blocks: [
          {
            type: "list",
            items: [
              "Páginas por serviço: abertura de empresa, MEI, folha de pagamento, imposto de renda, BPO financeiro.",
              "Blog com conteúdo para empreendedores, que atrai visitas do Google o ano todo.",
              "Área do cliente para envio e download de documentos, com um [sistema web](/desenvolvimento-de-sistemas-web) sob medida.",
              "Contato pelo WhatsApp com a mensagem já direcionada ao serviço de interesse.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "O site pode ter área para os clientes enviarem documentos?",
        a: "Sim. Desenvolvemos áreas de cliente com login, envio e download de arquivos e controle de acesso.",
      },
    ],
    related: [
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
      { label: "Sites para advogados", href: "/sites-para/advogados" },
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
    ],
  },
];
