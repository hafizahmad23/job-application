import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { jobs } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { getSettings } from "@/lib/settings";
import { formatDate, salaryRange, timeAgo } from "@/lib/utils";
import { JobCard } from "@/components/JobCard";

export const dynamic = "force-dynamic";

async function getJob(idStr: string) {
  const id = Number.parseInt(idStr, 10);
  if (!Number.isFinite(id)) return null;
  await ensureSeed();
  const [job] = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
  return job ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(id);
  return { title: job ? `${job.title} at ${job.company} – ${job.city}` : "Job not found" };
}

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) notFound();
  const s = await getSettings();

  const similar = await db
    .select()
    .from(jobs)
    .where(and(eq(jobs.category, job.category), ne(jobs.id, job.id)))
    .orderBy(desc(jobs.createdAt))
    .limit(3);

  const details: [string, string][] = [
    ["Location", `${job.city}, ${job.province}`],
    ["Job type", job.jobType],
    ["Experience", job.experience],
    ["Education", job.education],
    ["Vacancies", String(job.vacancies)],
    ["Apply before", formatDate(job.deadline)],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/jobs" className="hover:text-brand-700">Jobs</Link> / <Link href={`/jobs?category=${encodeURIComponent(job.category)}`} className="hover:text-brand-700">{job.category}</Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-start gap-5">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-700 font-display text-2xl font-bold text-white">
                {job.company.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                {job.featured && <span className="mb-2 inline-block rounded-full bg-gold-100 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-gold-600">Featured</span>}
                <h1 className="font-display text-3xl font-bold text-brand-900 sm:text-4xl">{job.title}</h1>
                <p className="mt-1 text-muted">{job.company} · {job.city}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl bg-brand-50 px-5 py-4">
              <p className="text-lg font-bold text-brand-800">{salaryRange(job.salaryMin, job.salaryMax)}<span className="text-sm font-normal text-muted"> / month</span></p>
              <p className="text-sm text-muted">Posted {timeAgo(job.createdAt)}</p>
            </div>
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-brand-900">Job description</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-[#33423b]">{job.description}</p>
            <h2 className="font-display mt-8 text-2xl font-bold text-brand-900">Requirements</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-[#33423b]">{job.requirements}</p>
          </div>
        </div>

        <aside>
          <div className="card sticky top-24 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">Apply for this job</p>
            <p className="font-display mt-2 text-4xl font-bold text-brand-800">Rs {s.fee}</p>
            <p className="text-sm text-muted">one-time application fee</p>
            <ol className="mt-5 space-y-3 text-sm">
              <li className="flex gap-3"><b className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs text-brand-800">1</b> Fee ada karein (JazzCash / Easypaisa / Bank)</li>
              <li className="flex gap-3"><b className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs text-brand-800">2</b> Transaction ID submit karein</li>
              <li className="flex gap-3"><b className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs text-brand-800">3</b> Application form bharein</li>
            </ol>
            <Link href={`/apply/${job.id}`} className="btn-primary mt-6 w-full">Apply now – Rs {s.fee}</Link>
            <p className="mt-3 text-center text-xs text-muted">Selection ka faisla employer karta hai. Job guarantee nahi hai.</p>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-brand-900">Similar jobs</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {similar.map((j) => <JobCard key={j.id} job={j} />)}
          </div>
        </section>
      )}
    </div>
  );
}
