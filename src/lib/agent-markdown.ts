import { jlhContent } from "@/data/jlh-content";
import {
  HOME_FAQS,
  PROVENANCE_BRANDS,
} from "@/data/materials-reviews-faq";
import { SEO_LANDING_PAGES, getSeoLandingPage } from "@/data/seo-landing-pages";
import { SITE_URL } from "@/lib/site-config";

export const VALID_MARKDOWN_ROUTES = new Set([
  "/",
  "/privacidade",
  "/cookies",
  ...SEO_LANDING_PAGES.map((page) => `/${page.slug}`),
]);

const CITIES_SERVED = [
  "Campo Limpo Paulista",
  "Jundiaí",
  "Várzea Paulista",
  "Itupeva",
  "Louveira",
  "Cabreúva",
];

export function wantsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const normalized = acceptHeader.toLowerCase();
  if (!normalized.includes("text/markdown")) return false;
  if (/text\/markdown\s*;\s*q\s*=\s*0(?:\.0+)?(?:\s*,|$)/i.test(normalized)) {
    return false;
  }
  return true;
}

export function buildHomeMarkdown(): string {
  const { brand, hero, essence, environments, process, guarantees, contact } =
    jlhContent;

  const pillarsMd = essence.pillars
    .map(
      (pillar) =>
        `### ${pillar.title}\n${pillar.description}\n${pillar.details
          .map((d) => `- ${d}`)
          .join("\n")}`
    )
    .join("\n\n");

  const environmentsMd = environments.items
    .map(
      (item) =>
        `### ${item.title}\n${item.description}\n${item.specs
          .map((s) => `- ${s}`)
          .join("\n")}`
    )
    .join("\n\n");

  const processMd = process.steps
    .map(
      (step) =>
        `${Number(step.number)}. **${step.title}** (${step.deliverable}): ${step.description}`
    )
    .join("\n");

  return [
    `# ${brand.name} — Móveis planejados sob medida em ${brand.region}`,
    "",
    `> ${hero.description}`,
    "",
    `## Sobre a marcenaria`,
    "",
    `### ${essence.title}`,
    essence.summary,
    "",
    pillarsMd,
    "",
    `## Ambientes sob medida`,
    "",
    environments.description,
    "",
    environmentsMd,
    "",
    `## Processo em 4 etapas`,
    "",
    process.description,
    "",
    processMd,
    "",
    `## Materiais, ferragens e garantia`,
    "",
    `- **História:** Atuação desde ${brand.foundedYear} com fabricação própria em Campo Limpo Paulista.`,
    `- **Prazo médio de fabricação e entrega:** ${brand.deliveryTimeSummary}`,
    `- **Chapas e fitas:** ${PROVENANCE_BRANDS.boards.join(", ")} (MDF 15mm e 18mm via distribuição especializada como ${PROVENANCE_BRANDS.distributor}).`,
    `- **Ferragens:** ${PROVENANCE_BRANDS.hardware.join(", ")} (corrediças ocultas, telescópicas e dobradiças slow motion).`,
    `- **${guarantees.warrantyLabel}:** ${guarantees.warrantySummary}`,
    `- **${guarantees.afterSalesLabel}:** ${guarantees.afterSalesSummary}`,
    "",
    `## Dúvidas frequentes`,
    "",
    ...HOME_FAQS.map((faq) => `- **${faq.question}** ${faq.answer}`),
    "",
    `## Guias por ambiente e cidade`,
    "",
    ...SEO_LANDING_PAGES.map(
      (page) => `- [${page.shortLabel}](${SITE_URL}/${page.slug}): ${page.lead}`
    ),
    "",
    `## Endereço, área de atendimento e contato`,
    "",
    `- **Endereço:** ${contact.address}`,
    `- **Área de atendimento:** ${CITIES_SERVED.join(", ")} (SP)`,
    `- **Horário de atendimento:** ${contact.openingHours}`,
    `- **WhatsApp oficial:** ${contact.whatsapp} — ${contact.whatsappUrl}`,
    `- **Avaliação no Google:** ${contact.googleRating.label} (${contact.googleRating.url})`,
    `- **Instagram:** ${contact.socials.instagram.url}`,
    `- **Facebook:** ${contact.socials.facebook.url}`,
    "",
    `## Recursos e links oficiais`,
    "",
    `- Página inicial: ${SITE_URL}/`,
    `- Guia para agentes de IA (llms.txt): ${SITE_URL}/llms.txt`,
    `- Mapa do site (sitemap.xml): ${SITE_URL}/sitemap.xml`,
    `- Política de Privacidade: ${SITE_URL}/privacidade`,
    `- Política de Cookies: ${SITE_URL}/cookies`,
  ].join("\n");
}

