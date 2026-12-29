export function formatPKR(n: number) {
  return `Rs ${n.toLocaleString("en-PK")}`;
}

export function salaryRange(min: number, max: number) {
  const k = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n));
  return `Rs ${k(min)} – ${k(max)}`;
}

export function timeAgo(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  return `${Math.floor(days / 30)} month ago`;
}

export function formatDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function makeRef(prefix: string) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 7; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${s}`;
}

export function normalizePhone(p: string) {
  return p.replace(/[^0-9]/g, "");
}

export const STATUS_LABEL: Record<string, string> = {
  pending: "Payment verification pending",
  verified: "Verified – application submitted",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
};
