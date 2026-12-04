import { NextResponse, type NextRequest } from "next/server";
import {
  buildCookiesMarkdown,
  buildHomeMarkdown,
  buildNotFoundMarkdown,
  buildPrivacyMarkdown,
  wantsMarkdown,
} from "@/lib/agent-markdown";

const STATIC_PREFIXES = ["/_next/", "/images/", "/api/"];
const STATIC_ASSET_RE =
  /\.(?:png|jpe?g|webp|gif|svg|ico|css|js|mjs|map|woff2?|ttf|eot|pdf|mp4|webm|txt|xml)$/i;

function markdownResponse(
  body: string,
  status: number,
  cacheControl: string,
  method: string
): NextResponse {
  return new NextResponse(method === "HEAD" ? null : body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function proxy(request: NextRequest) {
  const rawPath = request.nextUrl.pathname;
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;

  if (
    STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    STATIC_ASSET_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const isMarkdown = wantsMarkdown(request.headers.get("accept"));

  if (isMarkdown && (request.method === "GET" || request.method === "HEAD")) {
    if (pathname === "/") {
      return markdownResponse(
        buildHomeMarkdown(),
        200,
        "public, max-age=300, stale-while-revalidate=3600",
        request.method
      );
    }

    if (pathname === "/privacidade") {
      return markdownResponse(
        buildPrivacyMarkdown(),
        200,
        "public, max-age=3600",
        request.method
      );
    }

    if (pathname === "/cookies") {
      return markdownResponse(
        buildCookiesMarkdown(),
        200,
        "public, max-age=3600",
        request.method
      );
    }

    return markdownResponse(
      buildNotFoundMarkdown(rawPath),
      404,
      "no-store",
      request.method
    );
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|favicon\\.ico|icon\\.png|apple-icon\\.png|icon-jlh\\.png|apple-icon-jlh\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt).*)",
  ],
};
