import { redis } from "@/lib/db";

export async function GET() {
  await redis.ping();
  return Response.json({ ok: true });
}
