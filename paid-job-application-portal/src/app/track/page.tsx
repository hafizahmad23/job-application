import Link from "next/link";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { applications, jobs, payments } from "@/db/schema";
import { formatDate, normalizePhone } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Track Your Application" };

type Result =
  | { kind: "none" }
  | { kind: "notfound" }
  | {
      kind: "found";
      ref: string;
      job: string;
      company: string;
      status: string;
      payStatus: string;
      createdAt: Date;
      name: string | null;
      continueUrl?: string;
    };

async function lookup(ref: string, phone: string): Promise<Result> {
  if (!ref || !phone) return { kind: "none" };
  const R = ref.trim().toUpperCase();
  const P = normalizePhone(phone);

  if (R.startsWith("PAY-")) {
    const [p] = await db.select().from(payments).where(eq(payments.ref, R)).limit(1);
    if (!p || p.senderPhone !== P) return { kind: "notfound" };
    const [j] = await db.select().from(jobs).where(eq(jobs.id, p.jobId)).limit(1);
    const [a] = await db.select().from(applications).where(eq(applications.paymentId, p.id)).limit(1);
    return {
      kind: "found",
      ref: a?.ref ?? p.ref,
      job: j?.title ?? "—",
      company: j?.company ?? "—",
      status: a ? a.status : p.status === "rejected" ? "rejected" : "form_pending",
      payStatus: p.status,
      createdAt: (a ?? p).createdAt,
      name: a?.fullName ?? p.senderName,
      continueUrl: !a && p.status !== "rejected" ? `/apply/${p.jobId}?pay=${p.ref}` : undefined,
    };
  }

  const [a] = await db.select().from(applications).where(eq(applications.ref, R)).limit(1);
  if (!a || a.phone !== P) return { kind: "notfound" };
  const [j] = await db.select().from(jobs).where(eq(jobs.id, a.jobId)).limit(1);
  const [p] = await db.select().from(payments).where(eq(payments.id, a.paymentId)).limit(1);
  return {
    kind: "found",
    ref: a.ref,
    job: j?.title ?? "—",
    company: j?.company ?? "—",
    status: a.status,
    payStatus: p?.status ?? "pending",
    createdAt: a.createdAt,
    name: a.fullName,
  };
}

const MESSAGES: Record<string, { label: string; tone: string; text: string }> = {
  form_pending: { label: "Form baqi hai", tone: "bg-amber-100 text-amber-800", text: "Aap ki payment proof mil gayi hai lekin application form abhi submit nahi hua." },
  pending: { label: "Payment verification pending", tone: "bg-amber-100 text-amber-800", text: "Aap ki application mil gayi hai. Hum payment verify kar rahe hain – aam tor par 24 ghantay lagte hain." },
  verified: { label: "Verified", tone: "bg-brand-100 text-brand-800", text: "Payment verify ho gayi hai aur aap ki application process ho rahi hai." },
  shortlisted: { label: "Shortlisted 🎉", tone: "bg-gold-100 text-gold-600", text: "Mubarak! Aap ki application shortlist ho gayi hai. Employer / hamari team aap se rabta karegi." },
  rejected: { label: "Rejected", tone: "bg-red-100 text-red-700", text: "Payment verify nahi ho saki ya application qabool nahi hui. Tafseel ke liye support se rabta karein." },
};

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref : "";
  const phone = typeof sp.phone === "string" ? sp.phone : "";
  const res = await lookup(ref, phone);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Status</p>
        <h1 className="font-display mt-2 text-4xl font-bold text-brand-900">Application track karein</h1>
        <p className="mt-2 text-muted">Apna reference number (APP-… ya PAY-…) aur mobile number likhein.</p>
      </div>

      <form className="card mt-8 grid gap-4 p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label className="label" htmlFor="ref">Reference number</label>
          <input id="ref" name="ref" required defaultValue={ref} placeholder="APP-XXXXXXX" className="input font-mono uppercase" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Mobile number</label>
          <input id="phone" name="phone" required defaultValue={phone} placeholder="03XXXXXXXXX" className="input" />
        </div>
        <button className="btn-primary">Check</button>
      </form>

      {res.kind === "notfound" && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Is reference aur mobile number se koi record nahi mila. Dobara check karein.
        </div>
      )}

      {res.kind === "found" && (() => {
        const m = MESSAGES[res.status] ?? MESSAGES.pending;
        return (
          <div className="card mt-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-lg font-bold text-brand-800">{res.ref}</p>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${m.tone}`}>{m.label}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#33423b]">{m.text}</p>
            <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wider text-muted">Applicant</dt><dd className="font-semibold">{res.name}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Job</dt><dd className="font-semibold">{res.job}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Company</dt><dd className="font-semibold">{res.company}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Submitted</dt><dd className="font-semibold">{formatDate(res.createdAt)}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted">Payment</dt><dd className="font-semibold capitalize">{res.payStatus}</dd></div>
            </dl>
            {res.continueUrl && (
              <Link href={res.continueUrl} className="btn-primary mt-6">Application form complete karein →</Link>
            )}
          </div>
        );
      })()}
    </div>
  );
}
