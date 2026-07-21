import { getMedia } from "@/lib/store.server";

// Serves admin-uploaded images stored in Netlify Blobs (production).
// In local dev, uploads live in /public/uploads and are served statically.
export async function GET(_req: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const media = await getMedia(filename);
  if (!media) return new Response("Not found", { status: 404 });
  return new Response(media.data, {
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
