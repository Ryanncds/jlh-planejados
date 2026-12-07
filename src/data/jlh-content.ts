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

export type ProjectMediaSlide =
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      objectPosition?: string;
      orientation: "landscape" | "portrait";
    }
  | {
      type: "video";
      src: string;
      poster: string;
      alt: string;
      caption: string;
      orientation: "landscape" | "portrait";
    };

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
    id: "mobile-living-arcos",
    label: "Living & Arcos",
    src: "/images/projetos/living-painel-v2.jpg",
    alt: "Estante e painel sob medida com arcos usinados, lustre dourado, sanca e armários inferiores em cinza-oliva executados pela JLH Planejados",
    objectPosition: "54% 48%",
    mobileObjectPosition: "56% 46%",
    thumbObjectPosition: "54% 48%",
  },
  {
    id: "mobile-area-gourmet",
    label: "Área Gourmet",
    src: "/images/projetos/area-gourmet-ilha-v2.webp",
    alt: "Área gourmet e cozinha planejada com ilha em mármore, ripado amadeirado, forro ripado e armários sob medida executados pela JLH Planejados",
    objectPosition: "52% 44%",
    mobileObjectPosition: "50% 44%",
    thumbObjectPosition: "52% 44%",
  },
  {
    id: "mobile-cozinha-contemporanea",
    label: "Cozinha LED",
    src: "/images/projetos/cozinhatop-v2.webp",
    alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
    objectPosition: "52% 48%",
    mobileObjectPosition: "52% 48%",
    thumbObjectPosition: "52% 48%",
  },
  {
    id: "mobile-closet-piso-teto",
    label: "Closet Piso-Teto",
    src: "/images/projetos/closet-v2.webp",
    alt: "Closet piso-teto em acabamento neutro fosco com puxadores cava verticais, cômoda e nicho embutido executados pela JLH Planejados",
    objectPosition: "50% 44%",
    mobileObjectPosition: "50% 44%",
    thumbObjectPosition: "50% 44%",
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
  gallery: ProjectMediaSlide[];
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
    foundedYear: 2013,
    sinceLabel: "Desde 2013",
    deliveryTimeLabel: "1 a 3 meses",
    deliveryTimeSummary:
      "O prazo médio de fabricação e entrega varia de 1 a 3 meses, conforme a escala e o detalhamento do projeto.",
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
      "Desde 2013, fabricação própria em Campo Limpo Paulista para Jundiaí e região — cozinhas, áreas gourmet, closets e painéis executados sob medida.",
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
        id: "living-arcos",
        label: "Living & Arcos",
        src: "/images/projetos/living-painel-v2.jpg",
        alt: "Estante e painel sob medida com arcos usinados, lustre dourado, sanca e armários inferiores em cinza-oliva executados pela JLH Planejados",
        objectPosition: "54% 48%",
      },
      {
        id: "area-gourmet",
        label: "Área Gourmet",
        src: "/images/projetos/area-gourmet-ilha-v2.webp",
        alt: "Área gourmet e cozinha planejada com ilha em mármore, ripado amadeirado, forro ripado e armários sob medida executados pela JLH Planejados",
        objectPosition: "52% 44%",
      },
      {
        id: "cozinha-provencal",
        label: "Cozinha Provençal",
        src: "/images/projetos/cozinha-provencal-v2.webp",
        alt: "Armários planejados provençais com cristaleiras e acabamento sob medida executados pela JLH Planejados",
        objectPosition: "45% 42%",
      },
      {
        id: "cozinha-grafite",
        label: "Cozinha Contemporânea",
        src: "/images/projetos/cozinha-grafite-v2.webp",
        alt: "Cozinha planejada em L em acabamento grafite fosco com puxadores cava e torre quente executada pela JLH Planejados",
        objectPosition: "62% 48%",
      },
    ] satisfies HeroSlide[],
    mobileHeroSlides,
    mobileSlides: mobileHeroSlides,
    authorityLine: "5,0 ★ · Avaliações reais no Google",
    media: {
      src: "/images/projetos/living-painel-v2.jpg",
      alt: "Estante e painel sob medida com arcos usinados, lustre dourado, sanca e armários inferiores em cinza-oliva executados pela JLH Planejados",
      objectPosition: "54% 48%",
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
      "Desde 2013, a Marcenaria JLH Planejados desenvolve móveis sob medida com fabricação própria em Campo Limpo Paulista para Jundiaí e região — de cozinhas, áreas gourmet, closets e dormitórios a painéis ripados, home theater, banheiros e ambientes comerciais.",
    studioMedia: {
      src: "/images/projetos/cozinha-provencal-v2.webp",
      alt: "Armários planejados provençais com cristaleiras e acabamento sob medida executados pela JLH Planejados",
      objectPosition: "45% 42%",
      orientation: "landscape",
    } satisfies MediaAsset,
    featuredVideo: {
      src: "/videos/projetos/area-gourmet-churrasqueira-led.mp4",
      poster: "/videos/projetos/area-gourmet-churrasqueira-led-poster.webp",
      alt: "Panorâmica em vídeo de área gourmet sob medida com churrasqueira revestida, prateleiras flutuantes e iluminação linear executada pela JLH Planejados",
      caption: "Área gourmet instalada — marcenaria fosca, granito escuro e iluminação linear",
    },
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
          "Ilhas em pedra, painéis ripados amadeirados, churrasqueira integrada e armários sob medida pensados para unir cozinha e área de convivência.",
        specs: [
          "Integração de ripado amadeirado, iluminação LED e bancadas em pedra",
          "Aproveitamento de pé-direito com armários superiores e apoio gourmet",
        ],
        media: {
          src: "/images/projetos/area-gourmet-ilha-v2.webp",
          alt: "Área gourmet e cozinha planejada com ilha central em mármore, ripado em madeira e armários cinza executados pela JLH Planejados",
          objectPosition: "43% 42%",
          orientation: "landscape",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/area-gourmet-ilha-v2.webp",
            alt: "Área gourmet e cozinha planejada com ilha central em mármore, ripado em madeira e armários cinza executados pela JLH Planejados",
            caption: "Ilha central em pedra integrada a ripado amadeirado e forro alinhado",
            objectPosition: "43% 42%",
            orientation: "landscape",
          },
          {
            type: "video",
            src: "/videos/projetos/area-gourmet-churrasqueira-led.mp4",
            poster: "/videos/projetos/area-gourmet-churrasqueira-led-poster.webp",
            alt: "Panorâmica em vídeo de área gourmet sob medida com churrasqueira revestida, prateleiras flutuantes e iluminação linear executada pela JLH Planejados",
            caption: "Área gourmet instalada — marcenaria fosca, granito escuro e iluminação linear",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/area-gourmet-terracota-churrasqueira-01.webp",
            alt: "Área gourmet sob medida em acabamento terracota com marcenaria integrada à churrasqueira executada pela JLH Planejados",
            caption: "Marcenaria em tom terracota integrada ao nicho da churrasqueira",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/lavanderia-gourmet-verde-salvia-01.webp",
            alt: "Lavanderia e apoio gourmet sob medida em acabamento verde-sálvia executado pela JLH Planejados",
            caption: "Apoio gourmet e lavanderia com frentes em acabamento verde-sálvia",
            objectPosition: "50% 50%",
            orientation: "landscape",
          },
        ],
      },
      {
        slug: "cozinha-ilha-ripada",
        shortLabel: "Ilha Ripada",
        category: "cozinhas",
        title: "Cozinha com ilha ripada amadeirada",
        description:
          "Ilha e península em revestimento ripado amadeirado combinadas com perfis metálicos pretos, armários superiores e modulação funcional.",
        specs: [
          "Base da ilha e península com painel ripado amadeirado contínuo",
          "Perfis e puxadores em acabamento preto fosco alinhados às portas",
        ],
        media: {
          src: "/images/projetos/cozinha-ilha-ripada-amadeirada-01.webp",
          alt: "Cozinha planejada com ilha ripada amadeirada executada sob medida pela JLH Planejados",
          objectPosition: "50% 56%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/cozinha-ilha-ripada-amadeirada-01.webp",
            alt: "Cozinha planejada com ilha ripada amadeirada executada sob medida pela JLH Planejados",
            caption: "Ilha central com revestimento ripado amadeirado e bancada integrada",
            objectPosition: "50% 56%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-peninsula-amadeirada-01.webp",
            alt: "Cozinha planejada com península amadeirada executada pela JLH Planejados",
            caption: "Península amadeirada dimensionada para circulação e refeições rápidas",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-amadeirada-perfil-preto-01.webp",
            alt: "Cozinha amadeirada sob medida com perfis e puxadores pretos executados pela JLH Planejados",
            caption: "Frentes amadeiradas com perfis e puxadores em acabamento preto",
            objectPosition: "50% 50%",
            orientation: "landscape",
          },
        ],
      },
      {
        slug: "closet-roupeiro-led",
        shortLabel: "Closet LED",
        category: "dormitorios",
        title: "Closet e roupeiro com LED perimetral",
        description:
          "Roupeiros piso-teto e closets abertos com iluminação LED perimetral embutida, nichos técnicos e divisões internas sob medida.",
        specs: [
          "Iluminação LED perimetral integrada aos nichos e prateleiras",
          "Modulação interna com cabideiros, gaveteiros e nicho técnico",
        ],
        media: {
          src: "/images/projetos/closet-roupeiro-led-perimetral-01.webp",
          alt: "Closet e roupeiro sob medida com iluminação LED perimetral executados pela JLH Planejados",
          objectPosition: "50% 50%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/closet-roupeiro-led-perimetral-01.webp",
            alt: "Closet e roupeiro sob medida com iluminação LED perimetral executados pela JLH Planejados",
            caption: "Roupeiro sob medida com iluminação LED perimetral embutida",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/closet-v2.webp",
            alt: "Closet piso-teto em acabamento neutro fosco com puxadores cava verticais, cômoda e nicho embutido para ar-condicionado executado pela JLH Planejados",
            caption: "Portas piso-teto com puxadores cava verticais e nicho técnico superior",
            objectPosition: "50% 44%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/dormitorio-closet-v2.jpg",
            alt: "Closet aberto sob medida branco com cabideiros, prateleiras e gaveteiros em ambiente com piso amadeirado",
            caption: "Closet aberto branco com cabideiros duplos, prateleiras e gaveteiros",
            objectPosition: "48% 50%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "cozinha-ilha-granito-fendi",
        shortLabel: "Cozinha Fendi",
        category: "cozinhas",
        title: "Cozinha integrada fendi com ilha em granito",
        description:
          "Composição integrada em acabamento fendi e amadeirado carvalho com ilha em granito preto, torre de nichos e torre quente embutida.",
        specs: [
          "Ilha em granito preto com marcenaria fendi e tons amadeirados",
          "Torre quente e torre de nichos dimensionadas para eletros embutidos",
        ],
        media: {
          src: "/images/projetos/cozinha-ilha-granito-preto-fendi-01.webp",
          alt: "Cozinha planejada em acabamento fendi com ilha em granito preto executada pela JLH Planejados",
          objectPosition: "50% 52%",
          orientation: "landscape",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/cozinha-ilha-granito-preto-fendi-01.webp",
            alt: "Cozinha planejada em acabamento fendi com ilha em granito preto executada pela JLH Planejados",
            caption: "Ilha em granito preto combinada com armários inferiores e aéreos fendi",
            objectPosition: "50% 52%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-integrada-carvalho-ilha-01.webp",
            alt: "Cozinha integrada sob medida em acabamento carvalho com ilha central executada pela JLH Planejados",
            caption: "Vista da integração em acabamento carvalho com ilha de preparo",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-integrada-carvalho-ilha-02.webp",
            alt: "Detalhe da cozinha integrada em acabamento carvalho e ilha sob medida executada pela JLH Planejados",
            caption: "Enquadramento complementar dos armários em carvalho e circulação da ilha",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-fendi-torre-nichos-01.webp",
            alt: "Cozinha em acabamento fendi com torre vertical e nichos abertos executada pela JLH Planejados",
            caption: "Torre lateral em acabamento fendi com nichos organizadores integrados",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-torre-quente-fendi-01.webp",
            alt: "Cozinha sob medida com torre quente em acabamento fendi executada pela JLH Planejados",
            caption: "Torre quente embutida em fendi com alinhamento de frentes e folgas",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "living-estantes-arcos",
        shortLabel: "Living & Arcos",
        category: "social",
        title: "Living, estantes e arcos",
        description:
          "Estantes contínuas com arcos usinados, painéis ripados piso-teto, sancas e armários inferiores projetados sob medida para a área social.",
        specs: [
          "Usinagem sob medida em arcos, sancas e molduras superiores",
          "Painéis ripados piso-teto com nichos amadeirados e iluminação",
        ],
        media: {
          src: "/images/projetos/living-painel-v2.jpg",
          alt: "Estante e painel sob medida com arcos usinados, sanca e armários inferiores em cinza-oliva",
          objectPosition: "58% 50%",
          orientation: "landscape",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/living-painel-v2.jpg",
            alt: "Estante e painel sob medida com arcos usinados, sanca e armários inferiores em cinza-oliva",
            caption: "Estante sob medida com arcos usinados e armários inferiores em cinza-oliva",
            objectPosition: "58% 50%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/home-theater-ripado.webp",
            alt: "Painel ripado do piso ao teto sob medida com iluminação integrada executado pela JLH Planejados",
            caption: "Painel ripado do piso ao teto com iluminação indireta integrada",
            objectPosition: "50% 46%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/detalhe-ripado-nicho-amadeirado-01.webp",
            alt: "Detalhe de painel ripado e nicho amadeirado sob medida executado pela JLH Planejados",
            caption: "Detalhe de encaixe entre ripado vertical e nicho amadeirado",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "living-painel-tv-fendi",
        shortLabel: "Painel Fendi",
        category: "social",
        title: "Painel de TV fendi e freijó",
        description:
          "Painel de TV sob medida combinando frentes em acabamento fendi fosco com detalhes ripados e nichos em tom amadeirado freijó.",
        specs: [
          "Composição bicolor em fendi fosco e amadeirado freijó",
          "Passagem oculta de cabeamento e nichos alinhados ao rack",
        ],
        media: {
          src: "/images/projetos/living-painel-tv-fendi-freijo-01.webp",
          alt: "Painel de TV sob medida em acabamento fendi e amadeirado freijó executado pela JLH Planejados",
          objectPosition: "50% 48%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/living-painel-tv-fendi-freijo-01.webp",
            alt: "Painel de TV sob medida em acabamento fendi e amadeirado freijó executado pela JLH Planejados",
            caption: "Painel de TV em acabamento fendi composto com textura amadeirada freijó",
            objectPosition: "50% 48%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/detalhe-ripado-nicho-amadeirado-01.webp",
            alt: "Detalhe de painel ripado e nicho amadeirado sob medida executado pela JLH Planejados",
            caption: "Acabamento de ripado vertical e nicho amadeirado em detalhe",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "cozinha-gourmet-azul-petroleo",
        shortLabel: "Azul-Petróleo",
        category: "cozinhas",
        title: "Cozinha em azul-petróleo com mesa integrada",
        description:
          "Cozinha planejada em acabamento azul-petróleo combinado com amadeirado, mesa integrada, bancada em granito, puxadores cava e torre quente.",
        specs: [
          "Frentes em azul-petróleo fosco com puxadores tipo cava usinados",
          "Mesa integrada e torre quente com composição amadeirada",
        ],
        media: {
          src: "/images/projetos/cozinha-azul-petroleo-mesa-integrada-01.webp",
          alt: "Cozinha planejada em acabamento azul-petróleo com mesa integrada executada pela JLH Planejados",
          objectPosition: "50% 48%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/cozinha-azul-petroleo-mesa-integrada-01.webp",
            alt: "Cozinha planejada em acabamento azul-petróleo com mesa integrada executada pela JLH Planejados",
            caption: "Cozinha em azul-petróleo com mesa acoplada para refeições diárias",
            objectPosition: "50% 48%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-azul-petroleo-mesa-integrada-02.webp",
            alt: "Vista complementar da cozinha em azul-petróleo com mesa integrada executada pela JLH Planejados",
            caption: "Perspectiva da mesa integrada e modulação contínua dos armários",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-azul-petroleo-granito-01.webp",
            alt: "Cozinha em azul-petróleo com bancada em granito executada sob medida pela JLH Planejados",
            caption: "Bancada em granito apoiada sobre gabinetes em azul-petróleo",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/detalhe-gabinete-azul-petroleo-cava-01.webp",
            alt: "Detalhe de gabinete inferior em azul-petróleo com puxador cava executado pela JLH Planejados",
            caption: "Detalhe do puxador cava e alinhamento das frentes em azul-petróleo",
            objectPosition: "50% 50%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/detalhe-torre-quente-azul-amadeirado-01.webp",
            alt: "Detalhe de torre quente em azul-petróleo e amadeirado executada pela JLH Planejados",
            caption: "Torre quente combinando acabamento azul-petróleo e módulos amadeirados",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "cozinha-contemporanea",
        shortLabel: "Cozinha LED",
        category: "cozinhas",
        title: "Cozinha contemporânea com LED",
        description:
          "Armários claros com LED quente embutido, composições em L em acabamento grafite, torre quente para eletrodomésticos e gavetões com puxador cava.",
        specs: [
          "Iluminação LED indireta integrada sob os armários aéreos",
          "Modulação em L com torre quente, nicho de refrigerador e perfil cava",
        ],
        media: {
          src: "/images/projetos/cozinhatop-v2.webp",
          alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
          objectPosition: "52% 48%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/cozinhatop-v2.webp",
            alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões grafite com puxador cava executados pela JLH Planejados",
            caption: "Armários superiores com LED embutido e gavetões grafite com puxador cava",
            objectPosition: "52% 48%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-grafite-v2.webp",
            alt: "Cozinha planejada em L com armários cinza, puxadores cava escuros, torre quente e nicho para refrigerador",
            caption: "Cozinha em L grafite com torre quente e nicho de refrigerador",
            objectPosition: "64% 48%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-v2.webp",
            alt: "Cozinha bicolor planejada em L com moldura grafite, nicho para refrigerador e forno embutido executada pela JLH Planejados",
            caption: "Composição bicolor em L com moldura grafite e forno embutido",
            objectPosition: "50% 50%",
            orientation: "landscape",
          },
        ],
      },
      {
        slug: "dormitorio-grafite",
        shortLabel: "Dormitório",
        category: "dormitorios",
        title: "Dormitórios planejados e estantes",
        description:
          "Roupeiros piso-teto em grafite fosco, bancos sob janela com estante iluminada por LED, cabeceiras planejadas e criados integrados.",
        specs: [
          "Roupeiros com portas de correr e bancos sob medida com estante LED",
          "Cabeceiras iluminadas e nichos suspensos no mesmo padrão do quarto",
        ],
        media: {
          src: "/images/projetos/foto9-v2.webp",
          alt: "Dormitório completo sob medida em MDF grafite fosco com roupeiro de portas de correr, armários aéreos e cama integrada executados pela JLH Planejados",
          objectPosition: "52% 54%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/foto9-v2.webp",
            alt: "Dormitório completo sob medida em MDF grafite fosco com roupeiro de portas de correr, armários aéreos e cama integrada executados pela JLH Planejados",
            caption: "Dormitório completo em grafite fosco com roupeiro e aéreos integrados",
            objectPosition: "52% 54%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/dormitorio-banco-janela-estante-led-01.webp",
            alt: "Dormitório sob medida com banco sob janela e estante com iluminação LED executados pela JLH Planejados",
            caption: "Banco sob janela integrado à estante lateral com LED embutido",
            objectPosition: "50% 50%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/foto10-v2.webp",
            alt: "Cabeceira planejada com iluminação LED embutida, prateleira geométrica suspensa e criado-mudo bicolor executados pela JLH Planejados",
            caption: "Cabeceira amadeirada com LED quente, prateleira suspensa e criado bicolor",
            objectPosition: "50% 48%",
            orientation: "portrait",
          },
        ],
      },
      {
        slug: "quarto-infantil-mezanino",
        shortLabel: "Infantil",
        category: "dormitorios",
        title: "Mezanino e dormitório infantil",
        description:
          "Estruturas sob medida em madeira natural e grafite com escada funcional, guarda-corpo com rede, bancada de estudos e área lúdica integrada.",
        specs: [
          "Escada estruturada e mezanino dimensionado ao pé-direito",
          "Painel de TV, bancada de estudos e gaveteiros com rodízios",
        ],
        media: {
          src: "/images/projetos/quarto-infantil-mezanino-v2.webp",
          alt: "Mezanino infantil sob medida em madeira e grafite com escada, rede de proteção e escorregador executados pela JLH Planejados",
          objectPosition: "45% 42%",
          orientation: "portrait",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/quarto-infantil-mezanino-v2.webp",
            alt: "Mezanino infantil sob medida em madeira e grafite com escada, rede de proteção e escorregador executados pela JLH Planejados",
            caption: "Mezanino infantil em madeira natural e grafite com escada e guarda-corpo",
            objectPosition: "45% 42%",
            orientation: "portrait",
          },
          {
            type: "image",
            src: "/images/projetos/quarto3-v2.webp",
            alt: "Estudo 3D executivo de dormitório sob medida com painel de TV, gaveteiros com rodízios, prateleiras iluminadas, bancada de estudos e roupeiro",
            caption: "Projeto executivo 3D com bancada de estudos, painel de TV e roupeiro",
            objectPosition: "50% 50%",
            orientation: "landscape",
          },
        ],
      },
      {
        slug: "banheiro-provencal",
        shortLabel: "Provençal",
        category: "banheiros",
        title: "Banheiros e marcenaria provençal",
        description:
          "Gabinetes de banheiro e cristaleiras em estilo provençal com portas almofadadas, frentes usinadas e ferragens adequadas ao uso diário.",
        specs: [
          "Frentes usinadas em perfil provençal com puxadores escuros",
          "Modulação adaptada aos pontos hidráulicos e vãos existentes",
        ],
        media: {
          src: "/images/projetos/foto12-v2.webp",
          alt: "Gabinete provençal branco sob medida com portas almofadadas, três gavetas e puxadores pretos executado pela JLH Planejados",
          objectPosition: "60% 52%",
          orientation: "landscape",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/foto12-v2.webp",
            alt: "Gabinete provençal branco sob medida com portas almofadadas, três gavetas e puxadores pretos executado pela JLH Planejados",
            caption: "Gabinete provençal branco com portas almofadadas e três gavetas",
            objectPosition: "60% 52%",
            orientation: "landscape",
          },
          {
            type: "image",
            src: "/images/projetos/cozinha-provencal-v2.webp",
            alt: "Armários planejados provençais com cristaleiras e acabamento sob medida executados pela JLH Planejados",
            caption: "Cristaleiras e armários em estilo provençal executados sob medida",
            objectPosition: "45% 42%",
            orientation: "landscape",
          },
        ],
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
          objectPosition: "50% 42%",
          orientation: "landscape",
        },
        gallery: [
          {
            type: "image",
            src: "/images/projetos/quiosque-comercial.webp",
            alt: "Quiosque comercial em aeroporto com marcenaria amadeirada, balcão iluminado e mesas executadas pela JLH Planejados",
            caption: "Quiosque comercial em padrão amadeirado com balcão de atendimento iluminado",
            objectPosition: "50% 42%",
            orientation: "landscape",
          },
        ],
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
          "Instalação limpa e alinhada pela nossa própria equipe, com conferência ambiente por ambiente. O prazo médio de fabricação e entrega varia de 1 a 3 meses, conforme a escala do projeto.",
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
