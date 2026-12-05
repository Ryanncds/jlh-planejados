export interface NavItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
  orientation?: "landscape" | "portrait";
}

export interface HeroSlide {
  id: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
}

export interface MobileHeroSlide extends HeroSlide {
  mobileObjectPosition: string;
  thumbObjectPosition?: string;
}

export const mobileHeroSlides: MobileHeroSlide[] = [
  {
    id: "mobile-cozinha-contemporanea",
    label: "Cozinha Contemporânea",
    src: "/images/projetos/cozinhatop-v2.webp",
    alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
    objectPosition: "52% 46%",
    mobileObjectPosition: "52% 46%",
    thumbObjectPosition: "52% 46%",
  },
  {
    id: "mobile-area-gourmet",
    label: "Área Gourmet",
    src: "/images/projetos/area-gourmet-ilha-v2.webp",
    alt: "Área gourmet e cozinha planejada com ilha em mármore, ripado amadeirado, forro ripado e armários sob medida executados pela JLH Planejados",
    objectPosition: "54% 52%",
    mobileObjectPosition: "54% 52%",
    thumbObjectPosition: "52% 52%",
  },
  {
    id: "mobile-living-arcos",
    label: "Living & Arcos",
    src: "/images/projetos/living-painel-v2.jpg",
    alt: "Estante sob medida com arco usinado, lustre dourado e armários inferiores em cinza-oliva executados pela JLH Planejados",
    objectPosition: "52% 48%",
    mobileObjectPosition: "52% 48%",
    thumbObjectPosition: "52% 48%",
  },
  {
    id: "mobile-mezanino",
    label: "Mezanino Sob Medida",
    src: "/images/projetos/quarto-infantil-mezanino-v2.webp",
    alt: "Mezanino infantil sob medida em madeira natural e grafite com escada estruturada e guarda-corpo executados pela JLH Planejados",
    objectPosition: "48% 42%",
    mobileObjectPosition: "48% 42%",
    thumbObjectPosition: "50% 40%",
  },
];

export type EnvironmentCategory =
  | "cozinhas"
  | "social"
  | "dormitorios"
  | "banheiros"
  | "comercial";

export interface EnvironmentItem {
  slug: string;
  shortLabel: string;
  category: EnvironmentCategory;
  title: string;
  description: string;
  specs: string[];
  media: MediaAsset;
}

export interface ProcessStep {
  number: "01" | "02" | "03" | "04";
  title: string;
  deliverable: string;
  description: string;
  media: MediaAsset;
  mediaCaption: string;
}

export interface EssencePillar {
  title: string;
  description: string;
  details: string[];
}

export interface SocialChannel {
  label: "Instagram" | "Facebook" | "Google";
  url: string;
}

export interface GoogleRating {
  score: string;
  label: string;
  url: string;
}

