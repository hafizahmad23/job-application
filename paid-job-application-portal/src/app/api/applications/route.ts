import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { applications, payments } from "@/db/schema";
import { makeRef, normalizePhone } from "@/lib/utils";

const str = (v: unknown, max = 500) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const payRef = str(b.paymentRef, 30);
  const [pay] = await db.select().from(payments).where(eq(payments.ref, payRef)).limit(1);
  if (!pay) return NextResponse.json({ error: "Pehle fee ada karein aur payment proof submit karein." }, { status: 402 });
  if (pay.status === "rejected") return NextResponse.json({ error: "Aap ki payment reject ho chuki hai. Support se rabta karein." }, { status: 402 });
  if (pay.used) return NextResponse.json({ error: "Is payment par application pehle hi submit ho chuki hai." }, { status: 409 });

  const fullName = str(b.fullName, 80);
  const fatherName = str(b.fatherName, 80);
  const cnic = str(b.cnic, 20).replace(/[^0-9]/g, "");
  const phone = normalizePhone(str(b.phone, 20));
  const email = str(b.email, 120);
  const city = str(b.city, 60);
  const dob = str(b.dob, 20);
  const gender = str(b.gender, 20);
  const education = str(b.education, 80);
  const experienceYears = Math.max(0, Math.min(50, Number.parseInt(str(b.experienceYears, 3), 10) || 0));
  const expectedSalary = Number.parseInt(str(b.expectedSalary, 9), 10) || null;
  const skills = str(b.skills, 600);
  const coverNote = str(b.coverNote, 1500) || null;
  const cvLink = str(b.cvLink, 300) || null;

  if (fullName.length < 3) return NextResponse.json({ error: "Poora naam likhein." }, { status: 400 });
  if (fatherName.length < 3) return NextResponse.json({ error: "Walid ka naam likhein." }, { status: 400 });
  if (cnic.length !== 13) return NextResponse.json({ error: "CNIC 13 digits ka hona chahiye." }, { status: 400 });
  if (!/^03\d{9}$/.test(phone)) return NextResponse.json({ error: "Sahi mobile number likhein (03XXXXXXXXX)." }, { status: 400 });
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Email sahi nahi hai." }, { status: 400 });
  if (!city) return NextResponse.json({ error: "City likhein." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return NextResponse.json({ error: "Date of birth select karein." }, { status: 400 });
  if (!["Male", "Female", "Other"].includes(gender)) return NextResponse.json({ error: "Gender select karein." }, { status: 400 });
  if (!education) return NextResponse.json({ error: "Education select karein." }, { status: 400 });
  if (skills.length < 3) return NextResponse.json({ error: "Apni skills likhein." }, { status: 400 });
  if (cvLink && !/^https?:\/\//i.test(cvLink)) return NextResponse.json({ error: "CV link http:// ya https:// se shuru hona chahiye." }, { status: 400 });

  // Claim the payment atomically so it can only be used once.
  const claimed = await db
    .update(payments)
    .set({ used: true })
    .where(and(eq(payments.id, pay.id), eq(payments.used, false)))
    .returning({ id: payments.id });
  if (!claimed.length) return NextResponse.json({ error: "Is payment par application pehle hi submit ho chuki hai." }, { status: 409 });

  const ref = makeRef("APP");
  try {
    await db.insert(applications).values({
      ref,
      jobId: pay.jobId,
      paymentId: pay.id,
      fullName,
      fatherName,
      cnic,
      phone,
      email: email || null,
      city,
      dob,
      gender,
      education,
      experienceYears,
      expectedSalary,
      skills,
      coverNote,
      cvLink,
      status: pay.status === "verified" ? "verified" : "pending",
    });
  } catch {
    await db.update(payments).set({ used: false }).where(eq(payments.id, pay.id));
    return NextResponse.json({ error: "Application save nahi ho saki. Dobara try karein." }, { status: 500 });
  }
  return NextResponse.json({ ref });
}
