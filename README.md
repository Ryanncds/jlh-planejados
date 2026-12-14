# JLH Planejados — Site Institucional

Site institucional da **JLH Planejados** (marcenaria de móveis planejados sob medida em Campo Limpo Paulista, atendendo Jundiaí e região).

**Site oficial:** [https://jlhplanejados.com.br](https://jlhplanejados.com.br)

## Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Cache Components) + React 19 + TypeScript
- **Estilo & Motion:** Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Motion
- **Elemento 3D:** Three.js (`GuaranteeMedal3D`) com fallback seguro
- **Otimização de mídia:** `next/image` (AVIF/WebP) e vídeo MP4 servido localmente

## Arquitetura e Recursos

- **Páginas e SEO Local:** Página inicial (`/`) e 6 landing pages estáticas segmentadas (`/cozinhas-planejadas`, `/areas-gourmet`, `/closets-e-dormitorios`, `/salas-e-paineis`, `/moveis-planejados-jundiai`, `/moveis-planejados-campo-limpo-paulista`), além de `/privacidade` e `/cookies` com `noindex`.
- **Agentic Web:** Suporte a negociação de conteúdo (`Accept: text/markdown`) via `src/proxy.ts` + `/api/markdown` e manifesto `/llms.txt`.
- **Segurança & Privacidade:** Headers de hardening em `next.config.ts` (CSP restritiva, HSTS, `X-Frame-Options: DENY`, `COOP: same-origin`, `Permissions-Policy`), sanitização de entradas para montagem da mensagem de WhatsApp e banner de consentimento compatível com LGPD / Google Consent Mode v2.

## Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
npm run test:agentic
```

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` caso queira configurar valores locais:

- `NEXT_PUBLIC_SITE_URL`: URL pública canônica do site.
- `NEXT_PUBLIC_GA_ID`: ID do Google Analytics 4 (opcional).
- `NEXT_PUBLIC_GOOGLE_ADS_ID`: ID do Google Ads (opcional).
- `NEXT_PUBLIC_GSC_VERIFICATION`: Token de verificação do Google Search Console (opcional).
- `INDEXNOW_KEY`: Chave do IndexNow usada pelo script `scripts/seo-boost.mjs` (opcional).
