import { eq } from "drizzle-orm";
import { db } from "@/db";
import { payments } from "@/db/schema";
import { isAdmin } from "@/lib/admin-auth";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  const [p] = await db
    .select({ screenshot: payments.screenshot })
    .from(payments)
    .where(eq(payments.id, Number.parseInt(id, 10) || 0))
    .limit(1);
  const m = p?.screenshot?.match(/^data:(image\/[a-z+.-]+);base64,(.+)$/);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m[2], "base64"), {
    headers: { "Content-Type": m[1], "Cache-Control": "private, max-age=3600" },
  });
}