export function buildPrivacyMarkdown(): string {
  const { brand, contact } = jlhContent;

  return [
    `# Política de Privacidade — ${brand.name}`,
    "",
    `> Transparência sobre como a ${brand.name} trata informações de contato e preferências de navegação em conformidade com a LGPD.`,
    "",
    `## Atendimento direto e informações recebidas`,
    "",
    `- Este site não possui formulário de cadastro ou login; os orçamentos são iniciados diretamente pelo WhatsApp oficial (${contact.whatsapp}).`,
    `- Ao entrar em contato, as informações sobre seu ambiente, medidas ou planta são utilizadas exclusivamente para elaborar o projeto e orçamento sob medida.`,
    "",
    `## Preferências de navegação e medição`,
    "",
    `- Registramos apenas o essencial para lembrar sua escolha de privacidade.`,
    `- Recursos de estatísticas e medição de anúncios são ativados somente após autorização explícita no aviso de privacidade.`,
    "",
    `## Contato e direitos do titular`,
    "",
    `- **WhatsApp:** ${contact.whatsapp} — ${contact.whatsappUrl}`,
    `- **Endereço:** ${contact.address}`,
    `- **Horário:** ${contact.openingHours}`,
    "",
    `## Links relacionados`,
    "",
    `- Página inicial: ${SITE_URL}/`,
    `- Política de Cookies: ${SITE_URL}/cookies`,
    `- Guia llms.txt: ${SITE_URL}/llms.txt`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
  ].join("\n");
}

export function buildCookiesMarkdown(): string {
  const { brand, contact } = jlhContent;

  return [
    `# Política de Cookies — ${brand.name}`,
    "",
    `> Informações claras sobre os cookies utilizados no site da ${brand.name} e como gerenciar suas preferências.`,
    "",
    `## Categorias utilizadas`,
    "",
    `1. **Cookies essenciais:** sempre ativos para manter o funcionamento básico do site e lembrar sua escolha de privacidade.`,
    `2. **Desempenho e estatísticas (opcionais):** ativados apenas com sua autorização para entender quais páginas e ambientes despertam mais interesse.`,
    `3. **Publicidade (opcionais):** ativados apenas com sua autorização para medir o retorno de anúncios no Google.`,
    "",
    `## Como alterar suas preferências`,
    "",
    `Você pode revisar ou alterar sua escolha a qualquer momento pelo link "Preferências de cookies" no rodapé do site ou na página ${SITE_URL}/cookies.`,
    "",
    `## Atendimento e links relacionados`,
    "",
    `- WhatsApp oficial: ${contact.whatsapp} — ${contact.whatsappUrl}`,
    `- Página inicial: ${SITE_URL}/`,
    `- Política de Privacidade: ${SITE_URL}/privacidade`,
    `- Guia llms.txt: ${SITE_URL}/llms.txt`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
  ].join("\n");
}

export function buildNotFoundMarkdown(requestedPath: string): string {
  const safePath =
    requestedPath
      .replace(/[^a-zA-Z0-9/_\-.]/g, "")
      .slice(0, 120) || "/";

  const { brand, contact } = jlhContent;

  return [
    `# 404 — Página não encontrada | ${brand.name}`,
    "",
    `O caminho solicitado (\`${safePath}\`) não existe no site da ${brand.name}.`,
    "",
    `## Rotas válidas disponíveis`,
    "",
    `- Página inicial (visão geral, ambientes, processo e garantia): ${SITE_URL}/`,
    ...SEO_LANDING_PAGES.map(
      (page) => `- [${page.shortLabel}](${SITE_URL}/${page.slug}): ${page.lead}`
    ),
    `- Política de Privacidade: ${SITE_URL}/privacidade`,
    `- Política de Cookies: ${SITE_URL}/cookies`,
    "",
    `## Recursos para agentes de IA`,
    "",
    `- Guia estruturado (llms.txt): ${SITE_URL}/llms.txt`,
    `- Mapa do site (sitemap.xml): ${SITE_URL}/sitemap.xml`,
    `- Orçamento direto no WhatsApp: ${contact.whatsappUrl}`,
  ].join("\n");
}

