import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { applications, jobs, payments, settings } from "@/db/schema";
import { isAdmin } from "@/lib/admin-auth";
import { DEFAULT_SETTINGS } from "@/lib/settings-defaults";
import { CATEGORY_DEFS, CITIES, JOB_TYPES } from "@/lib/jobs-data";

const num = (v: unknown) => Number.parseInt(String(v ?? ""), 10);

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  switch (b.type) {
    case "payment": {
      const id = num(b.id);
      const action = b.action;
      if (!Number.isInteger(id) || (action !== "verified" && action !== "rejected" && action !== "pending")) {
        return NextResponse.json({ error: "Invalid" }, { status: 400 });
      }
      await db.update(payments).set({ status: action }).where(eq(payments.id, id));
      await db.update(applications).set({ status: action }).where(eq(applications.paymentId, id));
      return NextResponse.json({ ok: true });
    }
    case "application": {
      const id = num(b.id);
      const status = String(b.status);
      if (!Number.isInteger(id) || !["pending", "verified", "shortlisted", "rejected"].includes(status)) {
        return NextResponse.json({ error: "Invalid" }, { status: 400 });
      }
      await db.update(applications).set({ status }).where(eq(applications.id, id));
      return NextResponse.json({ ok: true });
    }
    case "settings": {
      const values = (b.values ?? {}) as Record<string, unknown>;
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (typeof values[key] !== "string") continue;
        let value = (values[key] as string).trim().slice(0, 200);
        if (!value) continue;
        if (key === "fee") {
          const n = num(value);
          if (!Number.isInteger(n) || n < 1) continue;
          value = String(n);
        }
        await db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value } });
      }
      return NextResponse.json({ ok: true });
    }
    case "job_add": {
      const title = String(b.title ?? "").trim();
      const company = String(b.company ?? "").trim();
      const city = String(b.city ?? "");
      const category = String(b.category ?? "");
      const jobType = String(b.jobType ?? "Full Time");
      const loc = CITIES.find((c) => c.city === city);
      if (title.length < 3 || company.length < 2 || !loc || !CATEGORY_DEFS.some((c) => c.name === category) || !JOB_TYPES.includes(jobType)) {
        return NextResponse.json({ error: "Title, company, city aur category sahi se bharein." }, { status: 400 });
      }
      const salaryMin = Math.max(0, num(b.salaryMin) || 30000);
      const salaryMax = Math.max(salaryMin, num(b.salaryMax) || salaryMin + 10000);
      const description = String(b.description ?? "").trim() || `${company} is hiring a ${title} in ${city}.`;
      await db.insert(jobs).values({
        title,
        company,
        city,
        province: loc.province,
        category,
        jobType,
        experience: String(b.experience ?? "1-2 years").slice(0, 40),
        education: String(b.education ?? "Bachelor's degree").slice(0, 80),
        salaryMin,
        salaryMax,
        vacancies: Math.max(1, num(b.vacancies) || 1),
        description,
        requirements: String(b.requirements ?? "").trim() || "• As per employer requirements",
        featured: b.featured === true,
        deadline: new Date(Date.now() + 30 * 86400000),
      });
      return NextResponse.json({ ok: true });
    }
    case "job_delete": {
      const id = num(b.id);
      if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid" }, { status: 400 });
      await db.delete(jobs).where(eq(jobs.id, id));
      return NextResponse.json({ ok: true });
    }
    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
