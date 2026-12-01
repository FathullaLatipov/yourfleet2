"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Wordmark } from "@/components/Brand";
import { useAuth } from "@/lib/auth";

/* Shell + auth routes own their own chrome — the marketing header hides there. */
const SHELL_ROUTES =
  /^\/(dashboard|fleet|repairs|bookings|trailers|drivers|issues|tasks|deadlines|comm-log|service-records|expenses|analytics|work-orders|loans|reports|ai-dispatch|fuel|toll|map|inventory|faults|track|profile|pti|tg|provider|admin)/;

const NAV = [
  ["Product", "/#product"],
  ["Fleet service", "/#features"],
  ["Pricing", "/#pricing"],
  ["Contact", "/#contact"],
];

export function Header() {
  const { user } = useAuth();
  const pathname = usePathname();

  if (SHELL_ROUTES.test(pathname)) return null;
  if (/^\/(login|register|forgot-password|reset-password)/.test(pathname)) return null;

  return (
    <header className="ui-sans sticky top-0 z-[1100] border-b border-line bg-panel/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="Home"><Wordmark /></Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map(([label, href]) => (
            <Link key={label} href={href} className="text-sm font-medium text-steel hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <Link href="/dashboard" className="btn !py-2 text-sm">Open app</Link>
          ) : (
            <>
              <Link href="/login" className="hidden text-sm font-semibold text-ink hover:text-pine sm:inline">
                Log in
              </Link>
              <Link href="/register" className="hidden text-sm font-semibold text-ink hover:text-pine md:inline">
                Sign up
              </Link>
              <Link href="/register" className="btn !py-2 text-sm">Book a demo</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
