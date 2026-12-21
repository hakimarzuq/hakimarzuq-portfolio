import { NextResponse } from "next/server";

interface ProxyImageOptions {
  candidates: string[];
  minBytes?: number;
  requireImageContentType?: boolean;
  defaultContentType?: string;
  notFoundMessage?: string;
}

const CACHE_CONTROL_HEADER =
  "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800";

/**
 * Shared same-origin image proxy helper with ordered candidate fallback,
 * minimum payload validation, and CDN-friendly immutable-style caching.
 */
export async function fetchProxiedImage({
  candidates,
  minBytes = 1500,
  requireImageContentType = false,
  defaultContentType = "image/jpeg",
  notFoundMessage = "Image not found",
}: ProxyImageOptions): Promise<NextResponse> {
  for (const url of candidates) {
    try {
      const upstream = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(6000),
        next: { revalidate: 86400 },
      });
      const contentType =
        upstream.headers.get("content-type") || defaultContentType;

      if (
        upstream.ok &&
        (!requireImageContentType || contentType.startsWith("image/"))
      ) {
        const buffer = await upstream.arrayBuffer();
        if (buffer.byteLength > minBytes) {
          return new NextResponse(buffer, {
            status: 200,
            headers: {
              "Content-Type": contentType,
              "Cache-Control": CACHE_CONTROL_HEADER,
              "X-Content-Type-Options": "nosniff",
            },
          });
        }
      }
    } catch {
      // Fall back to next candidate URL
    }
  }

  return new NextResponse(notFoundMessage, { status: 404 });
}
