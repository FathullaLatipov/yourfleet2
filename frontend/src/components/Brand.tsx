/* Product wordmark. PLACEHOLDER — set BRAND_NAME to your own product name.
   (Do not ship this as "FleetCore"; that name/logo is Kaizen's trademark.) */
export const BRAND_NAME = "fleet";

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="var(--color-pine)" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="16" cy="16" r="3" fill="#fff" />
    </svg>
  );
}

export function Wordmark({
  className = "",
  mark = "h-7 w-7",
  text = "text-xl",
}: {
  className?: string;
  mark?: string;
  text?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <BrandMark className={mark} />
      <span className={`font-bold lowercase tracking-tight text-ink [font-variant:normal] ${text}`}>
        {BRAND_NAME}
      </span>
    </span>
  );
}
