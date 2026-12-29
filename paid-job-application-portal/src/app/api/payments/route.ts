import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { jobs, payments } from "@/db/schema";
import { getSettings } from "@/lib/settings";
import { makeRef, normalizePhone } from "@/lib/utils";

const METHODS = ["JazzCash", "Easypaisa", "Bank Transfer"];

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const jobId = Number(body.jobId);
  const method = String(body.method ?? "");
  const senderName = String(body.senderName ?? "").trim();
  const senderPhone = normalizePhone(String(body.senderPhone ?? ""));
  const txnId = String(body.txnId ?? "").trim().toUpperCase().replace(/\s+/g, "");
  const screenshot = typeof body.screenshot === "string" && body.screenshot ? body.screenshot : null;

  if (!Number.isInteger(jobId)) return NextResponse.json({ error: "Job select nahi hui." }, { status: 400 });
  if (!METHODS.includes(method)) return NextResponse.json({ error: "Payment method select karein." }, { status: 400 });
  if (senderName.length < 3 || senderName.length > 80) return NextResponse.json({ error: "Account holder ka poora naam likhein." }, { status: 400 });
  if (!/^03\d{9}$/.test(senderPhone)) return NextResponse.json({ error: "Sahi mobile number likhein (03XXXXXXXXX)." }, { status: 400 });
  if (!/^[A-Z0-9\-]{6,30}$/.test(txnId)) return NextResponse.json({ error: "Transaction ID 6-30 characters ki honi chahiye (letters/numbers)." }, { status: 400 });
  if (screenshot && (!screenshot.startsWith("data:image/") || screenshot.length > 1_800_000)) {
    return NextResponse.json({ error: "Screenshot image (max ~1.2MB) honi chahiye." }, { status: 400 });
  }

  const [job] = await db.select({ id: jobs.id }).from(jobs).where(eq(jobs.id, jobId)).limit(1);
  if (!job) return NextResponse.json({ error: "Job nahi mili." }, { status: 404 });

  const existing = await db.select({ id: payments.id }).from(payments).where(eq(payments.txnId, txnId)).limit(1);
  if (existing.length) {
    return NextResponse.json({ error: "Yeh Transaction ID pehle se use ho chuki hai." }, { status: 409 });
  }

  const s = await getSettings();
  const ref = makeRef("PAY");
  try {
    await db.insert(payments).values({
      ref,
      jobId,
      method,
      senderName,
      senderPhone,
      txnId,
      amount: s.fee,
      screenshot,
    });
  } catch {
    return NextResponse.json({ error: "Payment save nahi ho saki. Dobara try karein." }, { status: 500 });
  }
  return NextResponse.json({ ref });
}
