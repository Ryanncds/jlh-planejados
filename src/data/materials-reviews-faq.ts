export type MaterialFamily = "amadeirado" | "unicolor";

export interface MaterialSwatch {
  id: string;
  name: string;
  family: MaterialFamily;
  familyLabel: "Amadeirado" | "Unicolor";
  brands: string;
  baseHex: string;
  grainHex?: string;
  tone: "light" | "mid" | "warm" | "dark";
  note: string;
  photo: string;
  photoLabel: string;
}

export interface CuratedPalette {
  id: string;
  name: string;
  primaryId: string;
  contrastId: string;
  hardwareId: string;
  photo: string;
  photoLabel: string;
  description: string;
}

export interface BrandShowcaseItem {
  name: string;
  category: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  scaleClass?: string;
}

export interface HardwareSystem {
  id: string;
  title: string;
  brands: string;
  description: string;
  finish: string;
}

export interface GoogleReviewItem {
  author: string;
  dateLabel: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: "louro-freijo",
    name: "Louro Freijó",
    family: "amadeirado",
    familyLabel: "Amadeirado",
    brands: "Berneck · Arauco · Eucatex",
    baseHex: "#9E754F",
    grainHex: "#7B5634",
    tone: "warm",
    note: "Veio quente amendoado, muito escolhido para áreas gourmet, painéis ripados e cozinhas.",
    photo: "/images/materiais/paleta-freijo-grafite.webp",
    photoLabel: "Ripado Louro Freijó com composição arquitetônica",
  },
  {
    id: "freijo-puro",
    name: "Freijó Puro",
    family: "amadeirado",
    familyLabel: "Amadeirado",
    brands: "Duratex",
    baseHex: "#8D6540",
    grainHex: "#694729",
    tone: "warm",
    note: "Madeira natural com nuance dourada para composições acolhedoras com pedras claras ou grafite.",
    photo: "/images/materiais/paleta-freijo-fendi.webp",
    photoLabel: "Painel ripado Freijó Puro com iluminação indireta",
  },
  {
    id: "carvalho-brun",
    name: "Carvalho Brun",
    family: "amadeirado",
    familyLabel: "Amadeirado",
    brands: "Duratex",
    baseHex: "#5B4636",
    grainHex: "#3D2D21",
    tone: "dark",
    note: "Amadeirado profundo e sóbrio, ideal para estantes, closets e marcenaria de presença.",
    photo: "/images/materiais/paleta-carvalho-oliva.webp",
    photoLabel: "Estante e nichos em Carvalho Brun sob medida",
  },
  {
    id: "nogueira-ashi",
    name: "Nogueira Ashi",
    family: "amadeirado",
    familyLabel: "Amadeirado",
    brands: "Duratex",
    baseHex: "#6B513D",
    grainHex: "#4B3626",
    tone: "dark",
    note: "Textura marcada e elegante para painéis de sala, cabeceiras e balcões.",
    photo: "/images/materiais/paleta-nogueira-gianduia.webp",
    photoLabel: "Closet em Nogueira Ashi com perfis em bronze",
  },
  {
    id: "branco-texturizado",
    name: "Branco Texturizado",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Guararapes · Berneck",
    baseHex: "#F2F0EB",
    tone: "light",
    note: "Acabamento limpo e resistente, base clássica de estruturas internas, banheiros e cozinhas iluminadas.",
    photo: "/images/materiais/paleta-branco-cristal.webp",
    photoLabel: "Marcenaria clara em Branco Texturizado",
  },
  {
    id: "cristal",
    name: "Cristal",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Duratex",
    baseHex: "#D8D6D0",
    tone: "light",
    note: "Off-white levemente acinzentado para ambientes claros sem o contraste rígido do branco puro.",
    photo: "/images/materiais/cor-cristal.webp",
    photoLabel: "Armários e cristaleira em Cristal acetinado",
  },
  {
    id: "fendi",
    name: "Fendi",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Guararapes",
    baseHex: "#A99E91",
    tone: "mid",
    note: "Taupe equilibrado entre o cinza e o bege; conversa com facilidade com qualquer amadeirado.",
    photo: "/images/materiais/cor-fendi.webp",
    photoLabel: "Cabeceira e criados em Fendi fosco com LED",
  },
  {
    id: "gianduia",
    name: "Gianduia",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Duratex",
    baseHex: "#8E7F73",
    tone: "mid",
    note: "Tom acastanhado aveludado muito usado em dormitórios, closets e cozinhas contemporâneas.",
    photo: "/images/materiais/cor-gianduia.webp",
    photoLabel: "Closet e gaveteiro em Gianduia aveludado",
  },
  {
    id: "grafite",
    name: "Grafite",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Guararapes",
    baseHex: "#3B3C3E",
    tone: "dark",
    note: "Cinza escuro arquitetônico para cozinhas modernas, dormitórios completos e detalhes de contraste.",
    photo: "/images/materiais/cor-grafite.webp",
    photoLabel: "Cozinha contemporânea em Grafite arquitetônico",
  },
  {
    id: "verde-oliva",
    name: "Verde Oliva",
    family: "unicolor",
    familyLabel: "Unicolor",
    brands: "Linha Tendência",
    baseHex: "#5E6857",
    tone: "dark",
    note: "Cor autoral suave que valoriza projetos de sala, cozinha e cantinhos especiais com madeira natural.",
    photo: "/images/materiais/cor-verde-oliva.webp",
    photoLabel: "Armários em Verde Oliva fosco com puxadores discretos",
  },
];

