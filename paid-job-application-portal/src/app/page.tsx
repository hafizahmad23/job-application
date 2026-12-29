import Link from "next/link";
import { count, desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { jobs } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { getSettings } from "@/lib/settings";
import { CITIES } from "@/lib/jobs-data";
import { JobCard } from "@/components/JobCard";

export const dynamic = "force-dynamic";

const CAT_ICONS: Record<string, string> = {
  "IT & Software": "💻",
  "Banking & Finance": "🏦",
  "Sales & Marketing": "📣",
  Education: "🎓",
  Healthcare: "🩺",
  "Engineering & Construction": "🏗️",
  "Admin & HR": "🗂️",
  "Customer Support": "🎧",
  "Logistics & Driving": "🚚",
  "Manufacturing & Textile": "🧵",
  "Hospitality & Retail": "🛎️",
  "Media & Design": "🎨",
};

const FAQ = [
  {
    q: "Application fee Rs 500 kyun hai?",
    a: "Yeh fee aap ki application ko process karne, details verify karne aur employer tak pohanchane ke service charges hain. Fee per application hoti hai.",
  },
  {
    q: "Payment kaise karni hai?",
    a: "Apply page par JazzCash, Easypaisa ya Bank Transfer ka account number diya hota hai. Wahan Rs 500 bhejein, phir Transaction ID (TID) aur apna naam/number form mein likhein.",
  },
  {
    q: "Kya job ki guarantee hai?",
    a: "Nahi. Hum aap ki application submit aur manage karte hain, lekin selection ka final faisla employer ka hota hai. Koi bhi platform asli job guarantee nahi de sakta.",
  },
  {
    q: "Payment verify hone mein kitna time lagta hai?",
    a: "Aam tor par 24 ghantay ke andar. Verification ke baad aap ki application status 'Verified' ho jata hai. Aap Track Application page se status check kar sakte hain.",
  },
  {
    q: "Agar payment galat ho jaye ya verify na ho to?",
    a: "Agar aap ki payment humein receive nahi hoti ya Transaction ID ghalat hoti hai to application reject ho sakti hai. Support se rabta karein, humari Refund Policy page par tafseel hai.",
  },
];

export default async function HomePage() {
  await ensureSeed();
  const s = await getSettings();

  const [[{ total }], [{ companies }], catRows, latest] = await Promise.all([
    db.select({ total: count() }).from(jobs),
    db.select({ companies: sql<number>`count(distinct ${jobs.company})::int` }).from(jobs),
    db
      .select({ category: jobs.category, n: sql<number>`count(*)::int` })
      .from(jobs)
      .groupBy(jobs.category)
      .orderBy(desc(sql`count(*)`)),
    db
      .select()
      .from(jobs)
      .orderBy(desc(jobs.featured), desc(jobs.createdAt))
      .limit(9),
  ]);

  return (
    <>
      {/* HERO */}
      <section className="hero-pattern relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-24">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gold-200">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" /> {total.toLocaleString()}+ live jobs across Pakistan
            </span>
            <h1 className="font-display mt-6 text-[2.6rem] font-bold leading-[1.05] sm:text-6xl">
              Apni agli job ke liye <span className="text-gold-400">aaj hi</span> apply karein.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Karachi se Gilgit tak, hazaron Pakistani jobs ek jagah. Job select karein, Rs {s.fee} application fee ada
              karein, aur apna form submit karein – hum aap ki application ko process karte hain.
            </p>

            <form action="/jobs" className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
              <input
                name="q"
                placeholder="Job title ya company (e.g. Accountant)"
                className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-[0.95rem] text-ink outline-none placeholder:text-[#9aa39e]"
              />
              <select
                name="city"
                className="rounded-xl bg-paper px-3 py-3 text-sm text-ink outline-none sm:w-44"
                defaultValue=""
              >
                <option value="">All cities</option>
                {CITIES.map((c) => (
                  <option key={c.city} value={c.city}>{c.city}</option>
                ))}
              </select>
              <button className="btn-primary !rounded-xl !py-3">Search jobs</button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-white/60">
              <span>Popular:</span>
              {["Accountant", "Teacher", "Software Engineer", "Driver", "Call Center"].map((t) => (
                <Link key={t} href={`/jobs?q=${encodeURIComponent(t)}`} className="rounded-full border border-white/15 px-3 py-1 text-white/80 hover:border-gold-400 hover:text-gold-200">
                  {t}
                </Link>
              ))}
            </div>
          </div>

          {/* Fee card */}
          <div className="fade-up self-center [animation-delay:150ms]">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-7 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-200">Application fee</p>
              <p className="font-display mt-2 text-6xl font-bold text-white">
                Rs {s.fee}
                <span className="ml-2 text-base font-normal text-white/50">/ application</span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {[
                  "Payment pehle, phir application form",
                  "JazzCash, Easypaisa & Bank Transfer",
                  "24 ghanton mein payment verification",
                  "Reference number se status tracking",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-500 text-[0.7rem] font-bold text-brand-950">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
              <Link href="/jobs" className="btn-gold mt-7 w-full">Browse jobs &amp; apply →</Link>
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="border-t border-white/10 bg-black/15">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-6 text-center sm:px-6 md:grid-cols-4">
            {[
              [`${total.toLocaleString()}+`, "Active jobs"],
              [`${CITIES.length}`, "Cities covered"],
              [`${catRows.length}`, "Job categories"],
              [`${companies.toLocaleString()}`, "Hiring companies"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl font-bold text-white">{n}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Categories</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">Apne field ki job dhoondein</h2>
          </div>
          <Link href="/jobs" className="hidden text-sm font-semibold text-brand-700 hover:underline sm:block">View all →</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {catRows.map((c) => (
            <Link
              key={c.category}
              href={`/jobs?category=${encodeURIComponent(c.category)}`}
              className="card group p-5 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="text-2xl">{CAT_ICONS[c.category] ?? "💼"}</span>
              <p className="mt-3 text-[0.95rem] font-semibold text-ink group-hover:text-brand-800">{c.category}</p>
              <p className="mt-0.5 text-xs text-muted">{c.n} open positions</p>
            </Link>
          ))}
        </div>
      </section>

      {/* LATEST */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Latest &amp; featured</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">Naye jobs, abhi open</h2>
          </div>
          <Link href="/jobs" className="btn-ghost hidden !py-2 text-sm sm:inline-flex">Saari jobs dekhein</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/jobs" className="btn-primary">Browse all {total.toLocaleString()}+ jobs</Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Process</p>
          <h2 className="font-display mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">4 aasaan steps mein apply</h2>
        </div>
        <div className="relative mt-12 grid gap-5 md:grid-cols-4">
          {[
            ["01", "Job select karein", "Search ya category se apni pasandeeda job chunein aur details parhein."],
            ["02", `Rs ${s.fee} fee ada karein`, "JazzCash / Easypaisa / Bank account mein fee bhejein aur Transaction ID likhein."],
            ["03", "Application form bharein", "Payment proof submit hote hi form unlock ho jata hai. Apni details likhein."],
            ["04", "Status track karein", "Reference number se verification aur shortlisting ka status dekhein."],
          ].map(([n, t, d]) => (
            <div key={n} className="card relative p-6">
              <span className="font-display text-4xl font-bold text-brand-200">{n}</span>
              <h3 className="mt-3 text-lg font-semibold text-brand-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEE */}
      <section id="fee" className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <div className="hero-pattern grid items-center gap-10 overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">Transparent pricing</p>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">Ek fee. Koi hidden charges nahi.</h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Har application ke liye sirf Rs {s.fee}. Is mein form processing, details verification aur status updates
              shamil hain. Koi monthly subscription nahi.
            </p>
            <p className="mt-4 rounded-xl border border-gold-500/30 bg-gold-500/10 p-4 text-sm leading-relaxed text-gold-100">
              ⚠️ Zaroori: Fee sirf humare official account numbers par bhejein jo Apply page par dikhaye jate hain. Kisi
              agent ya WhatsApp number ko alag se paise na dein.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7 text-ink">
            <p className="text-sm font-semibold text-muted">Per application</p>
            <p className="font-display text-5xl font-bold text-brand-800">Rs {s.fee}</p>
            <ul className="mt-5 space-y-3 text-sm">
              {["Application form processing", "Payment & details verification", "Reference number & status tracking", "Support via WhatsApp / email"].map((t) => (
                <li key={t} className="flex gap-3"><span className="font-bold text-brand-600">✓</span>{t}</li>
              ))}
            </ul>
            <Link href="/jobs" className="btn-primary mt-6 w-full">Start application</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-24 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">FAQ</p>
          <h2 className="font-display mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">Aam sawalat</h2>
        </div>
        <div className="mt-10 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="card group p-5 open:border-brand-300">
              <summary className="flex items-center justify-between gap-4 font-semibold text-brand-900">
                {f.q}
                <span className="text-xl text-gold-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
