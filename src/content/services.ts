import type { Page } from "@/content/types";

/**
 * Páginas de serviço (pt-BR). Textos sem dados inventados: prazos e valores
 * sempre como "a partir de" / "sob orçamento".
 */
export const servicePages: Page[] = [
  {
    path: "/criacao-de-sites-institucionais",
    metaTitle: "Criação de Sites Institucionais Profissionais | Ágave Lab",
    metaDescription:
      "Criação de sites institucionais rápidos, responsivos e otimizados para o Google, feitos em Next.js. Projetos a partir de R$ 899. Peça seu orçamento.",
    h1: "Criação de sites institucionais profissionais",
    intro:
      "Um site institucional é a sede digital da sua empresa: é onde o cliente confirma que você existe, entende o que você faz e decide entrar em contato. Na Ágave Lab, criamos sites institucionais sob medida, rápidos e preparados para aparecer no Google.",
    breadcrumbName: "Sites institucionais",
    serviceName: "Criação de site institucional",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um orçamento de site institucional.",
    keywords: {
      primary: "criação de sites institucionais",
      secondary: [
        "site institucional profissional",
        "empresa de criação de sites",
        "site para empresa",
        "quanto custa um site institucional",
      ],
    },
    sections: [
      {
        title: "Para que serve um site institucional",
        blocks: [
          {
            type: "p",
            text: "Antes de comprar, contratar ou agendar, a maioria das pessoas pesquisa. Se a sua empresa não aparece, ou aparece com uma página lenta e desatualizada, a confiança cai antes mesmo da primeira conversa. O site institucional resolve isso: apresenta a empresa, os serviços, a equipe, os diferenciais e os canais de contato em um endereço que é **seu**, e não de uma rede social.",
          },
          {
            type: "p",
            text: "Ele também é a base de todo o resto do marketing digital. Anúncios, perfil no Google, Instagram e indicações levam para o site, e é nele que o visitante encontra as informações completas e o botão de WhatsApp para falar com você.",
          },
        ],
      },
      {
        title: "O que está incluído no projeto",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Design exclusivo",
                text: "Layout criado a partir da identidade visual da sua marca, sem templates prontos repetidos em centenas de sites.",
              },
              {
                title: "Responsivo de verdade",
                text: "Pensado primeiro para o celular, onde está a maior parte das visitas, e ajustado para tablet e desktop.",
              },
              {
                title: "SEO técnico desde o início",
                text: "Títulos, descrições, headings, dados estruturados, sitemap e URLs amigáveis para o Google entender cada página.",
              },
              {
                title: "Velocidade",
                text: "Desenvolvido em Next.js, com imagens otimizadas e carregamento inteligente. Saiba mais em [otimização de velocidade](/otimizacao-de-velocidade-de-sites).",
              },
              {
                title: "Contato direto",
                text: "Botão de WhatsApp com mensagem pronta, links para redes sociais e formulários quando fizer sentido.",
              },
              {
                title: "Publicação e domínio",
                text: "Orientação para registrar o domínio, configuração da hospedagem e certificado de segurança (HTTPS).",
              },
            ],
          },
        ],
      },
      {
        title: "Como desenvolvemos o seu site",
        blocks: [
          {
            type: "list",
            items: [
              "**Conversa inicial:** entendemos o negócio, o público e o que o site precisa resolver.",
              "**Estrutura e conteúdo:** definimos as páginas, a ordem das informações e os textos principais.",
              "**Design:** criamos o visual e ajustamos com você antes de programar.",
              "**Desenvolvimento:** programamos em Next.js e React, com foco em velocidade e SEO.",
              "**Publicação:** colocamos o site no ar, testamos em vários aparelhos e acompanhamos os primeiros dias.",
            ],
          },
          {
            type: "p",
            text: "O processo é transparente: você acompanha cada etapa e aprova antes de avançarmos. Se o objetivo for captar contatos de uma campanha específica, talvez uma [landing page](/criacao-de-landing-pages) seja o melhor ponto de partida, e explicamos a diferença no artigo [landing page ou site institucional](/blog/landing-page-ou-site-institucional).",
          },
        ],
      },
      {
        title: "Quanto custa um site institucional",
        blocks: [
          {
            type: "p",
            text: "Não trabalhamos com pacote fechado, porque cada empresa precisa de uma quantidade diferente de páginas, textos e funcionalidades. Os projetos começam **a partir de R$ 899** e o valor final depende do escopo, que avaliamos com você antes de enviar a proposta. Explicamos em detalhes no artigo [quanto custa um site](/blog/quanto-custa-um-site).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quanto tempo leva para criar um site institucional?",
        a: "Depende da quantidade de páginas e de quando o conteúdo (textos e fotos) fica pronto. O prazo é definido na proposta, depois de entendermos o projeto.",
      },
      {
        q: "Eu consigo atualizar o site depois?",
        a: "Sim. Podemos combinar a manutenção com a Ágave Lab ou, se o projeto pedir, incluir uma área para você editar textos e imagens.",
      },
      {
        q: "O site aparece no Google?",
        a: "O site é entregue com a base técnica de SEO pronta (metadados, sitemap, dados estruturados e velocidade). O posicionamento depende também de conteúdo, concorrência e tempo, e orientamos você sobre os próximos passos, como o Perfil da Empresa no Google.",
      },
      {
        q: "Vocês atendem empresas de outras cidades?",
        a: "Sim. Somos de Vitória da Conquista-BA e atendemos clientes de todo o Brasil e do exterior de forma online, por WhatsApp e videochamada.",
      },
    ],
    related: [
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
      { label: "Redesign de sites", href: "/redesign-de-sites" },
      { label: "Sites multilíngues", href: "/sites-multilingues" },
      { label: "Portfólio", href: "/portfolio" },
    ],
  },
  {
    path: "/criacao-de-landing-pages",
    metaTitle: "Criação de Landing Pages de Alta Conversão | Ágave Lab",
    metaDescription:
      "Landing pages rápidas e focadas em conversão para anúncios no Google e no Meta, lançamentos e captação de clientes. A partir de R$ 899, sob orçamento.",
    h1: "Criação de landing pages de alta conversão",
    intro:
      "Uma landing page é uma página com um único objetivo: transformar o visitante em contato, cadastro ou venda. Criamos landing pages rápidas, persuasivas e prontas para receber tráfego de anúncios no Google, Instagram e Facebook.",
    breadcrumbName: "Landing pages",
    serviceName: "Criação de landing page",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um orçamento de landing page.",
    keywords: {
      primary: "criação de landing page",
      secondary: [
        "landing page profissional",
        "landing page para anúncios",
        "página de captura",
        "landing page de alta conversão",
      ],
    },
    sections: [
      {
        title: "Quando uma landing page é a melhor escolha",
        blocks: [
          {
            type: "p",
            text: "Se você vai investir em anúncios, lançar um produto, divulgar um serviço específico ou captar contatos para uma consulta, mandar o visitante para a página inicial de um site cheio de opções costuma desperdiçar dinheiro. A landing page tira as distrações e conduz a pessoa para **uma ação**.",
          },
          {
            type: "list",
            items: [
              "Campanhas de tráfego pago no Google Ads, Meta Ads (Instagram e Facebook) e TikTok.",
              "Lançamento de cursos, produtos e eventos.",
              "Captação de pacientes, clientes ou orçamentos para um serviço específico.",
              "Páginas de bio do Instagram com objetivo claro.",
            ],
          },
        ],
      },
      {
        title: "O que faz uma landing page converter",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Mensagem clara no topo",
                text: "Em poucos segundos o visitante entende o que é oferecido, para quem é e qual é o próximo passo.",
              },
              {
                title: "Velocidade no celular",
                text: "Cada segundo de espera reduz as conversões. Construímos em Next.js para a página abrir rápido mesmo em 4G.",
              },
              {
                title: "Prova e confiança",
                text: "Depoimentos reais, resultados, perguntas frequentes e garantias posicionados nos pontos de dúvida.",
              },
              {
                title: "Chamadas para ação",
                text: "Botões de WhatsApp com mensagem pré-preenchida, formulários curtos e CTAs repetidos ao longo da página.",
              },
              {
                title: "Rastreamento",
                text: "Preparada para Meta Pixel, Google Analytics 4 e conversões do Google Ads, para você medir o retorno dos anúncios.",
              },
              {
                title: "Testes e ajustes",
                text: "Estrutura pensada para testar títulos, ofertas e chamadas e melhorar a taxa de conversão com o tempo.",
              },
            ],
          },
        ],
      },
      {
        title: "Landing page ou site completo?",
        blocks: [
          {
            type: "p",
            text: "A landing page vende uma oferta; o [site institucional](/criacao-de-sites-institucionais) apresenta a empresa inteira. Muitos clientes começam pela landing page para validar uma campanha e depois evoluem para o site. Comparamos as duas opções no artigo [landing page ou site institucional: qual escolher](/blog/landing-page-ou-site-institucional).",
          },
          {
            type: "p",
            text: "O investimento começa **a partir de R$ 899** e varia conforme a quantidade de seções, textos, integrações e animações. O valor é definido depois de entendermos a campanha.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "A landing page funciona com anúncios do Instagram e do Google?",
        a: "Sim. Ela é preparada para receber tráfego pago e pode ter o Meta Pixel, o Google Analytics 4 e as tags de conversão instalados para medir os resultados.",
      },
      {
        q: "Vocês escrevem os textos da landing page?",
        a: "Ajudamos a estruturar a oferta e os textos a partir das informações do seu negócio. Você revisa e aprova tudo antes da publicação.",
      },
      {
        q: "Posso usar meu próprio domínio?",
        a: "Sim. A landing page pode ficar no domínio principal (ex.: suaempresa.com.br/oferta) ou em um subdomínio.",
      },
      {
        q: "Quanto custa uma landing page?",
        a: "Os projetos começam a partir de R$ 899. O valor final depende do escopo e é passado em proposta, sem compromisso.",
      },
    ],
    related: [
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
      { label: "Otimização de velocidade", href: "/otimizacao-de-velocidade-de-sites" },
      { label: "UI/UX design", href: "/ui-ux-design" },
      { label: "Sites para clínicas", href: "/sites-para/clinicas" },
    ],
  },
  {
    path: "/desenvolvimento-de-sistemas-web",
    metaTitle: "Desenvolvimento de Sistemas Web Sob Medida | Ágave Lab",
    metaDescription:
      "Sistemas web sob medida: painéis administrativos, agendamentos, áreas de cliente e automações. Desenvolvimento em Next.js, React e TypeScript.",
    h1: "Desenvolvimento de sistemas web sob medida",
    intro:
      "Quando planilhas, mensagens soltas e ferramentas genéricas começam a travar a operação, um sistema web feito para o seu processo organiza tudo em um só lugar, acessível de qualquer navegador.",
    breadcrumbName: "Sistemas web",
    serviceName: "Desenvolvimento de sistema web",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero conversar sobre o desenvolvimento de um sistema web.",
    keywords: {
      primary: "desenvolvimento de sistemas web",
      secondary: [
        "sistema web sob medida",
        "software sob medida",
        "painel administrativo",
        "sistema de agendamento online",
      ],
    },
    sections: [
      {
        title: "Sistemas que se adaptam ao seu negócio",
        blocks: [
          {
            type: "p",
            text: "Um sistema sob medida é construído em torno do jeito que a sua empresa trabalha, e não o contrário. Ele pode automatizar tarefas repetitivas, centralizar informações, dar acesso controlado para equipe e clientes e gerar relatórios para decisões mais rápidas.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Painéis administrativos",
                text: "Gestão de cadastros, pedidos, conteúdos e indicadores com níveis de acesso por usuário.",
              },
              {
                title: "Agendamentos e reservas",
                text: "Agenda online com confirmação, lembretes e controle de horários disponíveis.",
              },
              {
                title: "Área do cliente",
                text: "Login para clientes acompanharem pedidos, documentos, cursos ou atendimentos.",
              },
              {
                title: "Integrações",
                text: "Conexão com APIs de pagamento, WhatsApp, e-mail, planilhas e outros sistemas que você já usa.",
              },
            ],
          },
        ],
      },
      {
        title: "Tecnologia moderna e segura",
        blocks: [
          {
            type: "p",
            text: "Desenvolvemos com **Next.js, React e TypeScript**, a mesma base usada por grandes produtos digitais. Isso garante interfaces rápidas, código organizado e facilidade para evoluir o sistema com novas funções. Veja mais sobre a stack em [desenvolvimento Next.js e React](/desenvolvimento-nextjs-react).",
          },
          {
            type: "list",
            items: [
              "Autenticação e permissões por perfil de usuário.",
              "Banco de dados estruturado e backups.",
              "Interface responsiva, que funciona no computador e no celular.",
              "Boas práticas de segurança e LGPD no tratamento de dados.",
            ],
          },
        ],
      },
      {
        title: "Como começamos",
        blocks: [
          {
            type: "p",
            text: "Todo sistema começa com uma conversa para mapear o processo atual, os gargalos e o que precisa ser resolvido primeiro. A partir disso, propomos uma primeira versão enxuta (MVP), que entra em uso rápido e evolui com o retorno de quem usa no dia a dia. O orçamento é feito sob medida, conforme o escopo.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual a diferença entre um sistema sob medida e um software pronto?",
        a: "O software pronto atende o caso médio e cobra mensalidade por usuário. O sistema sob medida segue o seu processo, pode integrar com o que você já usa e pertence à sua empresa.",
      },
      {
        q: "Quanto custa desenvolver um sistema web?",
        a: "Depende das funcionalidades, integrações e volume de usuários. Fazemos o levantamento com você e enviamos uma proposta sob orçamento.",
      },
      {
        q: "O sistema funciona no celular?",
        a: "Sim. Todas as telas são responsivas e funcionam no navegador do celular, sem precisar instalar aplicativo.",
      },
      {
        q: "Vocês dão suporte depois da entrega?",
        a: "Sim. Combinamos o acompanhamento após a publicação para correções, melhorias e novas funcionalidades.",
      },
    ],
    related: [
      { label: "Desenvolvimento Next.js e React", href: "/desenvolvimento-nextjs-react" },
      { label: "UI/UX design", href: "/ui-ux-design" },
      { label: "Criação de loja virtual", href: "/criacao-de-loja-virtual" },
      { label: "Sobre a Ágave Lab", href: "/sobre" },
    ],
  },
  {
    path: "/criacao-de-loja-virtual",
    metaTitle: "Criação de Loja Virtual e E-commerce Sob Medida | Ágave Lab",
    metaDescription:
      "Criação de loja virtual rápida e otimizada para vender pela internet: catálogo, carrinho, pagamentos e integração com WhatsApp. Orçamento sob medida.",
    h1: "Criação de loja virtual",
    intro:
      "Venda pela internet com uma loja virtual rápida, bonita e fácil de comprar pelo celular. Criamos e-commerces e catálogos online sob medida para o seu tipo de produto e de cliente.",
    breadcrumbName: "Loja virtual",
    serviceName: "Criação de loja virtual",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um orçamento de loja virtual.",
    keywords: {
      primary: "criação de loja virtual",
      secondary: [
        "criar e-commerce",
        "loja online",
        "catálogo online com WhatsApp",
        "site para vender produtos",
      ],
    },
    sections: [
      {
        title: "Uma loja pensada para vender",
        blocks: [
          {
            type: "p",
            text: "Em uma loja virtual, cada detalhe interfere na venda: a velocidade das páginas de produto, a clareza das fotos e preços, a facilidade do carrinho e a confiança no pagamento. Por isso, desenhamos a experiência de compra junto com você, a partir do comportamento do seu cliente.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Catálogo e vitrine",
                text: "Categorias, filtros, busca e páginas de produto com fotos otimizadas e variações (tamanho, cor, modelo).",
              },
              {
                title: "Carrinho e checkout",
                text: "Fluxo de compra curto, com integração a meios de pagamento como Pix, cartão e boleto.",
              },
              {
                title: "Pedido pelo WhatsApp",
                text: "Para quem prefere fechar a venda na conversa: catálogo online que envia o pedido pronto para o WhatsApp.",
              },
              {
                title: "SEO para produtos",
                text: "Páginas de produto e categoria com dados estruturados para aparecerem melhor no Google.",
              },
            ],
          },
        ],
      },
      {
        title: "Loja própria ou plataforma pronta?",
        blocks: [
          {
            type: "p",
            text: "Plataformas prontas são ótimas para começar, mas cobram mensalidade e comissão e limitam o visual. Uma loja sob medida dá liberdade total de layout, desempenho superior e integração com os sistemas que você já usa. Na conversa inicial, indicamos o caminho que faz mais sentido para o seu momento, mesmo que seja uma solução mais simples.",
          },
          {
            type: "p",
            text: "O orçamento é feito sob medida, conforme quantidade de produtos, integrações e funcionalidades. Projetos digitais na Ágave Lab começam **a partir de R$ 899**.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quais formas de pagamento a loja aceita?",
        a: "Integramos com gateways de pagamento que aceitam Pix, cartão de crédito e boleto. A escolha do gateway é feita com você, conforme taxas e necessidades.",
      },
      {
        q: "Eu mesmo consigo cadastrar os produtos?",
        a: "Sim. A loja tem um painel para cadastrar produtos, preços, estoque e fotos sem precisar de programação.",
      },
      {
        q: "Dá para vender pelo WhatsApp em vez de checkout?",
        a: "Sim. Para muitos negócios, um catálogo online que envia o pedido montado para o WhatsApp é a solução mais simples e eficiente.",
      },
    ],
    related: [
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
      { label: "Sites para restaurantes", href: "/sites-para/restaurantes" },
      { label: "Otimização de velocidade", href: "/otimizacao-de-velocidade-de-sites" },
    ],
  },
  {
    path: "/sites-multilingues",
    metaTitle: "Criação de Sites Multilíngues e Internacionais | Ágave Lab",
    metaDescription:
      "Sites em vários idiomas com SEO internacional: URLs por idioma, hreflang e detecção do país do visitante. Ideal para empresas que atendem fora do Brasil.",
    h1: "Criação de sites multilíngues",
    intro:
      "Se a sua empresa atende clientes de outros países, o site precisa falar a língua deles e aparecer no Google de cada país. Criamos sites multilíngues com tradução por idioma, SEO internacional e detecção automática do país do visitante.",
    breadcrumbName: "Sites multilíngues",
    serviceName: "Criação de site multilíngue",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um orçamento de site multilíngue.",
    keywords: {
      primary: "site multilíngue",
      secondary: [
        "site em vários idiomas",
        "site em inglês e espanhol",
        "SEO internacional",
        "hreflang",
      ],
    },
    sections: [
      {
        title: "Não é só traduzir os textos",
        blocks: [
          {
            type: "p",
            text: "Um site multilíngue bem feito tem uma URL própria para cada idioma (por exemplo, /en e /es), indica ao Google qual versão mostrar em cada país com as marcações **hreflang** e adapta datas, moedas e mensagens. Assim, cada versão pode ranquear nas buscas do seu idioma.",
          },
          {
            type: "list",
            items: [
              "Uma URL indexável por idioma, com títulos e descrições traduzidos.",
              "Marcações hreflang e x-default para o Google entender as versões.",
              "Detecção do país ou do idioma do navegador para abrir a versão certa, sem bloquear os robôs de busca.",
              "Seletor de idioma sempre visível para o visitante trocar quando quiser.",
              "Mensagens de WhatsApp e formulários no idioma do visitante.",
            ],
          },
        ],
      },
      {
        title: "Na prática, como este site",
        blocks: [
          {
            type: "p",
            text: "O site da Ágave Lab funciona exatamente assim: está disponível em português, inglês, espanhol, francês e alemão, abre no idioma do país de quem acessa e mantém cada versão acessível para o Google. É a mesma estrutura que aplicamos nos projetos de clientes.",
          },
          {
            type: "p",
            text: "Atendemos empresas de turismo, exportação, profissionais que atendem brasileiros no exterior e negócios que querem vender para outros países. O orçamento depende da quantidade de idiomas e páginas; projetos começam **a partir de R$ 899**.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês fazem a tradução dos textos?",
        a: "Podemos preparar as traduções e revisá-las com você. Para conteúdos técnicos ou jurídicos, recomendamos a revisão de um tradutor nativo da sua área.",
      },
      {
        q: "O Google vai indexar todas as versões?",
        a: "Sim. Cada idioma tem a sua URL, e os robôs de busca acessam todas as versões sem redirecionamento forçado.",
      },
      {
        q: "Dá para adicionar um idioma depois?",
        a: "Sim. A estrutura é preparada para receber novos idiomas sem refazer o site.",
      },
    ],
    related: [
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
      { label: "Desenvolvimento Next.js e React", href: "/desenvolvimento-nextjs-react" },
      { label: "Otimização de velocidade", href: "/otimizacao-de-velocidade-de-sites" },
    ],
  },
  {
    path: "/redesign-de-sites",
    metaTitle: "Redesign de Sites: Modernize seu Site Antigo | Ágave Lab",
    metaDescription:
      "Redesign de sites lentos ou desatualizados: novo visual, mais velocidade e melhor posicionamento no Google, sem perder o que já funciona. Peça orçamento.",
    h1: "Redesign de sites",
    intro:
      "Seu site está lento, com visual ultrapassado ou não funciona bem no celular? No redesign, reconstruímos a experiência e a tecnologia preservando o que já gera resultado, como as páginas que aparecem no Google.",
    breadcrumbName: "Redesign de sites",
    serviceName: "Redesign de site",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um orçamento para refazer o meu site.",
    keywords: {
      primary: "redesign de site",
      secondary: [
        "refazer site",
        "modernizar site",
        "site antigo lento",
        "migração de WordPress para Next.js",
      ],
    },
    sections: [
      {
        title: "Sinais de que é hora de refazer o site",
        blocks: [
          {
            type: "list",
            items: [
              "O site demora para abrir, principalmente no celular.",
              "O visual não representa mais o nível da sua empresa.",
              "É difícil encontrar informações ou o botão de contato.",
              "O site não aparece no Google para os serviços que você oferece.",
              "Cada atualização depende de plugins, gambiarras ou de alguém que não responde mais.",
            ],
          },
        ],
      },
      {
        title: "Redesign sem perder o que funciona",
        blocks: [
          {
            type: "p",
            text: "Antes de mudar qualquer coisa, analisamos o site atual: páginas mais visitadas, termos que já trazem visitas do Google e pontos onde os visitantes desistem. Com isso, o novo site mantém os endereços importantes (ou os redireciona corretamente com **redirecionamentos 301**) e melhora o que estava travando os resultados.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Novo visual",
                text: "Interface atual, alinhada à marca e pensada para conversão. Veja nosso trabalho de [UI/UX design](/ui-ux-design).",
              },
              {
                title: "Nova tecnologia",
                text: "Migração para Next.js, com páginas muito mais rápidas. Comparamos as opções em [Next.js ou WordPress](/blog/nextjs-vs-wordpress).",
              },
              {
                title: "SEO preservado",
                text: "Mapeamento de URLs, redirecionamentos e revisão de títulos, descrições e conteúdo.",
              },
              {
                title: "Conteúdo revisado",
                text: "Textos mais claros e objetivos, com as informações que o cliente procura.",
              },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vou perder o posicionamento no Google ao trocar o site?",
        a: "Não, se a migração for bem feita. Mantemos ou redirecionamos as URLs que já recebem visitas e preservamos o conteúdo relevante.",
      },
      {
        q: "Meu site é em WordPress. Vocês conseguem refazer?",
        a: "Sim. Podemos migrar o conteúdo para um novo site em Next.js, mais rápido e seguro, ou indicar outro caminho se fizer mais sentido.",
      },
      {
        q: "Quanto custa o redesign?",
        a: "Depende do tamanho do site atual e do que vai mudar. Projetos começam a partir de R$ 899, sob orçamento.",
      },
    ],
    related: [
      { label: "Otimização de velocidade", href: "/otimizacao-de-velocidade-de-sites" },
      { label: "UI/UX design", href: "/ui-ux-design" },
      { label: "Criação de sites institucionais", href: "/criacao-de-sites-institucionais" },
      { label: "Next.js ou WordPress?", href: "/blog/nextjs-vs-wordpress" },
    ],
  },
  {
    path: "/ui-ux-design",
    metaTitle: "UI/UX Design para Sites e Sistemas Web | Ágave Lab",
    metaDescription:
      "UI/UX design para sites, landing pages e sistemas web: interfaces bonitas, fáceis de usar e feitas para converter. Design e código no mesmo time.",
    h1: "UI/UX design para sites e sistemas",
    intro:
      "Design não é só deixar bonito: é fazer o visitante entender, confiar e agir. Criamos interfaces (UI) e experiências (UX) para sites, landing pages e sistemas web, e desenvolvemos o que desenhamos.",
    breadcrumbName: "UI/UX design",
    serviceName: "UI/UX design",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero conversar sobre um projeto de UI/UX design.",
    keywords: {
      primary: "UI/UX design",
      secondary: [
        "design de interface",
        "design de site",
        "experiência do usuário",
        "design para sistemas web",
      ],
    },
    sections: [
      {
        title: "Experiência que gera resultado",
        blocks: [
          {
            type: "p",
            text: "Uma boa experiência reduz dúvidas, encurta o caminho até o contato e transmite profissionalismo. Trabalhamos a hierarquia das informações, a leitura no celular, a clareza dos botões e os detalhes de animação que tornam a navegação agradável.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Arquitetura da informação",
                text: "Organização das páginas e do conteúdo a partir do que o seu cliente procura.",
              },
              {
                title: "Interface visual",
                text: "Tipografia, cores, ícones e componentes alinhados à identidade da marca.",
              },
              {
                title: "Microinterações",
                text: "Animações leves de entrada, hover e rolagem que guiam a atenção sem pesar o site.",
              },
              {
                title: "Acessibilidade",
                text: "Contraste, tamanhos de toque, textos alternativos e respeito à preferência por menos movimento.",
              },
            ],
          },
        ],
      },
      {
        title: "Do layout ao código, sem ruído",
        blocks: [
          {
            type: "p",
            text: "Como desenhamos e programamos no mesmo time, o que você aprova no design é o que vai para o ar, com a mesma fidelidade e sem perda de desempenho. Isso vale para um [site institucional](/criacao-de-sites-institucionais), uma [landing page](/criacao-de-landing-pages) ou um [sistema web](/desenvolvimento-de-sistemas-web).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês fazem só o design, sem desenvolvimento?",
        a: "O nosso foco é entregar o projeto completo, do design ao site no ar. Para demandas apenas de design, conversamos caso a caso.",
      },
      {
        q: "Preciso ter identidade visual pronta?",
        a: "Ajuda, mas não é obrigatório. Trabalhamos a partir do logo e das cores que você já usa e propomos o restante da linguagem visual.",
      },
    ],
    related: [
      { label: "Redesign de sites", href: "/redesign-de-sites" },
      { label: "Criação de landing pages", href: "/criacao-de-landing-pages" },
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
    ],
  },
  {
    path: "/otimizacao-de-velocidade-de-sites",
    metaTitle: "Otimização de Velocidade de Sites | Ágave Lab",
    metaDescription:
      "Site lento perde clientes e posições no Google. Otimizamos velocidade, Core Web Vitals e PageSpeed com melhorias de imagens, código e carregamento.",
    h1: "Otimização de velocidade de sites",
    intro:
      "Um site lento faz o visitante desistir antes de ver a sua oferta e ainda perde pontos no Google. Analisamos o seu site, corrigimos o que pesa no carregamento e melhoramos os Core Web Vitals.",
    breadcrumbName: "Otimização de velocidade",
    serviceName: "Otimização de velocidade de site",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero deixar o meu site mais rápido.",
    keywords: {
      primary: "otimização de velocidade de site",
      secondary: [
        "site lento",
        "Core Web Vitals",
        "melhorar PageSpeed",
        "LCP, CLS e INP",
      ],
    },
    sections: [
      {
        title: "Por que a velocidade importa",
        blocks: [
          {
            type: "p",
            text: "A maior parte das visitas vem do celular, muitas vezes em redes móveis. Se a página demora, o visitante volta para o Google e clica no concorrente. Além disso, o Google usa os **Core Web Vitals** como um dos sinais de experiência da página.",
          },
          {
            type: "cards",
            items: [
              {
                title: "LCP",
                text: "Tempo até o maior elemento da tela (geralmente o título ou a imagem principal) aparecer. A meta é ficar abaixo de 2,5 segundos.",
              },
              {
                title: "CLS",
                text: "Estabilidade visual: elementos que pulam enquanto a página carrega. A meta é ficar abaixo de 0,1.",
              },
              {
                title: "INP",
                text: "Rapidez com que a página responde a cliques e toques. A meta é ficar abaixo de 200 milissegundos.",
              },
              {
                title: "Peso da página",
                text: "Imagens, vídeos, fontes e scripts que o visitante precisa baixar antes de usar o site.",
              },
            ],
          },
        ],
      },
      {
        title: "O que fazemos na otimização",
        blocks: [
          {
            type: "list",
            items: [
              "Diagnóstico com Lighthouse, PageSpeed Insights e dados reais de uso.",
              "Compressão e redimensionamento de imagens e vídeos para o tamanho em que aparecem.",
              "Formatos modernos (WebP e AVIF) e carregamento sob demanda.",
              "Redução de JavaScript, remoção de scripts e plugins desnecessários.",
              "Fontes otimizadas e conteúdo principal visível antes do JavaScript carregar.",
              "Cache e entrega por CDN.",
            ],
          },
          {
            type: "p",
            text: "Em sites muito antigos ou com muitos plugins, às vezes a melhor solução é um [redesign](/redesign-de-sites) em uma tecnologia mais leve, como o [Next.js](/desenvolvimento-nextjs-react). Avaliamos isso com você no diagnóstico.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vocês garantem nota 100 no PageSpeed?",
        a: "Não prometemos uma nota específica, porque ela depende da hospedagem, de scripts de terceiros e do conteúdo. O compromisso é melhorar as métricas que afetam o visitante e o Google e mostrar o antes e depois.",
      },
      {
        q: "Funciona em sites WordPress?",
        a: "Sim, é possível otimizar sites WordPress. Quando o tema ou os plugins limitam muito o resultado, apresentamos a alternativa de migração.",
      },
    ],
    related: [
      { label: "Redesign de sites", href: "/redesign-de-sites" },
      { label: "Desenvolvimento Next.js e React", href: "/desenvolvimento-nextjs-react" },
      { label: "Next.js ou WordPress?", href: "/blog/nextjs-vs-wordpress" },
    ],
  },
  {
    path: "/desenvolvimento-nextjs-react",
    metaTitle: "Desenvolvimento de Sites em Next.js e React | Ágave Lab",
    metaDescription:
      "Agência de desenvolvimento Next.js e React no Brasil: sites, landing pages e sistemas rápidos, seguros e otimizados para SEO. Atendimento em todo o país.",
    h1: "Desenvolvimento de sites em Next.js e React",
    intro:
      "Next.js é o framework de React usado por empresas que precisam de sites rápidos, seguros e bem posicionados no Google. Todos os projetos da Ágave Lab são desenvolvidos com essa tecnologia.",
    breadcrumbName: "Next.js e React",
    serviceName: "Desenvolvimento Next.js e React",
    whatsappMessage:
      "Olá! Vim pelo site da Ágave Lab e quero um projeto em Next.js.",
    keywords: {
      primary: "desenvolvimento Next.js",
      secondary: [
        "agência Next.js",
        "desenvolvedor React",
        "site em Next.js",
        "Next.js para SEO",
      ],
    },
    sections: [
      {
        title: "Por que escolhemos Next.js",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Velocidade",
                text: "Páginas geradas no servidor ou pré-renderizadas, que chegam prontas ao navegador e abrem rápido.",
              },
              {
                title: "SEO",
                text: "O conteúdo vem no HTML, com metadados, sitemap e dados estruturados controlados página a página.",
              },
              {
                title: "Segurança",
                text: "Sem painel exposto, sem plugins de terceiros desatualizados: muito menos portas de ataque do que um CMS tradicional.",
              },
              {
                title: "Escalabilidade",
                text: "O mesmo projeto cresce de um site simples para um sistema completo, com login, painel e integrações.",
              },
            ],
          },
        ],
      },
      {
        title: "Nossa stack",
        blocks: [
          {
            type: "list",
            items: [
              "**Next.js e React** para a interface e as páginas.",
              "**TypeScript** para um código mais seguro e fácil de manter.",
              "**Tailwind CSS** e animações leves para um visual moderno sem pesar o site.",
              "Hospedagem em infraestrutura de borda (como a Vercel), com CDN e HTTPS.",
              "Integrações com APIs, bancos de dados, pagamentos e ferramentas de marketing.",
            ],
          },
          {
            type: "p",
            text: "Se você está em dúvida entre Next.js e WordPress, preparamos um comparativo honesto no artigo [Next.js ou WordPress: qual escolher](/blog/nextjs-vs-wordpress).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Preciso entender de programação para ter um site em Next.js?",
        a: "Não. Cuidamos da parte técnica, e, se você precisar editar conteúdos, o projeto pode incluir um painel simples para isso.",
      },
      {
        q: "Vocês assumem projetos Next.js de outros desenvolvedores?",
        a: "Sim. Avaliamos o código existente e propomos correções, melhorias de desempenho ou novas funcionalidades.",
      },
    ],
    related: [
      { label: "Desenvolvimento de sistemas web", href: "/desenvolvimento-de-sistemas-web" },
      { label: "Otimização de velocidade", href: "/otimizacao-de-velocidade-de-sites" },
      { label: "Sites multilíngues", href: "/sites-multilingues" },
      { label: "Portfólio", href: "/portfolio" },
    ],
  },
];
