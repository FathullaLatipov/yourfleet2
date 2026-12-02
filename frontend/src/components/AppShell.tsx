"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark, Wordmark } from "@/components/Brand";
import { Loader } from "@/components/Loader";
import { useAuth } from "@/lib/auth";

/* Full-screen branded gate shown instead of the shell (sign-in / wrong role). */
function Gate({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-mist px-4 py-10">
      <div className="card w-full max-w-md p-8 text-center shadow-(--shadow-lift)">{children}</div>
    </div>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  today: <path d="M4 4.5h6.5V11H4V4.5ZM13.5 4.5H20V11h-6.5V4.5ZM4 13h6.5v6.5H4V13ZM13.5 13H20v6.5h-6.5V13Z" />,
  truck: <><path d="M2 16V7h11v9M13 10h5l3 3v3h-3M2 16h2m3.5 0H13m4.5 0H21" /><path d="M6 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm9 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
  trailer: <><path d="M3 6h15v9H3V6ZM18 10h3v5h-3M3 15v3M21 15v3" /><path d="M8 19.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm5 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" /></>,
  wrench: <path d="M14.5 6.5a4 4 0 0 1 5-3.9l-2.8 2.8 2 2 2.8-2.8a4 4 0 0 1-5.2 4.9L8 17.8A2.1 2.1 0 1 1 5 14.9l7.6-7.6a4 4 0 0 1 1.9-.8Z" />,
  clipboard: <><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 13.5h7M8.5 17h4.5" /></>,
  users: <><circle cx="9" cy="8.5" r="3.5" /><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15.5 5.6a3.5 3.5 0 0 1 0 5.8M17.5 14.7c1.6.7 2.7 2.2 3 4.8" strokeLinecap="round" /></>,
  report: <><path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z" strokeLinejoin="round" /><path d="M9 17v-3.5M12 17v-6M15 17v-4.5" strokeLinecap="round" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" strokeLinecap="round" /></>,
  map: <><path d="M12 21s-6.5-5.3-6.5-10.3a6.5 6.5 0 0 1 13 0C18.5 15.7 12 21 12 21Z" /><circle cx="12" cy="10.5" r="2.3" /></>,
  records: <><path d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z" strokeLinejoin="round" /><path d="M15 3.5V7h3.5M9 11h6M9 14.5h6" strokeLinecap="round" /></>,
  fuel: <><path d="M4.5 21V5.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2V21M3 21h12" /><path d="M7 6.5h4.5V11H7zM13.5 10h2l2.5 2.5V19a1.6 1.6 0 0 1-3.2 0v-4h-1.3" /></>,
  shop: <path d="M4.5 9.5 6 4h12l1.5 5.5M4.5 9.5V20h15V9.5M4.5 9.5h15M9.5 20v-5.5h5V20" />,
  alert: <><path d="M12 3.5 21.5 20h-19L12 3.5Z" strokeLinejoin="round" /><path d="M12 10v4.5M12 17.2v.3" strokeLinecap="round" /></>,
  bell: <><path d="M12 3a6 6 0 0 0-6 6v3.2l-1.7 3.3a.6.6 0 0 0 .5.9h14.4a.6.6 0 0 0 .5-.9L18 12.2V9a6 6 0 0 0-6-6Z" /><path d="M9.8 19.5a2.3 2.3 0 0 0 4.4 0" strokeLinecap="round" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16.5 4.5 4.5" strokeLinecap="round" /></>,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" strokeLinejoin="round" />,
};

function NavIcon({ name, className = "h-4 w-4 shrink-0" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor"
         strokeWidth="1.7" strokeLinejoin="round" aria-hidden>{ICONS[name]}</svg>
  );
}

interface NavItem { href: string; label: string; icon: string; children?: NavItem[] }

function leafActive(href: string, pathname: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  if (href === "/fleet") return pathname === "/fleet" || pathname.startsWith("/fleet/");
  if (href === "/work-orders") return pathname.startsWith("/work-orders");
  return pathname === href || pathname.startsWith(href + "/");
}

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Today", icon: "today" },
  {
    href: "/fleet", label: "Fleet", icon: "truck", children: [
      { href: "/fleet", label: "Trucks", icon: "truck" },
      { href: "/trailers", label: "Trailers", icon: "trailer" },
      { href: "/track", label: "Live map", icon: "map" },
    ],
  },
  {
    href: "/work-orders", label: "Maintenance", icon: "wrench", children: [
      { href: "/work-orders", label: "Repairs", icon: "wrench" },
      { href: "/service-records", label: "Service records", icon: "records" },
      { href: "/fuel", label: "Fuel", icon: "fuel" },
      { href: "/map", label: "Vendors", icon: "shop" },
    ],
  },
  {
    href: "/pti", label: "Inspections", icon: "clipboard", children: [
      { href: "/pti", label: "Pre-trip board", icon: "clipboard" },
      { href: "/faults", label: "Defects", icon: "alert" },
    ],
  },
  { href: "/drivers", label: "Drivers", icon: "users" },
  { href: "/reports", label: "Reports", icon: "report" },
  { href: "/profile", label: "Settings", icon: "gear" },
];

function SideLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = leafActive(item.href, pathname);
  return (
    <Link href={item.href}
          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            active ? "bg-mist text-pine" : "text-steel hover:bg-mist/70 hover:text-ink"}`}>
      <NavIcon name={item.icon} />{item.label}
    </Link>
  );
}

function NavGroup({ item, pathname }: { item: NavItem; pathname: string }) {
  const childActive = item.children!.some((c) => leafActive(c.href, pathname));
  const [open, setOpen] = useState(childActive);
  useEffect(() => { if (childActive) setOpen(true); }, [childActive]);
  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                childActive ? "text-ink" : "text-steel hover:bg-mist/70 hover:text-ink"}`}>
        <NavIcon name={item.icon} />{item.label}
        <svg viewBox="0 0 24 24" className={`ml-auto h-3.5 w-3.5 text-faint transition-transform ${open ? "rotate-90" : ""}`}
             fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
      </button>
      {open && (
        <div className="mt-0.5 ml-5 space-y-0.5 border-l border-line pl-2.5">
          {item.children!.map((c) => {
            const active = leafActive(c.href, pathname);
            return (
              <Link key={c.href + c.label} href={c.href}
                    className={`block rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-colors ${
                      active ? "bg-mist text-pine" : "text-steel hover:bg-mist/70 hover:text-ink"}`}>
                {c.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  if (!now) return <span className="w-24" />;
  const fmt = (tz: string) =>
    now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
  return (
    <div className="hidden text-right leading-tight md:block">
      <p className="text-xs font-bold text-ink">{fmt("America/New_York")} <span className="font-semibold text-faint">EST</span></p>
      <p className="text-[11px] text-faint">{fmt("Asia/Tashkent")} Tashkent</p>
    </div>
  );
}

export function AppShell({ title, children }: { title: string; children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  function signOut() { logout(); router.push("/"); }

  if (loading) return <Loader className="min-h-screen" />;
  if (!user) {
    return (
      <Gate>
        <BrandMark className="mx-auto h-12 w-12" />
        <h1 className="display mt-4 text-2xl font-bold">Sign in to Fleet</h1>
        <p className="mt-2 text-[15px] text-steel">
          Your fleet lives behind your account — trucks, maintenance schedules, inspections, repairs and every dollar spent.
        </p>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="btn mt-6 w-full !py-3">Sign in</Link>
        <Link href="/register" className="btn-quiet mt-2.5 w-full">Create a free account</Link>
      </Gate>
    );
  }
  // Admins use the fleet area too (the API allows it); only shops are sent away.
  if (user.role === "provider") {
    return (
      <Gate>
        <BrandMark className="mx-auto h-12 w-12" />
        <h1 className="display mt-4 text-2xl font-bold">This area is for carriers</h1>
        <p className="mt-2 text-[15px] text-steel">The fleet dashboard is for driver and fleet-manager accounts.</p>
        <Link href="/provider" className="btn mt-6 w-full !py-3">Open my shop dashboard</Link>
      </Gate>
    );
  }

  const carrier = user.carrier_name || "Fleet";
  const initials = (user.full_name || "U").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const firstName = (user.full_name || "").split(" ")[0];
  const flat = NAV.flatMap((i) => i.children ?? [i]);

  return (
    <div className="min-h-screen bg-mist">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-panel lg:flex">
        <div className="h-1 bg-pine" />
        <Link href="/dashboard" className="flex items-center px-5 pb-3 pt-4"><Wordmark /></Link>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
          {NAV.map((item) =>
            item.children
              ? <NavGroup key={item.label} item={item} pathname={pathname} />
              : <SideLink key={item.href} item={item} pathname={pathname} />)}
        </nav>
        <div className="border-t border-line px-3 py-3">
          {user.role === "admin" && (
            <Link href="/admin"
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-steel transition-colors hover:bg-mist hover:text-ink">
              Admin console
            </Link>
          )}
          <button onClick={signOut}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-steel transition-colors hover:bg-mist hover:text-ink">
            Sign out
          </button>
          <p className="px-3 pt-1 text-[11px] text-faint">© {new Date().getFullYear()} · Fleet</p>
        </div>
      </aside>

      {/* Content column */}
      <div className="flex min-h-screen flex-col lg:ml-60">
        {/* Top bar */}
        <div className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-panel px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Link href="/dashboard" className="lg:hidden" aria-label="Home"><BrandMark className="h-6 w-6" /></Link>
            <span className="inline-flex min-w-0 items-center gap-1.5 text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-pine" />
              <span className="truncate font-semibold text-ink">{carrier}</span>
              <span className="text-faint">›</span>
              <span className="truncate font-semibold text-steel">{title}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <Clock />
            <label className="relative hidden lg:block">
              <NavIcon name="search" className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input placeholder={`Search ${carrier}…`}
                     className="w-44 rounded-lg border border-line bg-mist/60 py-1.5 pl-8 pr-3 text-sm text-ink placeholder:text-faint focus:border-pine focus:outline-none xl:w-56" />
            </label>
            <span className="hidden items-center gap-1.5 text-sm font-semibold text-pine sm:inline-flex">
              <NavIcon name="spark" className="h-4 w-4" />Assistant
            </span>
            <button className="relative text-steel hover:text-ink" aria-label="Notifications">
              <NavIcon name="bell" className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger" />
            </button>
            <Link href="/profile" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pine-wash text-xs font-bold text-pine">{initials}</span>
              <span className="hidden text-sm font-semibold text-ink sm:inline">{firstName}</span>
            </Link>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="flex gap-1.5 overflow-x-auto border-b border-line bg-panel px-4 py-2 lg:hidden">
          {flat.map((item) => {
            const active = leafActive(item.href, pathname);
            return (
              <Link key={item.href + item.label} href={item.href}
                    className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                      active ? "bg-pine text-white" : "border border-line text-steel hover:text-ink"}`}>
                <NavIcon name={item.icon} className="h-4 w-4 shrink-0" />{item.label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
