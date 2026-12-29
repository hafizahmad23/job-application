import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { jobs, payments } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { getSettings } from "@/lib/settings";
import { ApplyFlow, type PayMethod } from "./ApplyFlow";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Apply – Payment & Application Form" };

export default async function ApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const jobId = Number.parseInt(id, 10);
  if (!Number.isFinite(jobId)) notFound();
  await ensureSeed();
  const [job] = await db.select().from(jobs).where(eq(jobs.id, jobId)).limit(1);
  if (!job) notFound();
  const s = await getSettings();
  const v = s.values;

  const methods: PayMethod[] = [
    {
      key: "JazzCash",
      title: v.jazzcash_title,
      lines: [["Account number", v.jazzcash_number]],
      copy: v.jazzcash_number,
    },
    {
      key: "Easypaisa",
      title: v.easypaisa_title,
      lines: [["Account number", v.easypaisa_number]],
      copy: v.easypaisa_number,
    },
    {
      key: "Bank Transfer",
      title: v.bank_title,
      lines: [
        ["Bank", v.bank_name],
        ["Account number", v.bank_account],
        ["IBAN", v.bank_iban],
      ],
      copy: v.bank_account,
    },
  ];

  const payRef = typeof sp.pay === "string" ? sp.pay : "";
  let initialPayRef = "";
  if (payRef) {
    const [p] = await db.select().from(payments).where(eq(payments.ref, payRef)).limit(1);
    if (p && p.jobId === job.id && !p.used && p.status !== "rejected") initialPayRef = p.ref;
  }

  return (
    <ApplyFlow
      job={{ id: job.id, title: job.title, company: job.company, city: job.city, category: job.category }}
      fee={s.fee}
      methods={methods}
      demo={s.demo}
      whatsapp={v.whatsapp}
      initialPayRef={initialPayRef}
    />
  );
}
