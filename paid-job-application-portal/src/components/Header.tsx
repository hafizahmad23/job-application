import Link from "next/link";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/jobs", label: "Browse Jobs" },
  { href: "/#how", label: "How it works" },
  { href: "/#fee", label: "Fee" },
  { href: "/track", label: "Track Application" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="RozgarHub PK home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#33423b] transition hover:bg-brand-50 hover:text-brand-800"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/jobs" className="btn-primary hidden !py-2 text-sm sm:inline-flex">
            Apply Now
          </Link>
          <details className="relative md:hidden">
            <summary className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white" aria-label="Menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-line bg-white p-2 shadow-xl">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-brand-50">
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