export const CURATED_PALETTES: CuratedPalette[] = [
  {
    id: "freijo-grafite",
    name: "Freijó & Grafite",
    primaryId: "louro-freijo",
    contrastId: "grafite",
    hardwareId: "invisivel-slow",
    photo: "/images/materiais/paleta-freijo-grafite.webp",
    photoLabel: "Cozinha gourmet em Louro Freijó & Grafite",
    description:
      "Contraste arquitetônico entre madeira quente e cinza escuro fosco — favorito para cozinhas e áreas gourmet.",
  },
  {
    id: "carvalho-oliva",
    name: "Carvalho & Oliva",
    primaryId: "carvalho-brun",
    contrastId: "verde-oliva",
    hardwareId: "invisivel-slow",
    photo: "/images/materiais/paleta-carvalho-oliva.webp",
    photoLabel: "Living com estante Carvalho Brun & Verde Oliva",
    description:
      "Composição autoral para livings, estantes e cristaleiras com presença acolhedora.",
  },
  {
    id: "freijo-fendi",
    name: "Freijó & Fendi",
    primaryId: "freijo-puro",
    contrastId: "fendi",
    hardwareId: "invisivel-slow",
    photo: "/images/materiais/paleta-freijo-fendi.webp",
    photoLabel: "Painel ripado Freijó Puro & Fendi com LED",
    description:
      "Equilíbrio neutro e iluminado entre ripado natural e taupe suave para salas e dormitórios.",
  },
  {
    id: "branco-cristal",
    name: "Branco & Cristal",
    primaryId: "branco-texturizado",
    contrastId: "cristal",
    hardwareId: "telescopica-reforcada",
    photo: "/images/materiais/paleta-branco-cristal.webp",
    photoLabel: "Marcenaria clara em Branco Texturizado & Cristal",
    description:
      "Leveza clássica para banheiros, lavanderias e cozinhas claras com fácil manutenção.",
  },
  {
    id: "nogueira-gianduia",
    name: "Nogueira & Gianduia",
    primaryId: "nogueira-ashi",
    contrastId: "gianduia",
    hardwareId: "deslizante-portas",
    photo: "/images/materiais/paleta-nogueira-gianduia.webp",
    photoLabel: "Closet sob medida em Nogueira Ashi & Gianduia",
    description:
      "Tons quentes e sofisticados desenhados para closets, cabeceiras e dormitórios completos.",
  },
];

