import { createHash } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "rh_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "admin12345";
}

export function adminToken() {
  return createHash("sha256").update(`${adminPassword()}::rozgarhub-pk`).digest("hex");
}

export async function isAdmin() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminToken();
}