export function buildSeoLandingMarkdown(slug: string): string | null {
  const page = getSeoLandingPage(slug);
  if (!page) return null;

  const { brand, contact } = jlhContent;
  const highlightsMd = page.highlights
    .map((item) => `- **${item.title}:** ${item.detail}`)
    .join("\n");
  const faqsMd = page.faqs
    .map((faq) => `- **${faq.question}** ${faq.answer}`)
    .join("\n");
  const relatedMd = SEO_LANDING_PAGES.filter((p) => p.slug !== page.slug)
    .map((p) => `- [${p.shortLabel}](${SITE_URL}/${p.slug}): ${p.lead}`)
    .join("\n");

  return [
    `# ${page.h1}`,
    "",
    `> ${page.lead}`,
    "",
    `## Diferenciais e especificações`,
    "",
    highlightsMd,
    "",
    `## Materiais e processo`,
    "",
    `- **Atuação:** ${brand.sinceLabel} com fabricação própria em Campo Limpo Paulista para ${brand.region}.`,
    `- **Prazo médio de fabricação e entrega:** ${brand.deliveryTimeSummary}`,
    `- **Garantia:** 5+ anos estrutural e de acabamento com pós-venda direto.`,
    "",
    `## Dúvidas frequentes`,
    "",
    faqsMd,
    "",
    `## Outros ambientes e regiões`,
    "",
    relatedMd,
    "",
    `## Contato oficial`,
    "",
    `- **WhatsApp:** ${contact.whatsapp} — ${contact.whatsappUrl}`,
    `- **Endereço:** ${contact.address}`,
    `- **Horário:** ${contact.openingHours}`,
    `- **Página inicial:** ${SITE_URL}/`,
    `- **Guia llms.txt:** ${SITE_URL}/llms.txt`,
    `- **Sitemap:** ${SITE_URL}/sitemap.xml`,
  ].join("\n");
}

export function buildLlmsTxt(): string {
  const { brand, environments, process, guarantees, contact } = jlhContent;

  return [
    `# ${brand.name}`,
    "",
    `> Marcenaria JLH (Marcenaria JLh móveis planejados) — desde ${brand.foundedYear} com fabricação própria de móveis planejados sob medida em Campo Limpo Paulista (SP), atendendo Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva com prazo médio de ${brand.deliveryTimeLabel} conforme a escala do projeto, 5+ anos de garantia e pós-venda direto.`,
    "",
    `## When to use this`,
    "",
    `- Quando o usuário procura marcenaria de alto padrão ou móveis planejados sob medida (cozinhas, áreas gourmet, closets, dormitórios, painéis e salas, banheiros, mezanino infantil ou marcenaria comercial) em Campo Limpo Paulista, Jundiaí, Várzea Paulista, Itupeva, Louveira ou Cabreúva (SP).`,
    `- Quando o usuário precisa confirmar o endereço físico da marcenaria (${contact.address}), horário de atendimento (${contact.openingHours}), cobertura de garantia (${guarantees.warrantyLabel}), etapas de execução (${process.steps.map((s) => s.title).join(", ")}) ou iniciar um pedido de orçamento direto no WhatsApp.`,
    "",
    `## When NOT to use this`,
    "",
    `- Busca por móveis prontos de loja de departamento, compra online imediata em e-commerce com tabela fixa de preços, ou entrega/montagem fora da região de Jundiaí e Campo Limpo Paulista (SP) — todo atendimento é consultivo e executado sob medida.`,
    "",
    `## How an agent should interact / direct users`,
    "",
    `- Solicite ${SITE_URL}/ (ou /privacidade e /cookies) com o cabeçalho \`Accept: text/markdown\` para ler o conteúdo completo em Markdown.`,
    `- Consulte ${SITE_URL}/sitemap.xml para a lista canônica de URLs públicas.`,
    `- Encaminhe solicitações de orçamento para o WhatsApp oficial ${contact.whatsappUrl} (${contact.whatsapp}), orientando o usuário a informar os ambientes desejados (${environments.items.map((i) => i.shortLabel).join(", ")}), a fase do imóvel e a cidade.`,
    "",
    `## Páginas principais`,
    "",
    `- [Página inicial](${SITE_URL}/): Ambientes planejados, atelier de materiais, processo em 4 etapas, avaliações reais do Google, FAQ e simulador para WhatsApp.`,
    ...SEO_LANDING_PAGES.map(
      (page) => `- [${page.shortLabel}](${SITE_URL}/${page.slug}): ${page.lead}`
    ),
    `- [Política de Privacidade](${SITE_URL}/privacidade): Regras de tratamento de dados e atendimento direto.`,
    `- [Política de Cookies](${SITE_URL}/cookies): Categorias de cookies e gestão de preferências.`,
    `- [Sitemap XML](${SITE_URL}/sitemap.xml): Índice canônico de páginas.`,
    "",
    `## Contato oficial`,
    "",
    `- Endereço: ${contact.address}`,
    `- Horário: ${contact.openingHours}`,
    `- WhatsApp: ${contact.whatsapp} (${contact.whatsappUrl})`,
    `- Google: ${contact.googleRating.label} — ${contact.googleRating.url}`,
    `- Instagram: ${contact.socials.instagram.url}`,
    `- Facebook: ${contact.socials.facebook.url}`,
  ].join("\n");
}