export const HARDWARE_SYSTEMS: HardwareSystem[] = [
  {
    id: "invisivel-slow",
    title: "Corrediças invisíveis com amortecimento",
    brands: "Blum · Häfele · FGV",
    description:
      "Trilho oculto sob a gaveta, extração total e fechamento suave sem batidas — acabamento limpo por dentro e por fora.",
    finish: "Aço escovado / trilho oculto",
  },
  {
    id: "telescopica-reforcada",
    title: "Telescópicas reforçadas + dobradiças slow motion",
    brands: "FGV · Häfele · Hettich",
    description:
      "Extração total de alta carga para gavetões de cozinha e dobradiças com sistema click e amortecedor integrado.",
    finish: "Aço zincado / níquel fosco",
  },
  {
    id: "deslizante-portas",
    title: "Sistemas deslizantes para portas de correr",
    brands: "Rometal · Häfele",
    description:
      "Roldanas suaves com amortecimento de abertura e fechamento e sistema antidescarrilamento para closets e roupeiros.",
    finish: "Alumínio anodizado / preto fosco",
  },
];

export const BRAND_SHOWCASE_ITEMS: BrandShowcaseItem[] = [
  {
    name: "Madeiranit",
    category: "Distribuidor de insumos",
    logoSrc: "/images/marcas/madeiranit.svg",
    logoWidth: 259,
    logoHeight: 40,
    scaleClass: "max-h-[22px]",
  },
  {
    name: "Duratex",
    category: "Chapas MDF",
    logoSrc: "/images/marcas/duratex.svg",
    logoWidth: 120,
    logoHeight: 24,
    scaleClass: "max-h-[20px]",
  },
  {
    name: "Guararapes",
    category: "Painéis MDF",
    logoSrc: "/images/marcas/guararapes.png",
    logoWidth: 181,
    logoHeight: 50,
    scaleClass: "max-h-[26px]",
  },
  {
    name: "Arauco",
    category: "Painéis & madeirados",
    logoSrc: "/images/marcas/arauco.png",
    logoWidth: 479,
    logoHeight: 78,
    scaleClass: "max-h-[19px]",
  },
  {
    name: "Berneck",
    category: "Painéis & MDF",
    logoSrc: "/images/marcas/berneck.png",
    logoWidth: 177,
    logoHeight: 32,
    scaleClass: "max-h-[22px]",
  },
  {
    name: "Blum",
    category: "Ferragens de precisão",
    logoSrc: "/images/marcas/blum.svg",
    logoWidth: 143,
    logoHeight: 39,
    scaleClass: "max-h-[22px]",
  },
  {
    name: "Häfele",
    category: "Amortecimento",
    logoSrc: "/images/marcas/hafele.svg",
    logoWidth: 893,
    logoHeight: 153,
    scaleClass: "max-h-[18px]",
  },
  {
    name: "FGV",
    category: "Corrediças & dobradiças",
    logoSrc: "/images/marcas/fgvtn.png",
    logoWidth: 117,
    logoHeight: 71,
    scaleClass: "max-h-[24px]",
  },
  {
    name: "Rometal",
    category: "Portas deslizantes",
    logoSrc: "/images/marcas/rometal.svg",
    logoWidth: 136,
    logoHeight: 32,
    scaleClass: "max-h-[22px]",
  },
  {
    name: "Hettich",
    category: "Articulação & trilhos",
    logoSrc: "/images/marcas/hettich.svg",
    logoWidth: 145,
    logoHeight: 91,
    scaleClass: "max-h-[28px]",
  },
];

