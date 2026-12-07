import process from "node:process";

const HOST = "www.jlhplanejados.com.br";
const SITE_URL = `https://${HOST}`;
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || "").trim();
const KEY_URL = INDEXNOW_KEY ? `${SITE_URL}/${INDEXNOW_KEY}.txt` : "";

const EXPECTED_LANDING_SLUGS = [
  "cozinhas-planejadas",
  "areas-gourmet",
  "closets-e-dormitorios",
  "salas-e-paineis",
  "moveis-planejados-jundiai",
  "moveis-planejados-campo-limpo-paulista",
];

const results = [];

function record(status, check, detail) {
  results.push({ status, check, detail });
  const tag =
    status === "PASS" ? "[PASS]" : status === "WARN" ? "[WARN]" : "[FAIL]";
  console.log(`${tag} ${check}: ${detail}`);
}

async function fetchManual(url) {
  return fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(12000),
  });
}

async function fetchText(url, headers = {}) {
  const res = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  return { res, text };
}

function extractMeta(html, attrName, attrValue) {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re1 = new RegExp(
    `<meta[^>]*${attrName}=["']${escaped}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const re2 = new RegExp(
    `<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${escaped}["'][^>]*>`,
    "i"
  );
  return (html.match(re1)?.[1] ?? html.match(re2)?.[1] ?? "").trim();
}

async function checkRedirectsAndAssets() {
  console.log("\n1) Redirecionamentos e arquivos essenciais");

  for (const probe of [
    `http://jlhplanejados.com.br/`,
    `https://jlhplanejados.com.br/`,
  ]) {
    try {
      const hop1 = await fetchManual(probe);
      const location = hop1.headers.get("location") || "";
      const finalRes = await fetch(probe, {
        signal: AbortSignal.timeout(12000),
      });
      await finalRes.arrayBuffer();
      const ok =
        hop1.status >= 300 &&
        hop1.status < 400 &&
        location.startsWith("https://") &&
        finalRes.status === 200 &&
        finalRes.url === `${SITE_URL}/`;
      record(
        ok ? "PASS" : "FAIL",
        `Redirect ${probe}`,
        `HTTP ${hop1.status} -> ${location || "(sem Location)"} (final ${finalRes.status} ${finalRes.url})`
      );
    } catch (err) {
      record("FAIL", `Redirect ${probe}`, err.message);
    }
  }

  const endpoints = [
    ["Home /", `${SITE_URL}/`],
    ["robots.txt", `${SITE_URL}/robots.txt`],
    ["sitemap.xml", `${SITE_URL}/sitemap.xml`],
    ["favicon.ico", `${SITE_URL}/favicon.ico`],
    ["icon-192.png", `${SITE_URL}/icon-192.png`],
    ["llms.txt", `${SITE_URL}/llms.txt`],
    ...(KEY_URL ? [["IndexNow Key", KEY_URL]] : []),
  ];

  if (!INDEXNOW_KEY) {
    record(
      "WARN",
      "IndexNow Key",
      "variável INDEXNOW_KEY não definida; validação da chave ignorada"
    );
  }

  let sitemapXml = "";

  for (const [label, url] of endpoints) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "text/html,application/xml,text/plain,*/*" },
        signal: AbortSignal.timeout(12000),
      });
      if (label === "IndexNow Key") {
        const body = (await res.text()).trim();
        const ok = res.status === 200 && body === INDEXNOW_KEY;
        record(
          ok ? "PASS" : "FAIL",
          label,
          `HTTP ${res.status} | body=${ok ? "chave válida" : body.slice(0, 40)}`
        );
      } else if (label === "sitemap.xml") {
        sitemapXml = await res.text();
        record(
          res.status === 200 ? "PASS" : "FAIL",
          label,
          `HTTP ${res.status} (${sitemapXml.length} bytes)`
        );
      } else if (label === "llms.txt") {
        await res.arrayBuffer();
        const xRobots = res.headers.get("x-robots-tag") || "";
        const ok = res.status === 200 && /noindex/i.test(xRobots);
        record(
          ok ? "PASS" : "FAIL",
          label,
          `HTTP ${res.status} | x-robots-tag="${xRobots || "(ausente)"}"`
        );
      } else {
        await res.arrayBuffer();
        record(res.status === 200 ? "PASS" : "FAIL", label, `HTTP ${res.status}`);
      }
    } catch (err) {
      record("FAIL", label, err.message);
    }
  }

  return sitemapXml;
}

