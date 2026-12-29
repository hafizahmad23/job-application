import { db } from "@/db";
import { settings } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { DEFAULT_SETTINGS } from "@/lib/settings-defaults";

export type SiteSettings = {
  values: Record<string, string>;
  demo: boolean;
  fee: number;
};

export async function getSettings(): Promise<SiteSettings> {
  await ensureSeed();
  const rows = await db.select().from(settings);
  const values: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const r of rows) values[r.key] = r.value;
  const fee = Number.parseInt(values.fee, 10) || 500;
  const demo =
    values.jazzcash_number === DEFAULT_SETTINGS.jazzcash_number &&
    values.easypaisa_number === DEFAULT_SETTINGS.easypaisa_number &&
    values.bank_account === DEFAULT_SETTINGS.bank_account;
  return { values, demo, fee };
}
