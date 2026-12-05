import { buildLlmsTxt } from "@/lib/agent-markdown";

const LLMS_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

export function GET() {
  return new Response(buildLlmsTxt(), {
    status: 200,
    headers: LLMS_HEADERS,
  });
}

export function HEAD() {
  return new Response(null, {
    status: 200,
    headers: LLMS_HEADERS,
  });
}