export const PROVENANCE_BRANDS = {
  boards: ["Duratex", "Guararapes", "Arauco", "Berneck", "Eucatex", "Rehau"],
  hardware: ["Blum", "Häfele", "FGV", "Rometal", "Hettich"],
  distributor: "Madeiranit",
  legalNotice:
    "Utilizamos chapas de MDF 15mm e 18mm, fitas de borda e ferragens originais em nossos projetos. As marcas e logotipos acima pertencem a seus respectivos titulares e são exibidos em caráter estritamente informativo sobre a procedência dos insumos aplicados (LPI, art. 132).",
} as const;

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: "Evelyn Santos",
    dateLabel: "6 meses atrás",
    text: "Trabalho impecável, meu forno ficou perfeito. Instaladores super atenciosos e cuidadosos. Ótimo acabamento. Atendimento top. Super recomendo.",
  },
  {
    author: "Graziela Perugini",
    dateLabel: "10 meses atrás",
    text: "O serviço foi muito bem executado e o atendimento, excelente. Preço justo. O proprietário acompanha toda a instalação dos armários e realiza o acabamento completo, inclusive ajudando na reparação de outros serviços. Melhor escolha que fizemos ao chamá-lo. Parabéns!",
  },
  {
    author: "Mirian Ferraz",
    dateLabel: "1 ano atrás",
    text: "Excelente profissional, comprometido, respeita os prazos, preço justo. O desafio desse trabalho foi instalar uma lava-louça em um armário que já existia, e o Júlio conseguiu executar o trabalho com excelência — nem parece que a lava-louça foi encaixada em um antigo paneleiro.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: "cidades-atendidas",
    question: "Quais cidades a JLH Planejados atende?",
    answer:
      "Atendemos Jundiaí e região — incluindo Campo Limpo Paulista (onde fica nossa marcenaria própria), Várzea Paulista, Itupeva, Louveira e Cabreúva — com medição presencial na obra e montagem feita pela nossa própria equipe.",
  },
  {
    id: "como-pedir-orcamento",
    question: "Como funciona o orçamento e a medição técnica?",
    answer:
      "Você pode enviar sua planta, medidas aproximadas ou fotos do espaço pelo WhatsApp (11) 99556-2828. Alinhamos os ambientes e acabamentos desejados e agendamos a visita técnica no local para conferir prumo, esquadro e pontos elétricos e hidráulicos antes do corte.",
  },
  {
    id: "materiais-ferragens",
    question: "Quais marcas de MDF e ferragens são utilizadas nos móveis?",
    answer:
      "Trabalhamos com chapas de MDF 15mm e 18mm, fitas de borda em ABS/PVC e ferragens com amortecimento de fabricantes reconhecidos — Duratex, Guararapes, Arauco, Berneck, Eucatex, Rehau, Blum, Häfele, FGV, Rometal e Hettich — adquiridos junto a distribuidores especializados.",
  },
  {
    id: "garantia-pos-venda",
    question: "Qual é a garantia e como funciona o pós-venda?",
    answer:
      "Oferecemos mais de 5 anos de garantia estrutural e de acabamento na marcenaria executada pela JLH em Jundiaí e região, além de pós-venda direto com a nossa própria equipe para regulagens de portas, corrediças e ajustes sempre que necessário.",
  },
  {
    id: "fabricacao-propria",
    question: "A fabricação e a instalação são próprias ou terceirizadas?",
    answer:
      "Desde 2013, todo o processo é executado pela nossa própria estrutura: medição presencial, projeto executivo em 3D, corte e usinagem na oficina em Campo Limpo Paulista e montagem feita diretamente pela equipe da JLH em Jundiaí e região, sem terceirizar a instalação.",
  },
  {
    id: "prazo-fabricacao-entrega",
    question: "Qual é o prazo médio de fabricação e entrega?",
    answer:
      "O prazo médio de fabricação e entrega varia de 1 a 3 meses, dependendo da escala, da quantidade de ambientes e do detalhamento técnico do projeto. A previsão exata é alinhada no fechamento do projeto executivo.",
  },
  {
    id: "um-ambiente-ou-casa-toda",
    question: "Vocês fazem apenas um ambiente ou somente a casa completa?",
    answer:
      "Atendemos tanto projetos completos de apartamentos e casas quanto ambientes específicos sob medida — como cozinha planejada, área gourmet, closet, dormitório, painel de sala, banheiro ou mobiliário comercial.",
  },
];
