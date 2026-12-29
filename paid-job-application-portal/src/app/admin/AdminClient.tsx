"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, CITIES, JOB_TYPES } from "@/lib/jobs-data";

async function post(body: unknown) {
  const r = await fetch("/api/admin/action", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Failed");
  return d;
}

export function LoginForm() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  return (
    <form
      className="card mx-auto mt-16 max-w-sm space-y-4 p-7"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const r = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: pw }),
        });
        if (r.ok) router.refresh();
        else setErr((await r.json()).error || "Error");
      }}
    >
      <h1 className="font-display text-2xl font-bold text-brand-900">Admin login</h1>
      <div>
        <label className="label" htmlFor="pw">Password</label>
        <input id="pw" type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} required />
      </div>
      {err && <p className="text-sm font-medium text-red-600">{err}</p>}
      <button className="btn-primary w-full">Login</button>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      className="btn-ghost !py-1.5 text-sm"
      onClick={async () => {
        await fetch("/api/admin/login", { method: "DELETE" });
        router.refresh();
      }}
    >
      Logout
    </button>
  );
}

export function ActionBtn({
  label,
  body,
  tone = "default",
  confirmText,
}: {
  label: string;
  body: Record<string, unknown>;
  tone?: "default" | "good" | "bad";
  confirmText?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const cls =
    tone === "good"
      ? "bg-brand-700 text-white hover:bg-brand-800"
      : tone === "bad"
        ? "bg-red-600 text-white hover:bg-red-700"
        : "border border-line bg-white hover:bg-paper-2";
  return (
    <button
      disabled={busy}
      className={`rounded-md px-2.5 py-1 text-xs font-semibold disabled:opacity-50 ${cls}`}
      onClick={async () => {
        if (confirmText && !confirm(confirmText)) return;
        setBusy(true);
        try {
          await post(body);
          router.refresh();
        } catch (e) {
          alert(e instanceof Error ? e.message : "Error");
        } finally {
          setBusy(false);
        }
      }}
    >
      {label}
    </button>
  );
}

const SETTING_FIELDS: [string, string][] = [
  ["fee", "Application fee (PKR)"],
  ["jazzcash_number", "JazzCash number"],
  ["jazzcash_title", "JazzCash account title"],
  ["easypaisa_number", "Easypaisa number"],
  ["easypaisa_title", "Easypaisa account title"],
  ["bank_name", "Bank name"],
  ["bank_account", "Bank account number"],
  ["bank_iban", "IBAN"],
  ["bank_title", "Bank account title"],
  ["whatsapp", "WhatsApp (92300… format, no +)"],
  ["support_email", "Support email"],
];

export function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [msg, setMsg] = useState("");
  return (
    <form
      className="card grid gap-5 p-6 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg("");
        try {
          await post({ type: "settings", values: v });
          setMsg("Saved ✓");
          router.refresh();
        } catch (x) {
          setMsg(x instanceof Error ? x.message : "Error");
        }
      }}
    >
      <p className="sm:col-span-2 text-sm text-muted">
        Yeh woh account numbers hain jin par users apni fee bhejenge. Yahan apne asli JazzCash / Easypaisa / Bank details daalein.
      </p>
      {SETTING_FIELDS.map(([k, label]) => (
        <div key={k}>
          <label className="label">{label}</label>
          <input className="input" value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
        </div>
      ))}
      <div className="flex items-center gap-4 sm:col-span-2">
        <button className="btn-primary">Save settings</button>
        {msg && <span className="text-sm font-semibold text-brand-700">{msg}</span>}
      </div>
    </form>
  );
}

export function JobForm() {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [f, setF] = useState({
    title: "",
    company: "",
    city: "Lahore",
    category: CATEGORIES[0],
    jobType: "Full Time",
    salaryMin: "40000",
    salaryMax: "60000",
    vacancies: "1",
    experience: "1-2 years",
    education: "Bachelor's degree",
    description: "",
    requirements: "",
    featured: false,
  });
  const set = (k: string, val: string | boolean) => setF({ ...f, [k]: val });
  return (
    <form
      className="card grid gap-4 p-6 sm:grid-cols-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg("");
        try {
          await post({ type: "job_add", ...f });
          setMsg("Job added ✓");
          setF({ ...f, title: "", company: "", description: "", requirements: "" });
          router.refresh();
        } catch (x) {
          setMsg(x instanceof Error ? x.message : "Error");
        }
      }}
    >
      <h3 className="font-display text-xl font-bold text-brand-900 sm:col-span-3">Nayi job add karein</h3>
      <div><label className="label">Job title *</label><input required className="input" value={f.title} onChange={(e) => set("title", e.target.value)} /></div>
      <div><label className="label">Company *</label><input required className="input" value={f.company} onChange={(e) => set("company", e.target.value)} /></div>
      <div><label className="label">City</label><select className="input" value={f.city} onChange={(e) => set("city", e.target.value)}>{CITIES.map((c) => <option key={c.city}>{c.city}</option>)}</select></div>
      <div><label className="label">Category</label><select className="input" value={f.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label className="label">Type</label><select className="input" value={f.jobType} onChange={(e) => set("jobType", e.target.value)}>{JOB_TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label className="label">Vacancies</label><input type="number" min={1} className="input" value={f.vacancies} onChange={(e) => set("vacancies", e.target.value)} /></div>
      <div><label className="label">Salary min</label><input type="number" className="input" value={f.salaryMin} onChange={(e) => set("salaryMin", e.target.value)} /></div>
      <div><label className="label">Salary max</label><input type="number" className="input" value={f.salaryMax} onChange={(e) => set("salaryMax", e.target.value)} /></div>
      <div><label className="label">Experience</label><input className="input" value={f.experience} onChange={(e) => set("experience", e.target.value)} /></div>
      <div className="sm:col-span-3"><label className="label">Description</label><textarea rows={3} className="input" value={f.description} onChange={(e) => set("description", e.target.value)} /></div>
      <div className="sm:col-span-3"><label className="label">Requirements</label><textarea rows={3} className="input" value={f.requirements} onChange={(e) => set("requirements", e.target.value)} /></div>
      <label className="flex items-center gap-2 text-sm sm:col-span-3"><input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured job</label>
      <div className="flex items-center gap-4 sm:col-span-3">
        <button className="btn-primary">Add job</button>
        {msg && <span className="text-sm font-semibold text-brand-700">{msg}</span>}
      </div>
    </form>
  );
}
