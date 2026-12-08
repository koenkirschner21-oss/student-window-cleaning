import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  getConfiguredPublicHostname,
  normalizeHostname,
  shouldIndexHostname,
  stripWwwHostname,
} from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Hostname-aware indexing headers + apex canonical redirect.
 * Do not use VERCEL_ENV=production as a proxy for launch authorization —
 * production may still be served on *.vercel.app, and the permanent domain
 * stays noindex until `site.publicIndexingAuthorized` is explicitly true.
 */
export function proxy(request: NextRequest) {
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const normalized = normalizeHostname(host);
  const publicHost = getConfiguredPublicHostname();

  /**
   * Apex is the canonical host (`site.url`). Redirect www → apex for the
   * permanent domain so crawlers and users converge on one origin.
   * Skip while `site.url` still points at *.vercel.app.
   */
  if (
    normalized &&
    !publicHost.endsWith(".vercel.app") &&
    publicHost === stripWwwHostname(publicHost) &&
    normalized === `www.${publicHost}`
  ) {
    const target = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      site.url,
    );
    const redirect = NextResponse.redirect(target, 301);
    redirect.headers.set("X-Robots-Tag", "noindex, follow");
    return redirect;
  }

  const indexable = shouldIndexHostname(host);

  const response = NextResponse.next();
  response.headers.set(
    "X-Robots-Tag",
    indexable ? "index, follow" : "noindex, follow",
  );
  return response;
}

export const config = {
  matcher: [
    /*
     * Apply to document routes; skip Next internals, API, and common static assets.
     * robots.txt / sitemap.xml still get the header so crawlers see host policy.
     */
    "/((?!_next/static|_next/image|api/|.*\\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff2?)$).*)",
  ],
};
