import Link from "next/link";
import { salaryRange, timeAgo } from "@/lib/utils";

export type JobCardData = {
  id: number;
  title: string;
  company: string;
  city: string;
  category: string;
  jobType: string;
  experience: string;
  salaryMin: number;
  salaryMax: number;
  vacancies: number;
  featured: boolean;
  createdAt: Date;
};

export function JobCard({ job }: { job: JobCardData }) {
  const initials = job.company
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <Link
      href={`/jobs/${job.id}`}
      className="card group relative block p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_14px_32px_-18px_rgba(7,52,39,0.45)]"
    >
      {job.featured && (
        <span className="absolute right-4 top-4 rounded-full bg-gold-100 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-gold-600">
          Featured
        </span>
      )}
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 font-display text-lg font-bold text-brand-700">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate pr-16 text-[1.02rem] font-semibold text-ink group-hover:text-brand-700">{job.title}</h3>
          <p className="truncate text-sm text-muted">{job.company}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="chip">📍 {job.city}</span>
        <span className="chip">{job.jobType}</span>
        <span className="chip">{job.experience}</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
        <p className="text-sm font-semibold text-brand-800">{salaryRange(job.salaryMin, job.salaryMax)}<span className="font-normal text-muted"> /month</span></p>
        <p className="text-xs text-muted">{job.vacancies} {job.vacancies > 1 ? "posts" : "post"} · {timeAgo(job.createdAt)}</p>
      </div>
    </Link>
  );
}
