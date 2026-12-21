import { NextResponse } from "next/server";
import { fetchProxiedImage } from "@/lib/imageProxy";

const YT_ID_REGEX = /^[a-zA-Z0-9_-]{6,20}$/;

/**
 * Same-origin proxy for YouTube cover thumbnails so Three.js CanvasTexture
 * in OrbitRibbonScene can draw & snapshot them with zero CORS taint.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!YT_ID_REGEX.test(id)) {
    return new NextResponse("Invalid video ID", { status: 400 });
  }

  return fetchProxiedImage({
    candidates: [
      `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`,
      `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    ],
    minBytes: 2000,
    requireImageContentType: true,
    notFoundMessage: "Thumbnail not found",
  });
}
