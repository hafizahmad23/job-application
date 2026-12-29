import Link from "next/link";
import type { Metadata } from "next";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { jobs } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { CATEGORIES, CITIES, JOB_TYPES } from "@/lib/jobs-data";
import { JobCard } from "@/components/JobCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Browse Jobs in Pakistan" };

const PAGE_SIZE = 18;

type SP = Promise<Record<string, string | string[] | undefined>>;

function one(v: string | string[] | undefined) {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

export default async function JobsPage({ searchParams }: { searchParams: SP }) {
  await ensureSeed();
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 80);
  const city = one(sp.city);
  const category = one(sp.category);
  const type = one(sp.type);
  const page = Math.max(1, Number.parseInt(one(sp.page), 10) || 1);

  const conds: (SQL | undefined)[] = [];
  if (q) {
    const like = `%${q.replace(/[%_]/g, "")}%`;
    conds.push(or(ilike(jobs.title, like), ilike(jobs.company, like), ilike(jobs.category, like)));
  }
  if (city) conds.push(eq(jobs.city, city));
  if (category) conds.push(eq(jobs.category, category));
  if (type) conds.push(eq(jobs.jobType, type));
  const where = conds.length ? and(...conds) : undefined;

  const [[{ total }], rows] = await Promise.all([
    db.select({ total: count() }).from(jobs).where(where),
    db
      .select()
      .from(jobs)
      .where(where)
      .orderBy(desc(jobs.featured), desc(jobs.createdAt), desc(jobs.id))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const href = (p: number) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (city) u.set("city", city);
    if (category) u.set("category", category);
    if (type) u.set("type", type);
    if (p > 1) u.set("page", String(p));
    const s = u.toString();
    return `/jobs${s ? `?${s}` : ""}`;
  };

  const windowStart = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => windowStart + i);

  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h1 className="font-display text-4xl font-bold">Pakistan Jobs</h1>
          <p className="mt-2 text-white/70">
            <span className="font-semibold text-gold-200">{total.toLocaleString()}</span> jobs mili
            {q ? <> for “{q}”</> : null}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[17rem_1fr]">
        <aside>
          <form className="card sticky top-24 space-y-4 p-5">
            <div>
              <label className="label" htmlFor="q">Keyword</label>
              <input id="q" name="q" defaultValue={q} placeholder="Title ya company" className="input" />
            </div>
            <div>
              <label className="label" htmlFor="city">City</label>
              <select id="city" name="city" defaultValue={city} className="input">
                <option value="">All cities</option>
                {CITIES.map((c) => <option key={c.city}>{c.city}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="category">Category</label>
              <select id="category" name="category" defaultValue={category} className="input">
                <option value="">All categories</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="type">Job type</label>
              <select id="type" name="type" defaultValue={type} className="input">
                <option value="">All types</option>
                {JOB_TYPES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button className="btn-primary w-full">Apply filters</button>
            {(q || city || category || type) && (
              <Link href="/jobs" className="block text-center text-sm font-medium text-brand-700 hover:underline">Clear filters</Link>
            )}
          </form>
        </aside>

        <div>
          {rows.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-4xl">🔎</p>
              <h2 className="font-display mt-3 text-2xl font-bold text-brand-900">Koi job nahi mili</h2>
              <p className="mt-2 text-sm text-muted">Filters change kar ke dobara try karein.</p>
              <Link href="/jobs" className="btn-primary mt-5">Saari jobs dekhein</Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {rows.map((j) => <JobCard key={j.id} job={j} />)}
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
              {page > 1 && <Link href={href(page - 1)} className="btn-ghost !py-2 text-sm">← Prev</Link>}
              {nums.map((n) => (
                <Link
                  key={n}
                  href={href(n)}
                  className={`grid h-10 min-w-10 place-items-center rounded-lg px-3 text-sm font-semibold ${
                    n === page ? "bg-brand-700 text-white" : "border border-line bg-white hover:border-brand-400"
                  }`}
                >
                  {n}
                </Link>
              ))}
              {page < pages && <Link href={href(page + 1)} className="btn-ghost !py-2 text-sm">Next →</Link>}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
