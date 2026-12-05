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
    photo: "/images/projetos/area-gourmet-ilha-v2.webp",
    photoLabel: "Área gourmet com ripado amadeirado",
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
    photo: "/images/projetos/home-theater-ripado.webp",
    photoLabel: "Painel ripado com iluminação embutida",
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
    photo: "/images/projetos/living-painel-v2.jpg",
    photoLabel: "Living com estante e arcos sob medida",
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
    photo: "/images/projetos/dormitorio-closet-v2.jpg",
    photoLabel: "Dormitório e closet sob medida",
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
    photo: "/images/projetos/foto12-v2.webp",
    photoLabel: "Gabinete provençal branco sob medida",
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
    photo: "/images/projetos/cozinha-provencal-v2.webp",
    photoLabel: "Cozinha e cristaleiras claras",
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
    photo: "/images/projetos/foto10-v2.webp",
    photoLabel: "Cabeceira iluminada e nichos",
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
    photo: "/images/projetos/living-painel-v2.jpg",
    photoLabel: "Sala planejada com acabamentos neutros",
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
    photo: "/images/projetos/cozinha-grafite-v2.webp",
    photoLabel: "Cozinha planejada em grafite",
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
    photo: "/images/projetos/living-painel-v2.jpg",
    photoLabel: "Armários inferiores em tom oliva",
  },
];

export const HARDWARE_SYSTEMS: HardwareSystem[] = [
  {
    id: "invisivel-slow",
    title: "Corrediças invisíveis com amortecimento",
    brands: "Blum · Häfele · FGVTN",
    description:
      "Trilho oculto sob a gaveta, extração total e fechamento suave sem batidas — acabamento limpo por dentro e por fora.",
    finish: "Aço escovado / trilho oculto",
  },
  {
    id: "telescopica-reforcada",
    title: "Telescópicas reforçadas + dobradiças slow motion",
    brands: "FGVTN · Häfele · Hettich",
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

export const PROVENANCE_BRANDS = {
  boards: ["Duratex", "Guararapes", "Arauco", "Berneck", "Eucatex", "Rehau"],
  hardware: ["Blum", "Häfele", "FGVTN", "Rometal", "Hettich"],
  distributor: "Madeiranit",
  legalNotice:
    "Utilizamos chapas de MDF 15mm e 18mm, fitas de borda e ferragens de grandes marcas adquiridas via distribuição especializada (como Madeiranit). As marcas citadas pertencem aos seus respectivos titulares e têm caráter exclusivamente informativo sobre a procedência dos insumos empregados.",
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
  {
    author: "Mayla Brito",
    dateLabel: "3 anos atrás",
    text: "Super recomendo! Excelente profissional, atencioso e prestativo, material de qualidade e agilidade na entrega! Não tenho do que reclamar, só agradecer.",
  },
  {
    author: "Amauri Lucca",
    dateLabel: "3 anos atrás",
    text: "Excelente trabalho, ficou muito bem feito, lindo demais, recomendo a todos. A entrega então, nem imaginava que ia sair dentro do prazo dado de 20 dias — saiu antes, em apenas 9 dias.",
  },
  {
    author: "Leila Godoy",
    dateLabel: "6 anos atrás",
    text: "Profissional competente, pontual e muito detalhista, material de ótima qualidade. Recomendo o trabalho da empresa, além do preço justo. Amei a minha cozinha.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: "cidades-atendidas",
    question: "Quais cidades a JLH Planejados atende?",
    answer:
      "Nossa marcenaria própria fica em Campo Limpo Paulista (Vila Chacrinha / Botujuru) e atendemos toda a região: Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva, com medição presencial na obra e montagem pela nossa própria equipe.",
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
      "Trabalhamos com chapas de MDF 15mm e 18mm, fitas de borda em ABS/PVC e ferragens com amortecimento de fabricantes reconhecidos — como Duratex, Guararapes, Arauco, Berneck, Eucatex, Rehau, Blum, Häfele, FGVTN, Rometal e Hettich — adquiridos via distribuição especializada como a Madeiranit.",
  },
  {
    id: "garantia-pos-venda",
    question: "Qual é a garantia e como funciona o pós-venda?",
    answer:
      "Oferecemos mais de 5 anos de garantia estrutural e de acabamento na marcenaria executada pela JLH, além de pós-venda direto com a nossa própria equipe para regulagens de portas, corrediças e ajustes sempre que necessário.",
  },
  {
    id: "fabricacao-propria",
    question: "A fabricação e a instalação são próprias ou terceirizadas?",
    answer:
      "Todo o processo é executado pela nossa própria estrutura: medição presencial, projeto executivo em 3D, corte e usinagem na oficina em Campo Limpo Paulista e montagem feita diretamente pela equipe da JLH, sem terceirizar a instalação.",
  },
  {
    id: "um-ambiente-ou-casa-toda",
    question: "Vocês fazem apenas um ambiente ou somente a casa completa?",
    answer:
      "Atendemos tanto projetos completos de apartamentos e casas quanto ambientes específicos sob medida — como cozinha planejada, área gourmet, closet, dormitório, painel de sala, banheiro ou mobiliário comercial.",
  },
];
