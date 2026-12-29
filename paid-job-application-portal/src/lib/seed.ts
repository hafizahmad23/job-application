import { count } from "drizzle-orm";
import { db } from "@/db";
import { jobs, settings } from "@/db/schema";
import { generateJobs } from "@/lib/jobs-data";
import { DEFAULT_SETTINGS } from "@/lib/settings-defaults";

let seeding: Promise<void> | null = null;

async function run() {
  const [{ value }] = await db.select({ value: count() }).from(jobs);
  if (value === 0) {
    const all = generateJobs(1250);
    for (let i = 0; i < all.length; i += 250) {
      await db.insert(jobs).values(all.slice(i, i + 250));
    }
  }
  const [{ value: s }] = await db.select({ value: count() }).from(settings);
  if (s === 0) {
    await db
      .insert(settings)
      .values(Object.entries(DEFAULT_SETTINGS).map(([key, value]) => ({ key, value })))
      .onConflictDoNothing();
  }
}

export function ensureSeed() {
  if (!seeding) {
    seeding = run().catch((e) => {
      seeding = null;
      throw e;
    });
  }
  return seeding;
}