function parseSitemapUrls(sitemapXml) {
  const urls = [];
  const urlBlocks = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/gi)];
  for (const block of urlBlocks) {
    const locMatch = block[1].match(/^\s*<loc>([^<]+)<\/loc>/im) ||
      block[1].match(/<loc>([^<]+)<\/loc>/i);
    if (locMatch?.[1]) {
      urls.push(locMatch[1].trim());
    }
  }
  return Array.from(new Set(urls));
}

async function auditOnPageAndLegal() {
  console.log("\n2) Auditoria On-Page, JSON-LD e noindex");

  try {
    const { res, text: html } = await fetchText(`${SITE_URL}/`, {
      Accept: "text/html",
    });
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
    const description = extractMeta(html, "name", "description");
    const robots = extractMeta(html, "name", "robots");
    const ogImage = extractMeta(html, "property", "og:image");
    const canonical =
      html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ??
      "";
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(
      (m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    );
    const jsonLdMatches = [
      ...html.matchAll(
        /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
      ),
    ];

    record(
      res.status === 200 && title.length >= 25 && title.length <= 75
        ? "PASS"
        : "WARN",
      "Home <title>",
      `${title.length} chars — "${title}"`
    );
    record(
      description.length >= 110 && description.length <= 165 ? "PASS" : "WARN",
      "Home <meta description>",
      `${description.length} chars`
    );
    record(
      canonical === SITE_URL || canonical === `${SITE_URL}/` ? "PASS" : "FAIL",
      "Home canonical",
      canonical || "(ausente)"
    );
    record(
      /index/i.test(robots) && !/noindex/i.test(robots) ? "PASS" : "FAIL",
      "Home robots",
      robots || "(ausente)"
    );
    record(
      h1Matches.length === 1 ? "PASS" : "FAIL",
      "Home <h1>",
      `count=${h1Matches.length} | "${h1Matches[0] || ""}"`
    );

    if (ogImage) {
      const ogRes = await fetch(ogImage, {
        method: "HEAD",
        signal: AbortSignal.timeout(10000),
      });
      record(
        ogRes.status === 200 ? "PASS" : "FAIL",
        "Home og:image",
        `HTTP ${ogRes.status} — ${ogImage}`
      );
    } else {
      record("FAIL", "Home og:image", "Ausente");
    }

    let hasGraphTypes = false;
    for (const m of jsonLdMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        const types = (parsed["@graph"] || []).flatMap((n) =>
          Array.isArray(n["@type"]) ? n["@type"] : [n["@type"]]
        );
        if (
          types.includes("FurnitureStore") &&
          types.includes("WebSite") &&
          types.includes("WebPage")
        ) {
          hasGraphTypes = true;
        }
      } catch {
        // invalid json-ld
      }
    }
    record(
      hasGraphTypes ? "PASS" : "FAIL",
      "Home JSON-LD",
      hasGraphTypes
        ? "FurnitureStore + WebSite + WebPage válidos"
        : "Ausente ou inválido"
    );
  } catch (err) {
    record("FAIL", "Auditoria Home", err.message);
  }

  for (const path of ["/cookies", "/privacidade"]) {
    try {
      const { res, text: html } = await fetchText(`${SITE_URL}${path}`, {
        Accept: "text/html",
      });
      const robots = extractMeta(html, "name", "robots");
      const hasJsonLd = /application\/ld\+json/i.test(html);
      const hasOgJlh = /og-jlh\.jpg/i.test(html);
      const ok =
        res.status === 200 &&
        /noindex/i.test(robots) &&
        !hasJsonLd &&
        !hasOgJlh;
      record(
        ok ? "PASS" : "FAIL",
        `Isolamento ${path}`,
        `HTTP ${res.status} | robots="${robots}" | jsonLd=${hasJsonLd} | ogJlh=${hasOgJlh}`
      );
    } catch (err) {
      record("FAIL", `Isolamento ${path}`, err.message);
    }
  }

  for (const slug of EXPECTED_LANDING_SLUGS) {
    try {
      const { res, text: html } = await fetchText(`${SITE_URL}/${slug}`, {
        Accept: "text/html",
      });
      const robots = extractMeta(html, "name", "robots");
      const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;
      const hasFaqSchema = /"FAQPage"/i.test(html);
      const ok =
        res.status === 200 &&
        /index/i.test(robots) &&
        !/noindex/i.test(robots) &&
        h1Count === 1 &&
        hasFaqSchema;
      record(
        ok ? "PASS" : "FAIL",
        `SEO Landing /${slug}`,
        `HTTP ${res.status} | robots="${robots}" | h1=${h1Count} | faqSchema=${hasFaqSchema}`
      );
    } catch (err) {
      record("FAIL", `SEO Landing /${slug}`, err.message);
    }
  }
}

