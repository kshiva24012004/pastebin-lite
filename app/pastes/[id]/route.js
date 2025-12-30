import { store } from "@/lib/store";

export async function GET(req, { params }) {
  const { id } = await params;

  const paste = store.get(id);

  if (!paste) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  paste.views += 1;

  return Response.json({
    content: paste.content,
    remaining_views: null,
    expires_at: null
  });
}
