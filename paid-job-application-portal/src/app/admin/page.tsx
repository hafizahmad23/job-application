import Link from "next/link";
import type { Metadata } from "next";
import { count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { applications, jobs, payments } from "@/db/schema";
import { isAdmin } from "@/lib/admin-auth";
import { getSettings } from "@/lib/settings";
import { formatDate, formatPKR } from "@/lib/utils";
import { ActionBtn, JobForm, LoginForm, LogoutButton, SettingsForm } from "./AdminClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false } };

const TONE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  verified: "bg-brand-100 text-brand-800",
  shortlisted: "bg-gold-100 text-gold-600",
  rejected: "bg-red-100 text-red-700",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (!(await isAdmin())) {
    return (
      <div className="px-4 pb-10">
        <LoginForm />
      </div>
    );
  }
  const sp = await searchParams;
  const tab = typeof sp.tab === "string" ? sp.tab : "payments";
  const s = await getSettings();

  const [[{ jobsN }], [{ pendingN }], [{ appsN }], [{ revenue }]] = await Promise.all([
    db.select({ jobsN: count() }).from(jobs),
    db.select({ pendingN: count() }).from(payments).where(eq(payments.status, "pending")),
    db.select({ appsN: count() }).from(applications),
    db
      .select({ revenue: sql<number>`coalesce(sum(${payments.amount}), 0)::int` })
      .from(payments)
      .where(eq(payments.status, "verified")),
  ]);

  const tabs = [
    ["payments", `Payments${pendingN ? ` (${pendingN})` : ""}`],
    ["applications", "Applications"],
    ["jobs", "Jobs"],
    ["settings", "Settings"],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold text-brand-900">Admin dashboard</h1>
        <LogoutButton />
      </div>

      {s.demo && (
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          ⚠️ Aap ne abhi apne payment account numbers set nahi kiye. <Link className="font-semibold underline" href="/admin?tab=settings">Settings</Link> mein JazzCash / Easypaisa / Bank details daalein, warna users ko demo numbers nazar aayenge.
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Total jobs", jobsN.toLocaleString()],
          ["Pending payments", String(pendingN)],
          ["Applications", String(appsN)],
          ["Verified revenue", formatPKR(revenue)],
        ].map(([l, v]) => (
          <div key={l} className="card p-5">
            <p className="text-xs uppercase tracking-wider text-muted">{l}</p>
            <p className="font-display mt-1 text-3xl font-bold text-brand-800">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-2 border-b border-line">
        {tabs.map(([k, l]) => (
          <Link
            key={k}
            href={`/admin?tab=${k}`}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold ${tab === k ? "border-brand-700 text-brand-800" : "border-transparent text-muted hover:text-ink"}`}
          >
            {l}
          </Link>
        ))}
      </div>

      <div className="mt-6">
        {tab === "payments" && <PaymentsTab />}
        {tab === "applications" && <ApplicationsTab />}
        {tab === "jobs" && <JobsTab />}
        {tab === "settings" && <SettingsForm initial={s.values} />}
      </div>
    </div>
  );
}

async function PaymentsTab() {
  const rows = await db
    .select({
      p: payments,
      jobTitle: jobs.title,
      appRef: applications.ref,
    })
    .from(payments)
    .leftJoin(jobs, eq(jobs.id, payments.jobId))
    .leftJoin(applications, eq(applications.paymentId, payments.id))
    .orderBy(sql`case when ${payments.status} = 'pending' then 0 else 1 end`, desc(payments.createdAt))
    .limit(150);

  if (!rows.length) return <Empty text="Abhi tak koi payment nahi aayi." />;
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="bg-paper-2 text-xs uppercase tracking-wider text-muted">
          <tr>
            {["Date", "Ref", "Job", "Sender", "Method", "TID", "Form", "Status", "Actions"].map((h) => (
              <th key={h} className="px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ p, jobTitle, appRef }) => (
            <tr key={p.id} className="align-top">
              <td className="px-4 py-3 whitespace-nowrap">{formatDate(p.createdAt)}</td>
              <td className="px-4 py-3 font-mono text-xs">{p.ref}</td>
              <td className="px-4 py-3">{jobTitle ?? `#${p.jobId}`}</td>
              <td className="px-4 py-3">{p.senderName}<br /><span className="text-xs text-muted">{p.senderPhone}</span></td>
              <td className="px-4 py-3">{p.method}<br /><span className="text-xs text-muted">{formatPKR(p.amount)}</span></td>
              <td className="px-4 py-3 font-mono text-xs">
                {p.txnId}
                {p.screenshot && (
                  <>
                    <br />
                    <a href={`/api/admin/screenshot/${p.id}`} target="_blank" className="font-sans font-semibold text-brand-700 underline">screenshot</a>
                  </>
                )}
              </td>
              <td className="px-4 py-3 text-xs">{appRef ?? <span className="text-muted">not filled</span>}</td>
              <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${TONE[p.status]}`}>{p.status}</span></td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.status !== "verified" && <ActionBtn label="Verify" tone="good" body={{ type: "payment", id: p.id, action: "verified" }} />}
                  {p.status !== "rejected" && <ActionBtn label="Reject" tone="bad" confirmText="Is payment ko reject karein?" body={{ type: "payment", id: p.id, action: "rejected" }} />}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

async function ApplicationsTab() {
  const rows = await db
    .select({ a: applications, jobTitle: jobs.title, company: jobs.company })
    .from(applications)
    .leftJoin(jobs, eq(jobs.id, applications.jobId))
    .orderBy(desc(applications.createdAt))
    .limit(150);
  if (!rows.length) return <Empty text="Abhi tak koi application nahi aayi." />;
  return (
    <div className="space-y-3">
      {rows.map(({ a, jobTitle, company }) => (
        <details key={a.id} className="card p-5">
          <summary className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-brand-900">{a.fullName} <span className="font-mono text-xs font-normal text-muted">{a.ref}</span></p>
              <p className="text-sm text-muted">{jobTitle} · {company} · {formatDate(a.createdAt)}</p>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${TONE[a.status]}`}>{a.status}</span>
          </summary>
          <dl className="mt-5 grid gap-x-6 gap-y-3 border-t border-line pt-5 text-sm sm:grid-cols-3">
            {[
              ["Father", a.fatherName], ["CNIC", a.cnic], ["Phone", a.phone], ["Email", a.email ?? "—"], ["City", a.city], ["DOB", a.dob],
              ["Gender", a.gender], ["Education", a.education], ["Experience", `${a.experienceYears} yrs`],
              ["Expected salary", a.expectedSalary ? formatPKR(a.expectedSalary) : "—"],
            ].map(([k, v]) => (
              <div key={k}><dt className="text-xs uppercase tracking-wider text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
            <div className="sm:col-span-3"><dt className="text-xs uppercase tracking-wider text-muted">Skills</dt><dd>{a.skills}</dd></div>
            {a.coverNote && <div className="sm:col-span-3"><dt className="text-xs uppercase tracking-wider text-muted">Cover note</dt><dd className="whitespace-pre-line">{a.coverNote}</dd></div>}
            {a.cvLink && <div className="sm:col-span-3"><dt className="text-xs uppercase tracking-wider text-muted">CV</dt><dd><a href={a.cvLink} target="_blank" rel="noreferrer" className="text-brand-700 underline break-all">{a.cvLink}</a></dd></div>}
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            <ActionBtn label="Mark shortlisted" tone="good" body={{ type: "application", id: a.id, status: "shortlisted" }} />
            <ActionBtn label="Mark verified" body={{ type: "application", id: a.id, status: "verified" }} />
            <ActionBtn label="Reject" tone="bad" body={{ type: "application", id: a.id, status: "rejected" }} />
          </div>
        </details>
      ))}
    </div>
  );
}

async function JobsTab() {
  const rows = await db.select().from(jobs).orderBy(desc(jobs.id)).limit(25);
  return (
    <div className="space-y-8">
      <JobForm />
      <div className="card overflow-x-auto">
        <p className="px-4 pt-4 text-sm font-semibold text-brand-900">Latest 25 jobs</p>
        <table className="mt-2 w-full min-w-[640px] text-left text-sm">
          <tbody className="divide-y divide-line">
            {rows.map((j) => (
              <tr key={j.id}>
                <td className="px-4 py-2.5 font-mono text-xs text-muted">#{j.id}</td>
                <td className="px-4 py-2.5 font-medium">{j.title}</td>
                <td className="px-4 py-2.5 text-muted">{j.company}</td>
                <td className="px-4 py-2.5 text-muted">{j.city}</td>
                <td className="px-4 py-2.5 text-right">
                  <ActionBtn label="Delete" tone="bad" confirmText="Yeh job delete karein?" body={{ type: "job_delete", id: j.id }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="card p-10 text-center text-muted">{text}</div>;
}