export const jlhContent = {
  brand: {
    name: "JLH Planejados",
    shortName: "JLH PLANEJADOS",
    region: "Jundiaí e região",
    tagline: "Marcenaria de móveis sob medida",
    logo: {
      src: "/images/imagem_2026-12-04_001420710.png",
      alt: "JLH Planejados — Marcenaria de móveis sob medida",
      width: 475,
      height: 475,
    },
  },

  guarantees: {
    warrantyLabel: "5+ anos de garantia",
    warrantySummary:
      "Mais de 5 anos de garantia estrutural e de acabamento na marcenaria executada pela JLH.",
    afterSalesLabel: "Pós-venda dedicado",
    afterSalesSummary:
      "Acompanhamento direto com a própria marcenaria após a montagem — regulagens de ferragens, ajustes e suporte quando precisar.",
  },

  navigation: {
    items: [
      { label: "Sobre", href: "#sobre" },
      { label: "Ambientes", href: "#ambientes" },
      { label: "Materiais", href: "#materiais" },
      { label: "Processo", href: "#processo" },
      { label: "Garantia", href: "#garantia" },
      { label: "Contato", href: "#contato" },
    ] satisfies NavItem[],
    cta: {
      label: "Solicitar orçamento",
      href: "https://wa.me/5511995562828",
    },
  },

  hero: {
    title: "Móveis planejados para viver cada ambiente.",
    titlePrefix: "Móveis planejados para",
    titleAccent: "viver cada ambiente.",
    titleLines: ["Móveis planejados", "para viver", "cada ambiente."],
    description:
      "Fabricação própria em Campo Limpo Paulista para Jundiaí e região — cozinhas, áreas gourmet, closets e painéis executados sob medida.",
    mobileDescription:
      "Cozinhas, áreas gourmet, closets e painéis sob medida em Jundiaí e região.",
    primaryCta: {
      label: "Solicitar orçamento",
      href: "https://wa.me/5511995562828",
    },
    secondaryCta: {
      label: "Conhecer projetos",
      href: "#ambientes",
    },
    slides: [
      {
        id: "area-gourmet",
        label: "Área Gourmet",
        src: "/images/projetos/area-gourmet-ilha-v2.webp",
        alt: "Área gourmet e cozinha planejada com ilha em mármore, ripado amadeirado, forro ripado e armários sob medida executados pela JLH Planejados",
        objectPosition: "52% 44%",
      },
      {
        id: "home-theater",
        label: "Home Theater",
        src: "/images/projetos/home-theater-ripado.webp",
        alt: "Painel ripado do piso ao teto sob medida com iluminação integrada executado pela JLH Planejados",
        objectPosition: "50% 46%",
      },
      {
        id: "cozinha-grafite",
        label: "Cozinha em L",
        src: "/images/projetos/cozinha-grafite-v2.webp",
        alt: "Cozinha planejada em L com armários cinza, puxadores cava escuros e torre quente executados pela JLH Planejados",
        objectPosition: "48% 54%",
      },
      {
        id: "living-arcos",
        label: "Living & Arcos",
        src: "/images/projetos/living-painel-v2.jpg",
        alt: "Estante e painel sob medida com arcos usinados, sanca e armários inferiores em cinza-oliva",
        objectPosition: "52% 48%",
      },
    ] satisfies HeroSlide[],
    mobileHeroSlides,
    mobileSlides: mobileHeroSlides,
    authorityLine: "5,0 ★ · Avaliações reais no Google",
    media: {
      src: "/images/projetos/area-gourmet-ilha-v2.webp",
      alt: "Área gourmet e cozinha planejada com ilha em mármore, ripado amadeirado, forro ripado e armários sob medida executados pela JLH Planejados",
      objectPosition: "43% 42%",
      orientation: "landscape",
    } satisfies MediaAsset,
    focalPoint: { x: 0.43, y: 0.42 },
    credential: {
      url: "https://share.google/MZqWVpwAw3DFddNez",
    },
  },

  essence: {
    id: "sobre",
    title: "Cada móvel nasce das medidas reais do seu espaço.",
    summary:
      "Marcenaria própria em Campo Limpo Paulista atendendo Jundiaí e região — cada projeto nasce das medidas reais da sua obra.",
    studioMedia: {
      src: "/images/projetos/cozinha-provencal-v2.webp",
      alt: "Armários planejados provençais com cristaleiras e acabamento sob medida executados pela JLH Planejados",
      objectPosition: "45% 42%",
      orientation: "landscape",
    } satisfies MediaAsset,
    mosaicMedia: [
      {
        src: "/images/projetos/cozinha-provencal-v2.webp",
        alt: "Armários planejados provençais com cristaleiras executados pela JLH Planejados",
        objectPosition: "45% 42%",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/cozinhatop-v2.webp",
        alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
        objectPosition: "52% 50%",
        orientation: "portrait",
      },
      {
        src: "/images/projetos/foto10-v2.webp",
        alt: "Cabeceira planejada com iluminação LED embutida, prateleira geométrica suspensa e criado-mudo bicolor executados pela JLH Planejados",
        objectPosition: "50% 44%",
        orientation: "portrait",
      },
      {
        src: "/images/projetos/foto12-v2.webp",
        alt: "Gabinete provençal branco sob medida com portas almofadadas, três gavetas e puxadores pretos executado pela JLH Planejados",
        objectPosition: "62% 52%",
        orientation: "landscape",
      },
    ] satisfies MediaAsset[],
    pillars: [
      {
        title: "Conferência técnica no local",
        description:
          "Levantamento direto de prumo, esquadro, pontos hidráulicos, elétricos e circulações antes do detalhamento.",
        details: [
          "Levantamento presencial de prumo, esquadro e níveis reais",
          "Mapeamento de pontos hidráulicos, gás e infraestrutura elétrica",
          "Estudo das circulações e vãos de abertura antes do corte",
        ],
      },
      {
        title: "Modulação e ferragens sob medida",
        description:
          "Divisões internas, aberturas e acabamentos especificados conforme a função real de cada compartimento.",
        details: [
          "Divisões internas dimensionadas para a rotina de cada morador",
          "Puxadores cava, perfis e acabamentos validados no estudo 3D",
          "Ferragens e corrediças especificadas para uso contínuo",
        ],
      },
      {
        title: "Montagem limpa e alinhada",
        description:
          "Regulagem fina de frentes, folgas uniformes e acabamento preciso durante a instalação no ambiente.",
        details: [
          "Instalação executada pela equipe própria da marcenaria",
          "Regulagem fina de frentes, dobradiças e folgas uniformes",
          "Limpeza final e conferência completa ambiente por ambiente",
        ],
      },
    ] satisfies EssencePillar[],
  },

  environments: {
    id: "ambientes",
    title: "Ambientes feitos sob medida.",
    description:
      "Cozinhas, áreas gourmet, closets, salas e projetos comerciais executados para encaixar sem improviso.",
    categories: [
      { id: "todos", label: "Todos" },
      { id: "cozinhas", label: "Cozinhas" },
      { id: "social", label: "Living" },
      { id: "dormitorios", label: "Dormitórios" },
      { id: "banheiros", label: "Banheiros" },
      { id: "comercial", label: "Comercial" },
    ] as const,
    items: [
      {
        slug: "areas-gourmet-ilhas",
        shortLabel: "Área Gourmet",
        category: "cozinhas",
        title: "Áreas gourmet e cozinhas com ilha",
        description:
          "Ilhas em pedra, painéis ripados amadeirados, forros integrados e armários superiores pensados para integrar cozinha e área de convivência.",
        specs: [
          "Integração de ripado amadeirado e bancadas em pedra",
          "Aproveitamento de pé-direito com armários superiores",
        ],
        media: {
          src: "/images/projetos/area-gourmet-ilha-v2.webp",
          alt: "Área gourmet e cozinha planejada com ilha central em mármore, ripado em madeira e armários cinza executados pela JLH Planejados",
          objectPosition: "43% 42%",
          orientation: "landscape",
        },
      },
      {
        slug: "cozinha-contemporanea",
        shortLabel: "Cozinha LED",
        category: "cozinhas",
        title: "Cozinha contemporânea com LED",
        description:
          "Armários superiores claros com iluminação LED quente embutida, torre para refrigerador, forno embutido e gavetões foscos com puxador cava contínuo.",
        specs: [
          "Iluminação LED indireta integrada sob os aéreos",
          "Gavetões reforçados com perfil cava e encaixe sob medida dos eletros",
        ],
        media: {
          src: "/images/projetos/cozinhatop-v2.webp",
          alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
          objectPosition: "52% 50%",
          orientation: "portrait",
        },
      },
      {
        slug: "dormitorio-grafite",
        shortLabel: "Dormitório Grafite",
        category: "dormitorios",
        title: "Dormitório completo em grafite",
        description:
          "Roupeiro do piso ao teto com portas de correr, nichos laterais, aéreos superiores, cama e criado integrados no mesmo acabamento fosco.",
        specs: [
          "Portas de correr alinhadas com sistema de amortecimento",
          "Armários aéreos, nichos abertos e gaveteiro sob medida",
        ],
        media: {
          src: "/images/projetos/foto9-v2.webp",
          alt: "Dormitório completo sob medida em MDF grafite fosco com roupeiro de portas de correr, armários aéreos e cama integrada executados pela JLH Planejados",
          objectPosition: "52% 56%",
          orientation: "portrait",
        },
      },
      {
        slug: "cozinhas-planejadas",
        shortLabel: "Cozinha em L",
        category: "cozinhas",
        title: "Cozinhas planejadas em L",
        description:
          "Torres quentes para micro-ondas e forno embutido, puxadores tipo cava escuros e modulação desenhada para o uso diário.",
        specs: [
          "Torre quente dimensionada para eletrodomésticos embutidos",
          "Gaveteiros e frentes com perfil cava contínuo",
        ],
        media: {
          src: "/images/projetos/cozinha-grafite-v2.webp",
          alt: "Cozinha planejada em L com armários cinza, puxadores cava escuros, torre quente e nicho para refrigerador",
          objectPosition: "64% 48%",
          orientation: "landscape",
        },
      },
      {
        slug: "living-estantes-arcos",
        shortLabel: "Living",
        category: "social",
        title: "Living, estantes e arcos",
        description:
          "Estantes contínuas, arcos usinados, sancas integradas e armários inferiores projetados sob medida para a área social.",
        specs: [
          "Usinagem sob medida em arcos e molduras superiores",
          "Continuidade visual entre salas e acessos",
        ],
        media: {
          src: "/images/projetos/living-painel-v2.jpg",
          alt: "Estante e painel sob medida com arcos usinados, sanca e armários inferiores em cinza-oliva",
          objectPosition: "64% 50%",
          orientation: "landscape",
        },
      },
      {
        slug: "banheiro-provencal",
        shortLabel: "Banheiro Provençal",
        category: "banheiros",
        title: "Banheiros e gabinetes provençais",
        description:
          "Gabinetes sob medida com portas almofadadas, gavetões estruturados e ferragens resistentes à umidade para banheiros e lavabos.",
        specs: [
          "Frentes usinadas em perfil provençal com puxadores escuros",
          "Modulação adaptada aos pontos hidráulicos existentes",
        ],
        media: {
          src: "/images/projetos/foto12-v2.webp",
          alt: "Gabinete provençal branco sob medida com portas almofadadas, três gavetas e puxadores pretos executado pela JLH Planejados",
          objectPosition: "62% 52%",
          orientation: "landscape",
        },
      },
      {
        slug: "cozinha-bicolor-l",
        shortLabel: "Cozinha Bicolor",
        category: "cozinhas",
        title: "Cozinha bicolor em L",
        description:
          "Composição em L com moldura grafite, portas claras, nicho sob medida para geladeira e forno embutido sob bancada escura.",
        specs: [
          "Aproveitamento de canto em L com torre de refrigerador",
          "Frentes bicolores com gaveteiro e forno embutido",
        ],
        media: {
          src: "/images/projetos/cozinha-v2.webp",
          alt: "Cozinha bicolor planejada em L com moldura grafite, nicho para refrigerador e forno embutido executada pela JLH Planejados",
          objectPosition: "50% 50%",
          orientation: "landscape",
        },
      },
      {
        slug: "roupeiro-nicho-ar",
        shortLabel: "Closet Nicho",
        category: "dormitorios",
        title: "Closet com nicho técnico integrado",
        description:
          "Roupeiro piso-teto em acabamento neutro fosco com puxadores cava verticais, cômoda de apoio e nicho recortado sob medida para ar-condicionado.",
        specs: [
          "Portas do piso ao teto com puxadores cava usinados",
          "Nicho superior integrado para ar-condicionado sem interferir na estética",
        ],
        media: {
          src: "/images/projetos/closet-v2.webp",
          alt: "Closet piso-teto em acabamento neutro fosco com puxadores cava verticais, cômoda e nicho embutido para ar-condicionado executado pela JLH Planejados",
          objectPosition: "50% 44%",
          orientation: "portrait",
        },
      },
      {
        slug: "dormitorios-closets",
        shortLabel: "Closet",
        category: "dormitorios",
        title: "Dormitórios e closets",
        description:
          "Roupeiros, cabeceiras, sapateiras e módulos internos desenhados de acordo com o dia a dia e as medidas do quarto.",
        specs: [
          "Divisão interna dimensionada por categoria de uso",
          "Sistemas de abrir, correr ou closet aberto",
        ],
        media: {
          src: "/images/projetos/dormitorio-closet-v2.jpg",
          alt: "Closet aberto sob medida branco com cabideiros, prateleiras e gaveteiros em ambiente com piso amadeirado",
          objectPosition: "48% 50%",
          orientation: "portrait",
        },
      },
      {
        slug: "dormitorio-cabeceira-led",
        shortLabel: "Cabeceira LED",
        category: "dormitorios",
        title: "Cabeceira iluminada e nichos",
        description:
          "Cabeceira em amadeirado claro com fita de LED quente embutida, nicho geométrico suspenso e criado-mudo com rodízios.",
        specs: [
          "Iluminação LED indireta integrada à marcenaria da cabeceira",
          "Prateleira suspensa e gaveteiro auxiliar sob medida",
        ],
        media: {
          src: "/images/projetos/foto10-v2.webp",
          alt: "Cabeceira planejada com iluminação LED embutida, prateleira geométrica suspensa e criado-mudo bicolor executados pela JLH Planejados",
          objectPosition: "50% 48%",
          orientation: "portrait",
        },
      },
      {
        slug: "quarto-infantil-mezanino",
        shortLabel: "Infantil",
        category: "dormitorios",
        title: "Mezanino e dormitório infantil",
        description:
          "Estruturas sob medida em madeira natural e laca com escada funcional, guarda-corpo com rede e área lúdica integrada.",
        specs: [
          "Escada estruturada e mezanino dimensionado ao pé-direito",
          "Acabamento seguro com guarda-corpo e nichos inferiores",
        ],
        media: {
          src: "/images/projetos/quarto-infantil-mezanino-v2.webp",
          alt: "Mezanino infantil sob medida em madeira e grafite com escada, rede de proteção e escorregador executados pela JLH Planejados",
          objectPosition: "42% 38%",
          orientation: "portrait",
        },
      },
      {
        slug: "comercial-quiosques",
        shortLabel: "Comercial",
        category: "comercial",
        title: "Marcenaria comercial e quiosques",
        description:
          "Quiosques, balcões de atendimento e mobiliário corporativo produzidos com precisão para circulação intensa e identidade visual própria.",
        specs: [
          "Estrutura reforçada e balcões com iluminação integrada",
          "Execução fiel às normas e vãos de áreas comerciais",
        ],
        media: {
          src: "/images/projetos/quiosque-comercial.webp",
          alt: "Quiosque comercial em aeroporto com marcenaria amadeirada, balcão iluminado e mesas executadas pela JLH Planejados",
          objectPosition: "48% 52%",
          orientation: "landscape",
        },
      },
    ] satisfies EnvironmentItem[],
  },

  process: {
    id: "processo",
    title: "Da medição na obra à entrega conferida.",
    description:
      "Quatro etapas reais executadas pela nossa equipe para garantir fidelidade entre o projeto aprovado e o ambiente instalado.",
    steps: [
      {
        number: "01",
        title: "Medição técnica",
        deliverable: "Vistoria presencial",
        description:
          "Vistoria presencial para aferição de medidas exatas, níveis, pontos hidráulicos, gás e infraestrutura elétrica.",
        media: {
          src: "/images/projetos/area-gourmet-ilha-v2.webp",
          alt: "Área gourmet e cozinha planejada ajustada aos pontos elétricos, hidráulicos, coifa e forro da obra",
          objectPosition: "52% 46%",
          orientation: "landscape",
        },
        mediaCaption: "Medidas, níveis e pontos conferidos na obra",
      },
      {
        number: "02",
        title: "Projeto executivo",
        deliverable: "Detalhamento técnico",
        description:
          "Estudo 3D, detalhamento de modulação interna, vistas técnicas, definição de acabamentos e proposta orçamentária clara.",
        media: {
          src: "/images/projetos/quarto3-v2.webp",
          alt: "Estudo 3D executivo de dormitório sob medida com painel de TV, gaveteiros com rodízios, prateleiras iluminadas, bancada de estudos e roupeiro",
          objectPosition: "50% 50%",
          orientation: "landscape",
        },
        mediaCaption: "Estudo 3D executivo — modulação e vistas",
      },
      {
        number: "03",
        title: "Fabricação",
        deliverable: "Produção própria",
        description:
          "Corte, usinagem, furação e pré-conferência dimensional dos módulos na nossa marcenaria antes do envio à obra.",
        media: {
          src: "/images/projetos/producaoimagem.webp",
          alt: "Produção própria de módulos sob medida na oficina da JLH Planejados com frota própria em Campo Limpo Paulista",
          objectPosition: "52% 52%",
          orientation: "landscape",
        },
        mediaCaption: "Fabricação própria em Campo Limpo Paulista",
      },
      {
        number: "04",
        title: "Montagem e entrega",
        deliverable: "Instalação conferida",
        description:
          "Instalação cuidadosa com equipe própria, alinhamento fino de portas e gavetas e conferência completa ambiente por ambiente.",
        media: {
          src: "/images/projetos/living-painel-v2.jpg",
          alt: "Estante sob medida com arcos usinados e alinhamento fino de portas instalados pela JLH Planejados",
          objectPosition: "64% 50%",
          orientation: "landscape",
        },
        mediaCaption: "Entrega conferida ambiente por ambiente",
      },
    ] satisfies ProcessStep[],
  },

  contact: {
    id: "contato",
    title: "Vamos tirar seu projeto do papel?",
    description:
      "Envie sua planta, medidas ou conte qual ambiente deseja planejar. Atendemos Jundiaí, Campo Limpo Paulista e toda a região.",
    ctaLabel: "Solicitar orçamento",
    budgetBuilder: {
      environments: [
        "Cozinha",
        "Área Gourmet",
        "Dormitório / Closet",
        "Sala / Painel",
        "Banheiro",
        "Comercial",
        "Outros",
      ] as const,
      stages: [
        "Já tenho as medidas / planta",
        "Em reforma ou obra",
        "Ainda estou planejando",
      ] as const,
      ctaLabel: "Solicitar orçamento no WhatsApp",
    },
    serviceArea: "Atendimento em Jundiaí e região",
    whatsapp: "(11) 99556-2828",
    whatsappUrl: "https://wa.me/5511995562828",
    address:
      "R. das Américas, 60 - Vila Chacrinha (Botujuru), Campo Limpo Paulista - SP, CEP 13238-110",
    openingHours:
      "Segunda a sexta-feira, das 08:00 às 18:00 (sábado e domingo fechado)",
    googleRating: {
      score: "5,0",
      label: "5,0 ★ · Avaliações reais no Google",
      url: "https://share.google/MZqWVpwAw3DFddNez",
    } satisfies GoogleRating,
    socials: {
      instagram: {
        label: "Instagram",
        url: "https://www.instagram.com/jlhmarcenaria/",
      } satisfies SocialChannel,
      facebook: {
        label: "Facebook",
        url: "https://www.facebook.com/p/JLH-marcenaria-100043068985836/",
      } satisfies SocialChannel,
      google: {
        label: "Google",
        url: "https://share.google/MZqWVpwAw3DFddNez",
      } satisfies SocialChannel,
    },
  },
} as const;
