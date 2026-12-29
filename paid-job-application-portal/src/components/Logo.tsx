export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <rect width="40" height="40" rx="11" fill="#0b5640" />
      <path d="M11 29V11h8.2c3.6 0 5.8 1.9 5.8 4.9 0 2.2-1.2 3.8-3.2 4.5L26.2 29h-4.1l-3.6-7.7H15V29h-4Zm4-11h3.9c1.5 0 2.4-.7 2.4-2s-.9-2-2.4-2H15v4Z" fill="#faf7f0" />
      <path d="M28 10.5l1.1 2.4 2.4 1.1-2.4 1.1L28 17.5l-1.1-2.4-2.4-1.1 2.4-1.1L28 10.5Z" fill="#dcaa4c" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-[1.35rem] font-bold leading-none ${light ? "text-white" : "text-brand-900"}`}>
        Rozgar<span className="text-gold-500">Hub</span>
        <span className={`ml-1 align-top text-[0.6rem] font-sans font-semibold tracking-widest ${light ? "text-white/60" : "text-muted"}`}>
          PK
        </span>
      </span>
    </span>
  );
}