async function submitIndexNow(urlList) {
  console.log("\n3) Envio em tempo real via IndexNow");
  if (!INDEXNOW_KEY) {
    record(
      "WARN",
      "IndexNow Push",
      "variável INDEXNOW_KEY não definida; envio ignorado"
    );
    return;
  }
  if (!urlList.length) {
    record("FAIL", "IndexNow", "Nenhuma URL encontrada no sitemap.xml");
    return;
  }

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: KEY_URL,
        urlList,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const body = (await res.text()).trim();
    const ok = res.status === 200 || res.status === 202;
    record(
      ok ? "PASS" : "FAIL",
      "IndexNow Push",
      `HTTP ${res.status} (${urlList.length} URL(s): ${urlList.join(", ")})${body ? ` | ${body}` : ""}`
    );
  } catch (err) {
    record("FAIL", "IndexNow Push", err.message);
  }
}

async function checkPageSpeedMobile() {
  console.log("\n4) Auditoria Google PageSpeed Insights (Mobile)");
  const psiUrl =
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed" +
    `?url=${encodeURIComponent(`${SITE_URL}/`)}` +
    "&strategy=mobile&category=performance&category=seo&category=accessibility&category=best-practices";

  try {
    const res = await fetch(psiUrl, { signal: AbortSignal.timeout(25000) });
    if (!res.ok) {
      record(
        "WARN",
        "PageSpeed Mobile",
        `HTTP ${res.status} (limite/quota pública da API; não bloqueante)`
      );
      return;
    }
    const data = await res.json();
    const cats = data?.lighthouseResult?.categories || {};
    const audits = data?.lighthouseResult?.audits || {};
    const scoreOf = (k) =>
      typeof cats[k]?.score === "number" ? Math.round(cats[k].score * 100) : "n/a";

    const summary = `Perf=${scoreOf("performance")} | SEO=${scoreOf("seo")} | A11y=${scoreOf("accessibility")} | Best=${scoreOf("best-practices")}`;
    const vitals = [
      `LCP=${audits["largest-contentful-paint"]?.displayValue || "n/a"}`,
      `CLS=${audits["cumulative-layout-shift"]?.displayValue || "n/a"}`,
      `FCP=${audits["first-contentful-paint"]?.displayValue || "n/a"}`,
      `TBT=${audits["total-blocking-time"]?.displayValue || "n/a"}`,
    ].join(" | ");

    record("PASS", "PageSpeed Scores", `${summary} | ${vitals}`);

    const opportunities = Object.values(audits)
      .filter(
        (a) =>
          typeof a?.score === "number" &&
          a.score < 0.9 &&
          (a.details?.overallSavingsMs > 80 || a.scoreDisplayMode === "binary")
      )
      .slice(0, 3)
      .map((a) => `${a.id} (${a.displayValue || `score ${a.score}`})`);

    if (opportunities.length) {
      record("WARN", "Top Oportunidades PSI", opportunities.join(" ; "));
    }
  } catch (err) {
    record(
      "WARN",
      "PageSpeed Mobile",
      `Timeout/erro não bloqueante (${err.message})`
    );
  }
}

async function main() {
  console.log(`=== JLH Planejados · SEO Boost & Audit (${SITE_URL}) ===`);

  const sitemapXml = await checkRedirectsAndAssets();
  const sitemapUrls = parseSitemapUrls(sitemapXml);
  const hasForbidden = sitemapUrls.some((u) =>
    /\/(?:cookies|privacidade|llms\.txt)\/?$/i.test(u)
  );
  const hasAllExpected =
    sitemapUrls.includes(`${SITE_URL}/`) &&
    EXPECTED_LANDING_SLUGS.every((s) => sitemapUrls.includes(`${SITE_URL}/${s}`));
  record(
    !hasForbidden && hasAllExpected && sitemapUrls.length >= 7
      ? "PASS"
      : "FAIL",
    "URLs no sitemap.xml",
    `total=${sitemapUrls.length} | forbidden=${hasForbidden} | (${sitemapUrls.join(", ") || "vazio"})`
  );

  await auditOnPageAndLegal();
  await submitIndexNow(sitemapUrls);
  await checkPageSpeedMobile();

  const fails = results.filter((r) => r.status === "FAIL").length;
  const warns = results.filter((r) => r.status === "WARN").length;
  const passes = results.filter((r) => r.status === "PASS").length;

  console.log("\n=== Resumo ===");
  console.log(`PASS=${passes} | WARN=${warns} | FAIL=${fails}`);
  console.log(
    `Google Search Console (recrawl manual): https://search.google.com/search-console`
  );

  if (fails > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
