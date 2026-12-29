import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-950 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
            Pakistan ka job application platform. Apni pasandeeda job select karein, application fee ada karein aur
            ek hi form mein apni details submit karein.
          </p>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-white/40">
            RozgarHub PK ek application-handling service hai. Application fee service charges hain; selection ka final
            faisla employer karta hai aur job ki guarantee nahi di jati.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-gold-400" href="/jobs">Browse all jobs</Link></li>
            <li><Link className="hover:text-gold-400" href="/track">Track application</Link></li>
            <li><Link className="hover:text-gold-400" href="/#how">How it works</Link></li>
            <li><Link className="hover:text-gold-400" href="/#faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-gold-400" href="/terms">Terms &amp; Refund Policy</Link></li>
            <li><Link className="hover:text-gold-400" href="/admin">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} RozgarHub PK. Made in Pakistan 🇵🇰
      </div>
    </footer>
  );
}
