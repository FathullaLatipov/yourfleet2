"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Wordmark } from "@/components/Brand";

const SHELL_ROUTES =
  /^\/(dashboard|fleet|repairs|bookings|trailers|drivers|issues|tasks|deadlines|comm-log|service-records|expenses|analytics|work-orders|loans|reports|ai-dispatch|fuel|toll|map|inventory|faults|track|profile|pti|tg|provider|admin)/;

const COLS: [string, [string, string][]][] = [
  ["Product", [["Today", "/#product"], ["Maintenance", "/#features"], ["Inspections", "/#features"], ["Pricing", "/#pricing"]]],
  ["Company", [["About", "/#product"], ["Contact", "/#contact"], ["Privacy", "/#"]]],
  ["Account", [["Log in", "/login"], ["Sign up", "/register"], ["Book a demo", "/register"]]],
];

export function Footer() {
  const pathname = usePathname();
  if (SHELL_ROUTES.test(pathname)) return null;
  if (/^\/(login|register|forgot-password|reset-password)/.test(pathname)) return null;

  return (
    <footer className="ui-sans border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-3 max-w-xs text-sm text-steel">
            Fleet maintenance, paperwork and compliance for trucking fleets, on one screen.
          </p>
        </div>
        {COLS.map(([title, links]) => (
          <div key={title}>
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">{title}</p>
            <ul className="mt-3 space-y-2">
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-steel hover:text-ink">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-faint sm:px-6">
          © {new Date().getFullYear()} Fleet. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
