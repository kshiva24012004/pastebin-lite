import { redis } from "@/lib/db";
import { nowMs } from "@/lib/time";

export async function GET(req, { params }) {
  const { id } = await params;
  const paste = await redis.get(`paste:${id}`);

  if (!paste) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const now = nowMs(req);

  if (paste.expires_at && now >= paste.expires_at) {
    await redis.del(`paste:${id}`);
    return Response.json({ error: "Expired" }, { status: 404 });
  }

  if (paste.max_views !== null && paste.views >= paste.max_views) {
    return Response.json({ error: "View limit exceeded" }, { status: 404 });
  }

  paste.views += 1;
  await redis.set(`paste:${id}`, paste);

  return Response.json({
    content: paste.content,
    remaining_views:
      paste.max_views === null ? null : Math.max(0, paste.max_views - paste.views),
    expires_at: paste.expires_at ? new Date(paste.expires_at).toISOString() : null
  });
}
