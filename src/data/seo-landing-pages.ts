import type { FaqItem } from "@/data/materials-reviews-faq";

export interface SeoGalleryMedia {
  src: string;
  alt: string;
  caption: string;
  orientation: "landscape" | "portrait";
  objectPosition?: string;
}

export interface SeoLandingPageData {
  slug: string;
  shortLabel: string;
  group: "ambiente" | "cidade";
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  lead: string;
  introParagraphs: [string, string];
  highlights: Array<{ title: string; detail: string }>;
  recommendedMaterials: string[];
  recommendedHardwareId: string;
  gallery: SeoGalleryMedia[];
  reviewIndices: [number, number];
  faqs: FaqItem[];
  whatsappPrefill: string;
}

export const SEO_LANDING_PAGES: SeoLandingPageData[] = [
  {
    slug: "cozinhas-planejadas",
    shortLabel: "Cozinhas Planejadas",
    group: "ambiente",
    metaTitle: "Cozinhas Planejadas em Jundiaí e Campo Limpo Paulista",
    metaDescription:
      "Cozinhas planejadas sob medida com fabricação própria em Campo Limpo Paulista e atendimento em Jundiaí e região. MDF 15mm/18mm, ferragens slow motion e 5+ anos de garantia.",
    keywords: [
      "cozinhas planejadas Jundiaí",
      "cozinha planejada Campo Limpo Paulista",
      "cozinha sob medida Jundiaí",
      "marcenaria cozinha planejada",
      "JLH Planejados",
    ],
    h1: "Cozinhas planejadas sob medida em Jundiaí e Campo Limpo Paulista.",
    lead: "Torres quentes alinhadas aos eletros, gavetões com corrediças reforçadas e modulação desenhada a partir das medidas reais da sua cozinha.",
    introParagraphs: [
      "Cada cozinha projetada pela JLH Planejados nasce na conferência presencial dos pontos hidráulicos, elétricos, de gás e da alvenaria existente. Em apartamentos compactos ou cozinhas em L com ilha, cada milímetro livre vira área útil sem comprometer a circulação.",
      "Utilizamos chapas em MDF 15mm e 18mm com fitas de borda em ABS/PVC para proteção contra umidade do dia a dia e ferragens com amortecimento suave — entregando abertura silenciosa de portas e gavetas com mais de 5 anos de garantia.",
    ],
    highlights: [
      {
        title: "Torres quentes e embutidos precisos",
        detail:
          "Nichos dimensionados para forno, micro-ondas, lava-louças e coifa respeitando ventilação técnica do fabricante.",
      },
      {
        title: "Gavetões de alta carga com amortecimento",
        detail:
          "Corrediças ocultas ou telescópicas reforçadas para panelas e mantimentos sem empenar ou bater.",
      },
      {
        title: "Puxadores cava, perfil ou clássicos",
        detail:
          "Frentes lisas em grafite/fendi, combinações com amadeirados ou portas usinadas em estilo provençal.",
      },
      {
        title: "Montagem conferida com pós-venda",
        detail:
          "Equipe própria realiza instalação, regulagem fina das portas e suporte direto após a entrega.",
      },
    ],
    recommendedMaterials: ["louro-freijo", "grafite", "cristal", "fendi"],
    recommendedHardwareId: "telescopica-reforcada",
    gallery: [
      {
        src: "/images/projetos/cozinha-grafite-v2.webp",
        alt: "Cozinha planejada em L em MDF grafite com puxadores cava escuros e torre quente executada pela JLH Planejados",
        caption: "Cozinha em L em grafite com torre quente",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/cozinhatop-v2.webp",
        alt: "Cozinha contemporânea sob medida com armários superiores claros, iluminação LED quente embutida, cooktop, forno e gavetões cava executados pela JLH Planejados",
        caption: "Cozinha contemporânea com iluminação LED e gavetões cava",
        orientation: "portrait",
        objectPosition: "52% 50%",
      },
      {
        src: "/images/projetos/cozinha-v2.webp",
        alt: "Cozinha bicolor em L com moldura grafite, nicho para geladeira e forno embutido executada pela JLH Planejados",
        caption: "Cozinha bicolor em L com torre de geladeira e forno embutido",
        orientation: "landscape",
      },
    ],
    reviewIndices: [0, 2],
    faqs: [
      {
        id: "cozinha-medidas",
        question: "Preciso já ter os eletrodomésticos comprados antes da medição?",
        answer:
          "Se você já tiver os modelos escolhidos (forno, cooktop, coifa, geladeira e lava-louças), as medidas exatas entram no projeto executivo para garantir o encaixe perfeito dos nichos.",
      },
      {
        id: "cozinha-adaptacao",
        question: "Vocês também adaptam móveis ou encaixam eletros em armários existentes?",
        answer:
          "Sim, avaliamos caso a caso na visita técnica, como adaptações para lava-louças ou torres de forno em cozinhas da região de Jundiaí e Campo Limpo Paulista.",
      },
      {
        id: "cozinha-materiais",
        question: "Qual MDF é indicado perto da pia e áreas úmidas?",
        answer:
          "Trabalhamos com chapas resistentes de marcas líderes, acabamento com fita de borda bem vedada em todas as faces expostas e orientação técnica sobre rodapés e proteção hidráulica.",
      },
      {
        id: "cozinha-garantia",
        question: "A cozinha planejada tem garantia de ferragens e estrutura?",
        answer:
          "Sim. São mais de 5 anos de garantia estrutural e de acabamento na marcenaria JLH, com regulagem de dobradiças e corrediças direto com nossa equipe.",
      },
    ],
    whatsappPrefill:
      "Olá! Gostaria de solicitar um orçamento de cozinha planejada com a JLH Planejados.",
  },
  {
    slug: "areas-gourmet",
    shortLabel: "Áreas Gourmet",
    group: "ambiente",
    metaTitle: "Áreas Gourmet Planejadas em Jundiaí e Campo Limpo Paulista",
    metaDescription:
      "Áreas gourmet sob medida com ilhas, armários para churrasqueira, ripados amadeirados e ferragens resistentes. Marcenaria própria para Jundiaí, Campo Limpo Paulista e região.",
    keywords: [
      "área gourmet planejada Jundiaí",
      "móveis área gourmet Campo Limpo Paulista",
      "ilha gourmet sob medida",
      "marcenaria área gourmet",
      "JLH Planejados",
    ],
    h1: "Áreas gourmet planejadas com ilhas, ripados e armários sob medida.",
    lead: "Espaços integrados para receber bem — marcenaria resistente à rotina de churrasqueira, balcões em pedra e circulação confortável.",
    introParagraphs: [
      "A área gourmet pede equilíbrio entre presença visual e resistência diária. Na JLH Planejados, desenhamos armários inferiores sob bancadas de mármore ou granito, torres de apoio, adegas, painéis ripados e forros alinhados à iluminação do ambiente.",
      "Como fabricamos diretamente em Campo Limpo Paulista, ajustamos cada recorte às esperas de coifa, churrasqueira e pontos hidráulicos das residências em Jundiaí, Itupeva, Louveira e cidades vizinhas.",
    ],
    highlights: [
      {
        title: "Ilhas e balcões em L ou U",
        detail:
          "Estruturas reforçadas para receber tampos pesados, banquetas e compartimentos funcionais dos dois lados.",
      },
      {
        title: "Ripados amadeirados e iluminação",
        detail:
          "Perfis contínuos que aquecem o espaço de convivência com canais previstos para fita de LED.",
      },
      {
        title: "Proteção contra calor e umidade",
        detail:
          "Afastamentos técnicos corretos de churrasqueira e vedação cuidadosa de bordas ao redor da cuba.",
      },
      {
        title: "Atendimento completo na região",
        detail:
          "Medição presencial na obra e montagem limpa em condomínios e casas da região de Jundiaí.",
      },
    ],
    recommendedMaterials: ["louro-freijo", "freijo-puro", "grafite", "fendi"],
    recommendedHardwareId: "invisivel-slow",
    gallery: [
      {
        src: "/images/projetos/area-gourmet-ilha-v2.webp",
        alt: "Área gourmet planejada com ilha central, ripado amadeirado e armários sob medida executados pela JLH Planejados",
        caption: "Área gourmet com ilha e painel ripado",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/area-gourmet-terracota-churrasqueira-01.webp",
        alt: "Área gourmet planejada sob medida com revestimento terracota, churrasqueira embutida e armários inferiores executados pela JLH Planejados",
        caption: "Área gourmet com churrasqueira embutida e armários sob medida",
        orientation: "portrait",
      },
      {
        src: "/images/projetos/home-theater-ripado.webp",
        alt: "Painel ripado amadeirado do piso ao teto integrado à área social executado pela JLH Planejados",
        caption: "Painel ripado contínuo para área social",
        orientation: "landscape",
      },
    ],
    reviewIndices: [0, 1],
    faqs: [
      {
        id: "gourmet-condominio",
        question: "Vocês atendem casas em condomínios de Jundiaí, Itupeva e Louveira?",
        answer:
          "Sim. Atendemos residências e condomínios em Campo Limpo Paulista, Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva com equipe própria uniformizada.",
      },
      {
        id: "gourmet-pedra",
        question: "Os armários da área gourmet são medidos antes ou depois da pedra?",
        answer:
          "Podemos planejar em conjunto com a marmoraria desde a fase de obra, fazendo a conferência final das medidas de vãos e nichos após o nivelamento.",
      },
      {
        id: "gourmet-cores",
        question: "Quais combinações de MDF ficam melhores na área gourmet?",
        answer:
          "Padrões amadeirados como Louro Freijó e Freijó Puro combinados com Grafite, Fendi ou Cristal estão entre os mais pedidos por equilibrarem aconchego e facilidade de limpeza.",
      },
      {
        id: "gourmet-garantia",
        question: "Qual a garantia da marcenaria em área gourmet?",
        answer:
          "Todos os projetos contam com 5+ anos de garantia estrutural e de acabamento pela JLH Planejados e pós-venda direto para ajustes.",
      },
    ],
    whatsappPrefill:
      "Olá! Gostaria de solicitar um orçamento de área gourmet planejada com a JLH Planejados.",
  },
  {
    slug: "closets-e-dormitorios",
    shortLabel: "Closets e Dormitórios",
    group: "ambiente",
    metaTitle: "Closets e Dormitórios Planejados em Jundiaí e Região",
    metaDescription:
      "Closets, roupeiros com portas de correr, cabeceiras iluminadas e dormitórios infantis com mezanino sob medida. Fabricação própria JLH em Campo Limpo Paulista e Jundiaí.",
    keywords: [
      "closets planejados Jundiaí",
      "guarda-roupa sob medida Campo Limpo Paulista",
      "dormitório planejado Jundiaí",
      "mezanino infantil planejado",
      "JLH Planejados",
    ],
    h1: "Closets e dormitórios planejados desenhados para a sua rotina.",
    lead: "Roupeiros do piso ao teto, portas deslizantes suaves, cabeceiras com nichos iluminados e projetos infantis sob medida.",
    introParagraphs: [
      "Um bom dormitório começa pela organização interna: altura de cabideiros para vestidos e camisas, colmeias e gavetas rasas para acessórios, sapateiras acessíveis e maleiros que aproveitam até o forro sem sobras.",
      "Executamos desde closets abertos e roupeiros em MDF grafite ou amadeirado com sistemas deslizantes suaves até quartos infantis completos com mezanino estruturado, escada segura e bancada de estudos.",
    ],
    highlights: [
      {
        title: "Portas de correr leves e alinhadas",
        detail:
          "Sistemas deslizantes com amortecimento e trilhos discretos que não roubam espaço na frente da cama.",
      },
      {
        title: "Cabeceiras e criados-mudos integrados",
        detail:
          "Fiação oculta para arandelas, tomadas na altura certa e iluminação LED embutida.",
      },
      {
        title: "Projetos infantis e juvenis autorais",
        detail:
          "Mezaninos, camas elevadas, escrivaninhas e armários que acompanham o crescimento da criança.",
      },
      {
        title: "Divisão interna 100% personalizada",
        detail:
          "Você define a proporção exata de gavetas, prateleiras e cabideiros no projeto executivo 3D.",
      },
    ],
    recommendedMaterials: ["gianduia", "grafite", "nogueira-ashi", "branco-texturizado"],
    recommendedHardwareId: "deslizante-portas",
    gallery: [
      {
        src: "/images/projetos/dormitorio-closet-v2.jpg",
        alt: "Dormitório planejado com roupeiro de portas de correr e closet sob medida executado pela JLH Planejados",
        caption: "Dormitório e closet com portas de correr",
        orientation: "portrait",
      },
      {
        src: "/images/projetos/closet-v2.webp",
        alt: "Closet piso-teto em acabamento neutro fosco com puxadores cava verticais, cômoda e nicho embutido para ar-condicionado executado pela JLH Planejados",
        caption: "Roupeiro piso-teto com puxadores cava e nicho para ar-condicionado",
        orientation: "portrait",
        objectPosition: "50% 44%",
      },
      {
        src: "/images/projetos/quarto-infantil-mezanino-v2.webp",
        alt: "Dormitório infantil com mezanino em madeira e grafite, escada e guarda-corpo executados pela JLH Planejados",
        caption: "Dormitório infantil com mezanino sob medida",
        orientation: "portrait",
      },
    ],
    reviewIndices: [1, 0],
    faqs: [
      {
        id: "closet-porta-correr",
        question: "Quando vale a pena usar porta de correr no guarda-roupa?",
        answer:
          "Quando a circulação entre a cama e o armário é mais justa. Com sistemas deslizantes com amortecimento, você ganha passagem livre sem perder profundidade útil.",
      },
      {
        id: "closet-espelho",
        question: "Vocês entregam portas com espelho ou perfis especiais?",
        answer:
          "Sim, o projeto executivo contempla combinações de portas em MDF, perfis metálicos e aplicações de espelho conforme a necessidade do dormitório.",
      },
      {
        id: "dormitorio-mezanino",
        question: "É possível fazer móveis especiais como mezanino infantil sob medida?",
        answer:
          "Sim. Como temos fabricação própria, projetamos e dimensionamos estruturas sob medida para quartos infantis e espaços com pé-direito aproveitável.",
      },
      {
        id: "closet-prazo",
        question: "Como são combinados prazos e etapas até a montagem?",
        answer:
          "Após a medição técnica na obra e aprovação do projeto 3D, o prazo médio de fabricação e entrega varia de 1 a 3 meses conforme a escala do projeto e é formalizado antes de iniciar o corte na marcenaria.",
      },
    ],
    whatsappPrefill:
      "Olá! Gostaria de solicitar um orçamento de closet ou dormitório planejado com a JLH Planejados.",
  },
  {
    slug: "salas-e-paineis",
    shortLabel: "Salas e Painéis",
    group: "ambiente",
    metaTitle: "Salas, Estantes e Painéis Ripados Sob Medida | JLH Planejados",
    metaDescription:
      "Painéis ripados para TV, estantes com arcos usinados e racks sob medida em Jundiaí e Campo Limpo Paulista. Marcenaria de alto padrão com fiação oculta e 5+ anos de garantia.",
    keywords: [
      "painel ripado sob medida Jundiaí",
      "home theater planejado Campo Limpo Paulista",
      "estante sob medida Jundiaí",
      "rack planejado sala",
      "JLH Planejados",
    ],
    h1: "Salas, estantes e painéis ripados desenhados em proporção real.",
    lead: "Painéis do piso ao teto com fiação oculta, prateleiras iluminadas e marcenaria social que organiza a sala com leveza.",
    introParagraphs: [
      "Na sala de estar ou home theater, o painel de marcenaria define o eixo visual da casa. Projetamos painéis ripados contínuos, nichos para equipamentos de áudio e vídeo com passagem interna de cabos e racks suspensos ou com base recuada.",
      "Para livings autorais, executamos também estantes com arcos usinados, cristaleiras e aparadores integrados ao ambiente de jantar — unindo rigor construtivo e acabamento limpo.",
    ],
    highlights: [
      {
        title: "Passagem oculta de cabos e fontes",
        detail:
          "Infraestrutura pensada para esconder roteadores, tomadas e aparelhos mantendo fácil acesso para manutenção.",
      },
      {
        title: "Ripados contínuos sem emendas visíveis",
        detail:
          "Alinhamento preciso entre réguas de madeira, portas ocultas no painel e canais de LED.",
      },
      {
        title: "Usinagem especial e arcos",
        detail:
          "Fabricação própria permite detalhes curvos, prateleiras espessas e combinações exclusivas de cores.",
      },
      {
        title: "Integração com jantar e varanda",
        detail:
          "Mesmo padrão de MDF e ferragens entre sala, aparador e área gourmet para unidade visual.",
      },
    ],
    recommendedMaterials: ["carvalho-brun", "verde-oliva", "freijo-puro", "fendi"],
    recommendedHardwareId: "invisivel-slow",
    gallery: [
      {
        src: "/images/projetos/living-painel-v2.jpg",
        alt: "Estante sob medida com arco usinado e armários inferiores em cinza-oliva executados pela JLH Planejados",
        caption: "Estante social com arco usinado",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/home-theater-ripado.webp",
        alt: "Painel ripado amadeirado do piso ao teto com iluminação embutida executado pela JLH Planejados",
        caption: "Painel ripado do piso ao teto com LED",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/cozinha-provencal-v2.webp",
        alt: "Cristaleira e armários sociais sob medida com iluminação integrada pela JLH Planejados",
        caption: "Cristaleira integrada ao estar",
        orientation: "landscape",
      },
    ],
    reviewIndices: [1, 0],
    faqs: [
      {
        id: "painel-tv-peso",
        question: "O painel suporta TVs grandes com segurança?",
        answer:
          "Sim. Dimensionamos o travamento traseiro e a estrutura de fixação conforme a alvenaria ou drywall da parede e o tamanho da TV informada.",
      },
      {
        id: "painel-led",
        question: "A marcenaria já vai preparada para iluminação em LED?",
        answer:
          "Sim, fazemos os canais usinados e previsão de ponto para fonte de LED no projeto executivo para que nada fique aparente.",
      },
      {
        id: "painel-porta-oculta",
        question: "É possível fazer porta camuflada integrada ao painel ripado?",
        answer:
          "Sim, executamos painéis ripados contínuos com porta mimetizada de passagem alinhada às réguas da parede.",
      },
      {
        id: "painel-cores",
        question: "Posso combinar ripado amadeirado com rack em cor lisa?",
        answer:
          "É uma das composições mais equilibradas — por exemplo, Freijó Puro ou Carvalho Brun com Fendi, Gianduia ou Grafite.",
      },
    ],
    whatsappPrefill:
      "Olá! Gostaria de solicitar um orçamento de painel ou estante para sala com a JLH Planejados.",
  },
  {
    slug: "moveis-planejados-campo-limpo-paulista",
    shortLabel: "Marcenaria em Campo Limpo Paulista",
    group: "cidade",
    metaTitle:
      "Marcenaria em Campo Limpo Paulista — Móveis Planejados | JLH",
    metaDescription:
      "Marcenaria em Campo Limpo Paulista desde 2013 com fábrica própria na Vila Chacrinha. Móveis planejados sob medida, nota 5,0 no Google e 5+ anos de garantia.",
    keywords: [
      "marcenaria em Campo Limpo Paulista",
      "marcenaria em Campo Limpo",
      "marcenaria Campo Limpo Paulista",
      "móveis planejados Campo Limpo Paulista",
      "Marcenaria JLH Campo Limpo Paulista",
      "marcenaria Botujuru",
      "móveis planejados Várzea Paulista",
    ],
    h1: "Marcenaria em Campo Limpo Paulista: móveis planejados sob medida.",
    lead: "Oficina própria na Vila Chacrinha (Botujuru), CEP 13238-110 — projetos sob medida para Campo Limpo Paulista, Várzea Paulista e região sem intermediários.",
    introParagraphs: [
      "Atuando desde 2013 como marcenaria em Campo Limpo Paulista, a JLH Planejados projeta e fabrica seus móveis na própria oficina na R. das Américas, 60 — Vila Chacrinha (Botujuru), Campo Limpo Paulista - SP, CEP 13238-110. Produzir na cidade garante controle direto do corte, da furação e da pré-montagem antes das peças chegarem ao seu imóvel.",
      "Atendemos projetos residenciais e comerciais em Campo Limpo Paulista, Várzea Paulista, Jundiaí, Itupeva, Louveira e Cabreúva, mantendo acompanhamento próximo do proprietário durante toda a instalação.",
    ],
    highlights: [
      {
        title: "Fábrica própria em Campo Limpo Paulista",
        detail:
          "Sem revendedores ou terceirização: você fala direto com a marcenaria que projeta, corta e monta.",
      },
      {
        title: "Nota 5,0 com 66 avaliações reais no Google",
        detail:
          "Reconhecimento de clientes da região pela pontualidade, capricho no acabamento e preço justo.",
      },
      {
        title: "Transporte próprio e montagem cuidadosa",
        detail:
          "Módulos pré-conferidos na oficina e instalados com alinhamento fino e limpeza final.",
      },
      {
        title: "5+ anos de garantia e suporte local",
        detail:
          "Segurança de contar com uma marcenaria estabelecida na cidade para qualquer ajuste futuro.",
      },
    ],
    recommendedMaterials: ["louro-freijo", "branco-texturizado", "grafite", "gianduia"],
    recommendedHardwareId: "telescopica-reforcada",
    gallery: [
      {
        src: "/images/projetos/producaoimagem.webp",
        alt: "Fábrica e oficina própria da JLH Planejados em Campo Limpo Paulista",
        caption: "Oficina e frota própria em Campo Limpo Paulista",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/producao2-v2.webp",
        alt: "Pré-montagem de gaveteiros e módulos em MDF com corrediças na oficina própria da JLH Planejados em Campo Limpo Paulista",
        caption: "Pré-montagem de gaveteiros e módulos na oficina",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/cozinhatop-v2.webp",
        alt: "Cozinha contemporânea sob medida com iluminação LED e acabamento fino executada pela JLH Planejados",
        caption: "Cozinha contemporânea com acabamento fino sob medida",
        orientation: "portrait",
        objectPosition: "52% 50%",
      },
    ],
    reviewIndices: [2, 0],
    faqs: [
      {
        id: "clp-endereco",
        question: "Onde fica a Marcenaria JLH em Campo Limpo Paulista?",
        answer:
          "Nossa marcenaria fica na R. das Américas, 60 — Vila Chacrinha (Botujuru), Campo Limpo Paulista - SP, CEP 13238-110, com atendimento de segunda a sexta, das 08:00 às 18:00.",
      },
      {
        id: "clp-varzea",
        question: "Vocês também atendem Várzea Paulista e Jarinu/região?",
        answer:
          "Atendemos Campo Limpo Paulista, Várzea Paulista, Jundiaí, Itupeva, Louveira e Cabreúva com medição presencial na obra.",
      },
      {
        id: "clp-comercial",
        question: "Além de casas, vocês fazem móveis comerciais?",
        answer:
          "Sim. Além de cozinhas, closets e salas residenciais, também fabricamos balcões, quiosques e mobiliário corporativo sob medida.",
      },
      {
        id: "clp-orcamento",
        question: "Como faço para pedir um orçamento sem compromisso?",
        answer:
          "Basta enviar sua planta ou medidas pelo WhatsApp (11) 99556-2828 informando os ambientes desejados e a cidade.",
      },
    ],
    whatsappPrefill:
      "Olá! Estou em Campo Limpo Paulista / região e gostaria de solicitar um orçamento com a JLH Planejados.",
  },
  {
    slug: "moveis-planejados-jundiai",
    shortLabel: "Móveis Planejados em Jundiaí",
    group: "cidade",
    metaTitle: "Móveis Planejados em Jundiaí — Marcenaria JLH",
    metaDescription:
      "Móveis planejados em Jundiaí com marcenaria própria vizinha em Campo Limpo Paulista. Cozinhas, closets, áreas gourmet e painéis sob medida com nota 5,0 no Google e 5+ anos de garantia.",
    keywords: [
      "móveis planejados em Jundiaí",
      "marcenaria em Jundiaí",
      "cozinha planejada Jundiaí",
      "closet sob medida Jundiaí",
      "JLH Planejados Jundiaí",
    ],
    h1: "Móveis planejados em Jundiaí com marcenaria própria e 5+ anos de garantia.",
    lead: "Atendimento presencial rápido em bairros e condomínios de Jundiaí — da medição na obra ao pós-venda direto com quem fabrica.",
    introParagraphs: [
      "Com oficina própria instalada ao lado de Jundiaí, na Vila Chacrinha em Campo Limpo Paulista, a JLH Planejados acompanha de perto obras residenciais, apartamentos na planta e reformas em toda a cidade de Jundiaí.",
      "Diferente de lojas intermediárias que apenas repassam pedidos, aqui o proprietário e a equipe técnica acompanham do levantamento de medidas à entrega conferida — motivo pelo qual mantemos nota 5,0 nas 66 avaliações reais do Google.",
    ],
    highlights: [
      {
        title: "Proximidade logística real com Jundiaí",
        detail:
          "Visitas técnicas para medição, conferência e pós-venda ágil sem depender de equipes terceirizadas.",
      },
      {
        title: "Projeto executivo completo antes de cortar",
        detail:
          "Você aprova vistas 3D, distribuição interna e acabamentos de MDF e ferragens com transparência.",
      },
      {
        title: "Residencial completo ou ambiente único",
        detail:
          "Cozinhas, áreas gourmet, closets, dormitórios, banheiros, home office e mobiliário comercial.",
      },
      {
        title: "Insumos de grandes marcas e 5+ anos de garantia",
        detail:
          "MDF 15mm/18mm e ferragens com amortecimento com cobertura real de estrutura e acabamento.",
      },
    ],
    recommendedMaterials: ["louro-freijo", "grafite", "fendi", "carvalho-brun"],
    recommendedHardwareId: "invisivel-slow",
    gallery: [
      {
        src: "/images/projetos/area-gourmet-ilha-v2.webp",
        alt: "Área gourmet planejada com ilha e painel ripado executada pela JLH Planejados para Jundiaí e região",
        caption: "Área gourmet e cozinha integrada",
        orientation: "landscape",
      },
      {
        src: "/images/projetos/cozinhatop-v2.webp",
        alt: "Cozinha contemporânea sob medida com iluminação LED e gavetões foscos com cava executada pela JLH Planejados",
        caption: "Cozinha contemporânea com LED executada pela JLH",
        orientation: "portrait",
        objectPosition: "52% 50%",
      },
      {
        src: "/images/projetos/living-painel-v2.jpg",
        alt: "Living e estante com arcos usinados sob medida pela JLH Planejados",
        caption: "Living e estantes sob medida",
        orientation: "landscape",
      },
    ],
    reviewIndices: [1, 2],
    faqs: [
      {
        id: "jundiai-bairros",
        question: "Vocês atendem todos os bairros e condomínios de Jundiaí?",
        answer:
          "Sim. Atendemos toda a cidade de Jundiaí (apartamentos novos, casas em condomínios e imóveis em reforma), além de Louveira, Itupeva, Várzea Paulista e Cabreúva.",
      },
      {
        id: "jundiai-visita",
        question: "Como agendar medição em Jundiaí?",
        answer:
          "Chame pelo WhatsApp (11) 99556-2828 enviando a planta ou fotos do imóvel. Combinamos o orçamento preliminar e agendamos a visita técnica presencial.",
      },
      {
        id: "jundiai-fabricacao",
        question: "Onde fica a marcenaria da JLH Planejados?",
        answer:
          "Nossa oficina fica na R. das Américas, 60 — Vila Chacrinha (Botujuru), Campo Limpo Paulista, a poucos minutos de Jundiaí.",
      },
      {
        id: "jundiai-garantia",
        question: "Se precisar ajustar uma porta meses depois em Jundiaí, vocês atendem?",
        answer:
          "Sim. Nosso pós-venda é direto com a marcenaria própria e a garantia cobre mais de 5 anos em estrutura e acabamento.",
      },
    ],
    whatsappPrefill:
      "Olá! Tenho um projeto em Jundiaí e gostaria de solicitar um orçamento com a JLH Planejados.",
  },
];

export function getSeoLandingPage(slug: string): SeoLandingPageData | undefined {
  return SEO_LANDING_PAGES.find((page) => page.slug === slug);
}
