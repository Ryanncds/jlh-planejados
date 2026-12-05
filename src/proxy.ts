import { NextResponse, type NextRequest } from "next/server";
import {
  VALID_MARKDOWN_ROUTES,
  buildNotFoundMarkdown,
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
    if (VALID_MARKDOWN_ROUTES.has(pathname)) {
      return NextResponse.next();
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
    "/((?!_next/static|_next/image|images/|favicon\\.ico|icon\\.png|apple-icon\\.png|icon-192\\.png|icon-jlh\\.png|apple-icon-jlh\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt|8f3c9a2e4b7d1056a9e2c4f8b1d30762\\.txt|googled332d0b96583700a\\.html|BingSiteAuth\\.xml).*)",
  ],
};
