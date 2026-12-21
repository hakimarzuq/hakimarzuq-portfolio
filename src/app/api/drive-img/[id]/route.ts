import { NextResponse } from "next/server";
import { fetchProxiedImage } from "@/lib/imageProxy";

const DRIVE_ID_REGEX = /^[a-zA-Z0-9_-]{12,80}$/;

/**
 * Same-origin proxy for publicly shared Google Drive image stills
 * (returns crisp 1400px-wide cached images cleanly without CORS/hotlink issues).
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!DRIVE_ID_REGEX.test(id)) {
    return new NextResponse("Invalid file ID", { status: 400 });
  }

  return fetchProxiedImage({
    candidates: [
      `https://lh3.googleusercontent.com/d/${id}=w1400`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w1400`,
    ],
    minBytes: 1500,
    requireImageContentType: true,
    notFoundMessage: "Image not found",
  });
}
