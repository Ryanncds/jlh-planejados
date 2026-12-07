import { NextRequest, NextResponse } from "next/server";
import {
  buildCookiesMarkdown,
  buildHomeMarkdown,
  buildNotFoundMarkdown,
  buildPrivacyMarkdown,
  buildSeoLandingMarkdown,
} from "@/lib/agent-markdown";

type RouteContext = {
  params: Promise<{ slug?: string[] }>;
};

function markdownResponse(
  body: string,
  status: number,
  cacheControl: string,
  method: string
): NextResponse {
  const headers: Record<string, string> = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
  };

  return new NextResponse(method === "HEAD" ? null : body, {
    status,
    headers,
  });
}

async function handleMarkdown(
  request: NextRequest,
  context: RouteContext
): Promise<NextResponse> {
  const { slug } = await context.params;
  const segments = slug ?? [];

  if (segments.length === 0) {
    return markdownResponse(
      buildHomeMarkdown(),
      200,
      "public, max-age=300, stale-while-revalidate=3600",
      request.method
    );
  }

  if (segments.length === 1 && segments[0] === "privacidade") {
    return markdownResponse(
      buildPrivacyMarkdown(),
      200,
      "public, max-age=3600",
      request.method
    );
  }

  if (segments.length === 1 && segments[0] === "cookies") {
    return markdownResponse(
      buildCookiesMarkdown(),
      200,
      "public, max-age=3600",
      request.method
    );
  }

  if (segments.length === 1) {
    const landingMarkdown = buildSeoLandingMarkdown(segments[0]);
    if (landingMarkdown) {
      return markdownResponse(
        landingMarkdown,
        200,
        "public, max-age=300, stale-while-revalidate=3600",
        request.method
      );
    }
  }

  return markdownResponse(
    buildNotFoundMarkdown(`/${segments.join("/")}`),
    404,
    "no-store",
    request.method
  );
}

export function GET(request: NextRequest, context: RouteContext) {
  return handleMarkdown(request, context);
}

export function HEAD(request: NextRequest, context: RouteContext) {
  return handleMarkdown(request, context);
}
