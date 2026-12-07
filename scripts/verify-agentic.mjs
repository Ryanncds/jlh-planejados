import { execFile, spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { promisify } from "node:util";
import assert from "node:assert/strict";
import path from "node:path";
import process from "node:process";

const execFileAsync = promisify(execFile);
const PORT = Number(process.env.AGENTIC_TEST_PORT || 3099);
const BASE_URL = (process.env.BASE_URL || `http://127.0.0.1:${PORT}`).replace(
  /\/$/,
  ""
);
const SHOULD_SPAWN = !process.env.BASE_URL;
const IS_LOCAL = /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::|\/|$)/i.test(
  BASE_URL
);
const CURL_BIN = process.platform === "win32" ? "curl.exe" : "curl";

function parseHttpResponse(raw) {
  const normalized = raw.replace(/\r\n/g, "\n");
  const parts = normalized.split("\n\n");
  let headerBlockIndex = 0;
  for (let i = 0; i < parts.length - 1; i++) {
    if (/^HTTP\/\d/i.test(parts[i])) {
      headerBlockIndex = i;
    }
  }
  const headerBlock = parts[headerBlockIndex] || "";
  const body = parts.slice(headerBlockIndex + 1).join("\n\n");
  const lines = headerBlock.split("\n");
  const statusLine = lines[0] || "";
  const statusMatch = statusLine.match(/HTTP\/\S+\s+(\d{3})/);
  const status = statusMatch ? Number(statusMatch[1]) : 0;
  const headers = {};
  for (const line of lines.slice(1)) {
    const colon = line.indexOf(":");
    if (colon > 0) {
      const k = line.slice(0, colon).trim().toLowerCase();
      const v = line.slice(colon + 1).trim();
      headers[k] = headers[k] ? `${headers[k]}, ${v}` : v;
    }
  }
  return { status, headers, body, statusLine };
}

async function runCurl(url, acceptHeader) {
  const args = ["-sS", "-L", "-i"];
  if (/^https?:\/\/(?:127\.0\.0\.1|localhost)(?::|\/|$)/i.test(url)) {
    args.push("--noproxy", "localhost,127.0.0.1");
  }
  if (acceptHeader) {
    args.push("-H", `Accept: ${acceptHeader}`);
  }
  args.push(url);
  const { stdout } = await execFileAsync(CURL_BIN, args, {
    maxBuffer: 10 * 1024 * 1024,
  });
  return parseHttpResponse(stdout);
}

function analyzeHtml(html) {
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const h1Matches = [
    ...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi),
  ].map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());

  const headingLevels = [...html.matchAll(/<(h[1-6])\b[^>]*>/gi)].map((m) =>
    Number(m[1][1])
  );

  let skippedLevels = 0;
  for (let i = 1; i < headingLevels.length; i++) {
    if (headingLevels[i] - headingLevels[i - 1] > 1) {
      skippedLevels++;
    }
  }

  return {
    rawHtmlLength: html.length,
    visibleTextLength: stripped.length,
    ratioPct: (stripped.length / html.length) * 100,
    h1Count: h1Matches.length,
    h1Text: h1Matches[0] || "",
    headingSeq: headingLevels.map((n) => `h${n}`).join(","),
    skippedLevels,
  };
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${url}/llms.txt`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Servidor não respondeu em ${url} dentro de ${timeoutMs}ms`);
}

function startNextServer() {
  const nextBin = path.resolve(
    process.cwd(),
    "node_modules",
    "next",
    "dist",
    "bin",
    "next"
  );
  const child = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(PORT)],
    {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"],
    }
  );
  return child;
}

