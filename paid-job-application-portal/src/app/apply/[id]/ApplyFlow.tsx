"use client";

import Link from "next/link";
import { useState } from "react";
import { CITIES } from "@/lib/jobs-data";

export type PayMethod = {
  key: string;
  title: string;
  lines: [string, string][];
  copy: string;
};

type Job = { id: number; title: string; company: string; city: string; category: string };

const EDUCATION = [
  "Matric",
  "Intermediate (FA/FSc/ICS)",
  "DAE / Diploma",
  "Bachelor's (14 years)",
  "BS / Bachelor's (16 years)",
  "Master's / MPhil",
  "PhD",
];

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setOk(true);
          setTimeout(() => setOk(false), 1500);
        } catch {}
      }}
      className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-50"
    >
      {ok ? "Copied ✓" : "Copy"}
    </button>
  );
}

async function compressImage(file: File): Promise<string> {
  const dataUrl: string = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  const img: HTMLImageElement = await new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = dataUrl;
  });
  const max = 1100;
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * scale);
  c.height = Math.round(img.height * scale);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.72);
}

export function ApplyFlow({
  job,
  fee,
  methods,
  demo,
  whatsapp,
  initialPayRef,
}: {
  job: Job;
  fee: number;
  methods: PayMethod[];
  demo: boolean;
  whatsapp: string;
  initialPayRef: string;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(initialPayRef ? 2 : 1);
  const [payRef, setPayRef] = useState(initialPayRef);
  const [appRef, setAppRef] = useState("");
  const [method, setMethod] = useState(methods[0].key);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [shot, setShot] = useState("");
  const [shotName, setShotName] = useState("");

  const [pay, setPay] = useState({ senderName: "", senderPhone: "", txnId: "" });
  const [f, setF] = useState({
    fullName: "",
    fatherName: "",
    cnic: "",
    phone: "",
    email: "",
    city: job.city,
    dob: "",
    gender: "",
    education: "",
    experienceYears: "0",
    expectedSalary: "",
    skills: "",
    coverNote: "",
    cvLink: "",
  });

  const active = methods.find((m) => m.key === method)!;

  async function submitPayment(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, method, ...pay, screenshot: shot || undefined }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Kuch ghalat ho gaya.");
      setPayRef(d.ref);
      setF((p) => ({ ...p, phone: pay.senderPhone, fullName: pay.senderName }));
      window.history.replaceState(null, "", `/apply/${job.id}?pay=${d.ref}`);
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentRef: payRef, ...f }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Kuch ghalat ho gaya.");
      setAppRef(d.ref);
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  const steps = ["Fee payment", "Application form", "Done"];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Link href={`/jobs/${job.id}`} className="text-sm text-muted hover:text-brand-700">← Back to job</Link>
        <h1 className="font-display mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">Apply for {job.title}</h1>
        <p className="text-muted">{job.company} · {job.city}</p>
      </div>

      {/* Stepper */}
      <ol className="mb-8 flex items-center gap-2 sm:gap-4">
        {steps.map((t, i) => {
          const n = i + 1;
          const done = step > n;
          const cur = step === n;
          return (
            <li key={t} className="flex flex-1 items-center gap-3">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  done ? "bg-brand-600 text-white" : cur ? "bg-gold-500 text-brand-950" : "bg-paper-2 text-muted"
                }`}
              >
                {done ? "✓" : n}
              </span>
              <span className={`hidden text-sm font-semibold sm:block ${cur ? "text-brand-900" : "text-muted"}`}>{t}</span>
              {n < 3 && <span className={`h-px flex-1 ${done ? "bg-brand-500" : "bg-line"}`} />}
            </li>
          );
        })}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          {err && (
            <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {err}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="card p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-brand-900">Step 1: Rs {fee} application fee ada karein</h2>
                <p className="mt-1 text-sm text-muted">Neeche diye gaye account mein fee bhejein, phir payment ki details submit karein. Payment ke baad hi application form khulega.</p>

                {demo && (
                  <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                    <b>Demo account numbers.</b> Site owner ne abhi apne account numbers set nahi kiye. Asli payment na bhejein.
                    (Owner: <Link href="/admin" className="font-semibold underline">Admin → Settings</Link> mein apne numbers daalein.)
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                  {methods.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMethod(m.key)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                        method === m.key ? "border-brand-600 bg-brand-700 text-white" : "border-line bg-white hover:border-brand-400"
                      }`}
                    >
                      {m.key}
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-brand-200 bg-brand-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{active.key} account details</p>
                  <dl className="mt-3 space-y-3">
                    {active.lines.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <dt className="text-xs text-muted">{k}</dt>
                          <dd className="break-all font-mono text-lg font-semibold text-brand-950">{v}</dd>
                        </div>
                        <CopyBtn text={v} />
                      </div>
                    ))}
                    <div>
                      <dt className="text-xs text-muted">Account title</dt>
                      <dd className="font-semibold text-brand-950">{active.title}</dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-brand-200 pt-3">
                      <dt className="text-sm font-semibold text-brand-900">Amount to send</dt>
                      <dd className="font-display text-2xl font-bold text-brand-800">Rs {fee}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <form onSubmit={submitPayment} className="card space-y-5 p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-brand-900">Payment ki details</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="sn">Sender / account holder name *</label>
                    <input id="sn" required className="input" value={pay.senderName} onChange={(e) => setPay({ ...pay, senderName: e.target.value })} placeholder="Jis account se paisay bheje" />
                  </div>
                  <div>
                    <label className="label" htmlFor="sp">Sender mobile number *</label>
                    <input id="sp" required inputMode="numeric" className="input" value={pay.senderPhone} onChange={(e) => setPay({ ...pay, senderPhone: e.target.value })} placeholder="03XXXXXXXXX" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="tx">Transaction ID (TID) *</label>
                    <input id="tx" required className="input font-mono uppercase" value={pay.txnId} onChange={(e) => setPay({ ...pay, txnId: e.target.value })} placeholder="e.g. 12345678901" />
                    <p className="mt-1 text-xs text-muted">Payment ke SMS / app receipt mein TID hoti hai.</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="ss">Payment screenshot (optional, behtar verification ke liye)</label>
                    <input
                      id="ss"
                      type="file"
                      accept="image/*"
                      className="input file:mr-3 file:rounded-md file:border-0 file:bg-brand-100 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-brand-800"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) { setShot(""); setShotName(""); return; }
                        try {
                          setShot(await compressImage(file));
                          setShotName(file.name);
                        } catch {
                          setErr("Screenshot read nahi ho saka.");
                        }
                      }}
                    />
                    {shotName && <p className="mt-1 text-xs text-brand-700">✓ {shotName} attached</p>}
                  </div>
                </div>
                <button disabled={busy} className="btn-primary w-full sm:w-auto">
                  {busy ? "Submitting…" : "Payment submit karein & form unlock karein →"}
                </button>
              </form>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={submitApplication} className="card space-y-6 p-6 sm:p-8">
              <div className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-900">
                ✅ Payment proof receive ho gaya (Ref: <b className="font-mono">{payRef}</b>). Is reference ko save kar lein – verification ke baad aap ki application confirm ho jayegi.
              </div>
              <h2 className="font-display text-2xl font-bold text-brand-900">Step 2: Application form</h2>

              <fieldset className="grid gap-5 sm:grid-cols-2">
                <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-gold-600">Personal details</legend>
                <Field label="Full name *" value={f.fullName} onChange={(v) => setF({ ...f, fullName: v })} required />
                <Field label="Father's name *" value={f.fatherName} onChange={(v) => setF({ ...f, fatherName: v })} required />
                <Field label="CNIC number *" value={f.cnic} onChange={(v) => setF({ ...f, cnic: v })} placeholder="13 digits (without dashes)" required inputMode="numeric" />
                <Field label="Mobile number *" value={f.phone} onChange={(v) => setF({ ...f, phone: v })} placeholder="03XXXXXXXXX" required inputMode="numeric" />
                <Field label="Email (optional)" type="email" value={f.email} onChange={(v) => setF({ ...f, email: v })} />
                <div>
                  <label className="label">City *</label>
                  <select required className="input" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })}>
                    {CITIES.map((c) => <option key={c.city}>{c.city}</option>)}
                    <option>Other</option>
                  </select>
                </div>
                <Field label="Date of birth *" type="date" value={f.dob} onChange={(v) => setF({ ...f, dob: v })} required />
                <div>
                  <label className="label">Gender *</label>
                  <select required className="input" value={f.gender} onChange={(e) => setF({ ...f, gender: e.target.value })}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </fieldset>

              <fieldset className="grid gap-5 sm:grid-cols-2">
                <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-gold-600">Education &amp; experience</legend>
                <div>
                  <label className="label">Highest education *</label>
                  <select required className="input" value={f.education} onChange={(e) => setF({ ...f, education: e.target.value })}>
                    <option value="">Select</option>
                    {EDUCATION.map((e) => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <Field label="Years of experience *" type="number" value={f.experienceYears} onChange={(v) => setF({ ...f, experienceYears: v })} required min={0} max={50} />
                <Field label="Expected salary (PKR / month)" type="number" value={f.expectedSalary} onChange={(v) => setF({ ...f, expectedSalary: v })} placeholder="e.g. 50000" />
                <Field label="CV / Resume link (Google Drive etc.)" value={f.cvLink} onChange={(v) => setF({ ...f, cvLink: v })} placeholder="https://…" />
                <div className="sm:col-span-2">
                  <label className="label">Skills *</label>
                  <textarea required rows={3} className="input" value={f.skills} onChange={(e) => setF({ ...f, skills: e.target.value })} placeholder="e.g. MS Excel, Tally, English communication" />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Short cover note (optional)</label>
                  <textarea rows={4} className="input" value={f.coverNote} onChange={(e) => setF({ ...f, coverNote: e.target.value })} placeholder="Apne baare mein chand lines…" />
                </div>
              </fieldset>

              <label className="flex items-start gap-3 text-sm text-[#33423b]">
                <input required type="checkbox" className="mt-1 h-4 w-4 accent-[#0b5640]" />
                Main tasdeeq karta/karti hu ke di gayi maloomat durust hain aur main <Link href="/terms" target="_blank" className="font-semibold text-brand-700 underline">Terms &amp; Refund Policy</Link> se agree hu.
              </label>

              <button disabled={busy} className="btn-primary w-full sm:w-auto">{busy ? "Submitting…" : "Submit application →"}</button>
            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="card p-8 text-center sm:p-12">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-3xl text-brand-700">✓</div>
              <h2 className="font-display mt-5 text-3xl font-bold text-brand-900">Application submit ho gayi!</h2>
              <p className="mx-auto mt-3 max-w-md text-muted">
                Aap ki payment verify hone ke baad application confirm ho jayegi (aam tor par 24 ghantay). Neeche diya reference save kar lein.
              </p>
              <div className="mx-auto mt-6 inline-block rounded-2xl border border-dashed border-brand-400 bg-brand-50 px-8 py-4">
                <p className="text-xs uppercase tracking-wider text-muted">Application reference</p>
                <p className="font-mono text-3xl font-bold text-brand-800">{appRef}</p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href={`/track?ref=${appRef}&phone=${f.phone}`} className="btn-primary">Track status</Link>
                <Link href="/jobs" className="btn-ghost">Aur jobs dekhein</Link>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-gold-600">Selected job</p>
            <p className="mt-2 font-semibold text-brand-900">{job.title}</p>
            <p className="text-sm text-muted">{job.company}</p>
            <p className="text-sm text-muted">{job.city} · {job.category}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm text-muted">Application fee</span>
              <span className="font-display text-2xl font-bold text-brand-800">Rs {fee}</span>
            </div>
          </div>
          <div className="card p-5 text-sm leading-relaxed text-muted">
            <p className="font-semibold text-ink">Madad chahiye?</p>
            <p className="mt-1">Payment ya form mein masla ho to WhatsApp par rabta karein.</p>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="btn-ghost mt-3 w-full text-sm">💬 WhatsApp support</a>
          </div>
          <p className="px-1 text-xs leading-relaxed text-muted">
            Fee sirf upar diye gaye official account par bhejein. Fee service charges hain; job ki guarantee nahi.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
  inputMode,
  min,
  max,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  inputMode?: "numeric" | "text";
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        className="input"
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        inputMode={inputMode}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