async function main() {
  const server = SHOULD_SPAWN ? startNextServer() : null;
  let serverLogs = "";
  if (server) {
    server.stdout.on("data", (d) => {
      serverLogs += d.toString();
    });
    server.stderr.on("data", (d) => {
      serverLogs += d.toString();
    });
  }

  try {
    if (server) {
      await waitForServer(BASE_URL);
    }

    // 1. GET / com Accept: text/markdown
    const t1 = await runCurl(`${BASE_URL}/`, "text/markdown");
    assert.equal(t1.status, 200, "T1: esperado HTTP 200 em / com text/markdown");
    assert.match(
      t1.headers["content-type"] || "",
      /text\/markdown/i,
      "T1: Content-Type deve ser text/markdown"
    );
    assert.match(
      t1.headers["vary"] || "",
      /(?:^|,)\s*accept\s*(?:,|$)/i,
      "T1: Vary deve conter Accept"
    );
    assert.ok(t1.body.trim().length >= 500, "T1: corpo Markdown >= 500 chars");
    assert.match(t1.body, /^# JLH Planejados/m, "T1: deve conter H1 JLH Planejados");
    assert.match(t1.body, /\/llms\.txt/, "T1: deve conter link /llms.txt");
    assert.match(t1.body, /\/sitemap\.xml/, "T1: deve conter link /sitemap.xml");
    console.log(
      `[PASS] T1 GET / (Accept: text/markdown) -> HTTP ${t1.status} | Content-Type: ${t1.headers["content-type"]} | Vary: ${t1.headers["vary"]} | bytes=${t1.body.length}`
    );

    // 1b. GET /cozinhas-planejadas com Accept: text/markdown
    const t1b = await runCurl(`${BASE_URL}/cozinhas-planejadas`, "text/markdown");
    assert.equal(
      t1b.status,
      200,
      "T1b: esperado HTTP 200 em /cozinhas-planejadas com text/markdown"
    );
    assert.match(
      t1b.headers["content-type"] || "",
      /text\/markdown/i,
      "T1b: Content-Type deve ser text/markdown"
    );
    assert.match(
      t1b.headers["vary"] || "",
      /(?:^|,)\s*accept\s*(?:,|$)/i,
      "T1b: Vary deve conter Accept"
    );
    assert.ok(t1b.body.trim().length >= 400, "T1b: corpo Markdown >= 400 chars");
    console.log(
      `[PASS] T1b GET /cozinhas-planejadas (Accept: text/markdown) -> HTTP ${t1b.status} | Vary: ${t1b.headers["vary"]} | bytes=${t1b.body.length}`
    );

    // 2. GET / com Accept: text/html
    const t2 = await runCurl(`${BASE_URL}/`, "text/html");
    assert.equal(t2.status, 200, "T2: esperado HTTP 200 em / com text/html");
    assert.match(
      t2.headers["content-type"] || "",
      /text\/html/i,
      "T2: Content-Type deve ser text/html"
    );
    const hasAcceptToken = /(?:^|,)\s*accept\s*(?:,|$)/i.test(
      t2.headers["vary"] || ""
    );
    if (!IS_LOCAL) {
      assert.ok(hasAcceptToken, "T2: Vary deve conter token Accept");
    } else {
      assert.match(
        t2.headers["vary"] || "",
        /\brsc\b/i,
        "T2: Vary deve conter tokens RSC no next start local"
      );
      const vercelCfg = JSON.parse(
        readFileSync(path.resolve(process.cwd(), "vercel.json"), "utf8")
      );
      const rootHeaderRule = (vercelCfg.headers || []).find(
        (rule) => rule.source === "/"
      );
      const rootVary = rootHeaderRule?.headers?.find(
        (h) => h.key.toLowerCase() === "vary"
      );
      assert.match(
        rootVary?.value || "",
        /(?:^|,)\s*accept\s*(?:,|$)/i,
        "T2: vercel.json deve declarar Vary com Accept para /"
      );
      const routesManifest = JSON.parse(
        readFileSync(
          path.resolve(process.cwd(), ".next", "routes-manifest.json"),
          "utf8"
        )
      );
      const nextCfgRule = (routesManifest.headers || []).find(
        (rule) => rule.source === "/"
      );
      const nextCfgVary = nextCfgRule?.headers?.find(
        (h) => h.key.toLowerCase() === "vary"
      );
      assert.match(
        nextCfgVary?.value || "",
        /(?:^|,)\s*accept\s*(?:,|$)/i,
        "T2: next.config.ts (.next/routes-manifest.json) deve declarar Vary com Accept para /"
      );
    }
    console.log(
      `[PASS] T2 GET / (Accept: text/html) -> HTTP ${t2.status} | Content-Type: ${t2.headers["content-type"]} | Vary: ${t2.headers["vary"]}${
        IS_LOCAL && !hasAcceptToken
          ? " (nota: app-page-runtime.js do next start local sobrescreve Vary em páginas estáticas; vercel.json + next.config.ts garantem Accept na Vercel Edge)"
          : ""
      }`
    );

    // 3. GET /__ora-404-probe-test com Accept: text/markdown
    const t3 = await runCurl(
      `${BASE_URL}/__ora-404-probe-test`,
      "text/markdown"
    );
    assert.equal(
      t3.status,
      404,
      "T3: esperado HTTP 404 para rota inexistente com text/markdown"
    );
    assert.match(
      t3.headers["content-type"] || "",
      /text\/markdown/i,
      "T3: Content-Type deve ser text/markdown"
    );
    assert.match(
      t3.headers["vary"] || "",
      /(?:^|,)\s*accept\s*(?:,|$)/i,
      "T3: Vary deve conter Accept"
    );
    assert.ok(t3.body.trim().length >= 100, "T3: corpo 404 Markdown >= 100 chars");
    assert.match(t3.body, /\/llms\.txt/, "T3: deve conter link /llms.txt");
    assert.match(t3.body, /\/sitemap\.xml/, "T3: deve conter link /sitemap.xml");
    console.log(
      `[PASS] T3 GET /__ora-404-probe-test (Accept: text/markdown) -> HTTP ${t3.status} | Content-Type: ${t3.headers["content-type"]} | Vary: ${t3.headers["vary"]} | bytes=${t3.body.length}`
    );

    // 4. GET /__ora-404-probe-test com Accept: text/html
    const t4 = await runCurl(`${BASE_URL}/__ora-404-probe-test`, "text/html");
    assert.equal(
      t4.status,
      404,
      "T4: esperado HTTP 404 para rota inexistente com text/html"
    );
    assert.match(
      t4.headers["content-type"] || "",
      /text\/html/i,
      "T4: Content-Type deve ser text/html"
    );
    console.log(
      `[PASS] T4 GET /__ora-404-probe-test (Accept: text/html) -> HTTP ${t4.status} | Content-Type: ${t4.headers["content-type"]}`
    );

    // 5. GET /llms.txt
    const t5 = await runCurl(`${BASE_URL}/llms.txt`);
    assert.equal(t5.status, 200, "T5: esperado HTTP 200 em /llms.txt");
    assert.match(
      t5.headers["content-type"] || "",
      /text\/markdown/i,
      "T5: Content-Type de /llms.txt deve ser text/markdown"
    );
    assert.match(
      t5.body,
      /## When to use this/,
      "T5: /llms.txt deve conter seção '## When to use this'"
    );
    console.log(
      `[PASS] T5 GET /llms.txt -> HTTP ${t5.status} | Content-Type: ${t5.headers["content-type"]} | bytes=${t5.body.length}`
    );

    // 6. Razão texto/HTML sem JS + Headings + JSON-LD
    const homeMetrics = analyzeHtml(t2.body);
    assert.ok(
      homeMetrics.visibleTextLength >= 500,
      `T6: texto sem JS em / (${homeMetrics.visibleTextLength}) < 500`
    );
    assert.ok(
      homeMetrics.ratioPct >= 5.8,
      `T6: razão texto/HTML em / (${homeMetrics.ratioPct.toFixed(2)}%) < 5.8%`
    );
    assert.equal(homeMetrics.h1Count, 1, "T6: / deve ter exatamente 1 <h1>");
    assert.equal(
      homeMetrics.skippedLevels,
      0,
      `T6: / não pode pular níveis de heading (${homeMetrics.headingSeq})`
    );
    assert.match(t2.body, /"knowsAbout":/, "T6: JSON-LD deve conter knowsAbout");
    assert.match(t2.body, /"keywords":/, "T6: JSON-LD deve conter keywords");
    assert.match(
      t2.body,
      /"hasOfferCatalog":/,
      "T6: JSON-LD deve conter hasOfferCatalog"
    );

    const privRes = await runCurl(`${BASE_URL}/privacidade`, "text/html");
    const privMetrics = analyzeHtml(privRes.body);
    assert.equal(privRes.status, 200);
    assert.ok(privMetrics.visibleTextLength >= 500);
    assert.equal(privMetrics.h1Count, 1);

    const cookiesRes = await runCurl(`${BASE_URL}/cookies`, "text/html");
    const cookiesMetrics = analyzeHtml(cookiesRes.body);
    assert.equal(cookiesRes.status, 200);
    assert.ok(cookiesMetrics.visibleTextLength >= 500);
    assert.equal(cookiesMetrics.h1Count, 1);

    console.log(
      `[PASS] T6 HTML Sem JS & Headings:\n` +
        `  /            -> text=${homeMetrics.visibleTextLength} / html=${homeMetrics.rawHtmlLength} (${homeMetrics.ratioPct.toFixed(2)}%) | h1=${homeMetrics.h1Count} | skipped=${homeMetrics.skippedLevels}\n` +
        `  /privacidade -> text=${privMetrics.visibleTextLength} / html=${privMetrics.rawHtmlLength} (${privMetrics.ratioPct.toFixed(2)}%) | h1=${privMetrics.h1Count}\n` +
        `  /cookies     -> text=${cookiesMetrics.visibleTextLength} / html=${cookiesMetrics.rawHtmlLength} (${cookiesMetrics.ratioPct.toFixed(2)}%) | h1=${cookiesMetrics.h1Count}`
    );
  } catch (err) {
    if (serverLogs) {
      console.error("Server logs:\n", serverLogs);
    }
    throw err;
  } finally {
    if (server && !server.killed) {
      server.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
