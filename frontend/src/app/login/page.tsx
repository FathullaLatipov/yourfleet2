"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { Wordmark } from "@/components/Brand";
import { useAuth } from "@/lib/auth";

const LIVE = [
  { unit: "T-104", pos: 62, note: "PM in 1,800 km" },
  { unit: "C-07", pos: 46, note: "Insurance 9d" },
  { unit: "N-512", pos: 22, note: "In shop 2d" },
];

function LiveFleetCard() {
  return (
    <div className="mt-8 max-w-lg rounded-xl border border-line bg-panel/70 p-4 shadow-(--shadow-card)">
      <div className="flex items-center justify-between text-xs text-steel">
        <span className="inline-flex items-center gap-2 font-semibold text-ink">
          <span className="h-2 w-2 rounded-full bg-pine" /> Live fleet
        </span>
        <span className="text-faint">3 companies · updated just now</span>
      </div>
      <ul className="mt-3 space-y-3">
        {LIVE.map((r) => (
          <li key={r.unit} className="flex items-center gap-4">
            <span className="w-12 shrink-0 text-sm font-semibold text-ink">{r.unit}</span>
            <span className="relative h-1 flex-1 rounded-full bg-mist">
              <span className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-pine/40" style={{ width: `${r.pos}%` }} />
              <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-pine bg-panel" style={{ left: `${r.pos}%` }} />
            </span>
            <span className="w-28 shrink-0 text-right text-sm text-steel">{r.note}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 border-t border-line pt-3 text-xs text-steel">
        PM due <b className="text-ink">3</b> · Papers expiring <b className="text-ink">4</b> · In shop <b className="text-ink">2</b>
      </div>
    </div>
  );
}

function LoginInner() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await login(email, password);
      const next = params.get("next");
      router.push(next ?? (user.role === "provider" ? "/provider" : user.role === "admin" ? "/admin" : "/dashboard"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]">
      {/* Left — hero */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-panel px-10 py-10 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{ backgroundImage: "radial-gradient(var(--color-line) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
          aria-hidden
        />
        <div className="relative"><Wordmark /></div>
        <div className="relative max-w-xl">
          <p className="text-sm font-semibold text-steel">Trucks · Trailers · Maintenance · Compliance</p>
          <h1 className="display mt-3 text-5xl font-bold leading-[1.05]">
            Every truck and every paper, <span className="text-pine">for every company you run.</span>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-steel">
            Built for fleet specialists: PM by odometer, expiring paperwork, shop time and costs. Each company you work
            for keeps its own data in its own workspace, and you switch between them in one click.
          </p>
          <LiveFleetCard />
        </div>
        <div className="relative" />
      </div>

      {/* Right — sign in */}
      <div className="flex items-center justify-center bg-mist px-4 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-6 lg:hidden"><Wordmark /></div>
          <div className="card p-7">
            <h2 className="display text-2xl font-bold">Welcome back</h2>
            <p className="mt-1 text-sm text-steel">Sign in to your fleet workspace.</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-steel" htmlFor="email">Email</label>
                <input id="email" type="email" required className="field mt-1" value={email}
                       onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </div>
              <div>
                <label className="text-xs font-semibold text-steel" htmlFor="password">Password</label>
                <div className="relative mt-1">
                  <input id="password" type={show ? "text" : "password"} required className="field !pr-10" value={password}
                         onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                  <button type="button" onClick={() => setShow((s) => !s)} aria-label="Show password"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-steel">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" /></svg>
                  </button>
                </div>
              </div>
              {error && (
                <p className="text-sm font-medium text-danger">
                  {error}
                  {/not verified/i.test(error) && email && (
                    <> <Link href={`/register?verify=${encodeURIComponent(email)}`} className="font-semibold text-pine hover:underline">Enter the code →</Link></>
                  )}
                </p>
              )}
              <button className="btn w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
            </form>

            <p className="mt-4 text-sm text-steel">
              One account can work for several companies. Forgot your password?{" "}
              <Link href={email ? `/forgot-password?email=${encodeURIComponent(email)}` : "/forgot-password"}
                    className="font-semibold text-pine hover:underline">Reset it.</Link>
            </p>
            <div className="mt-5 border-t border-line pt-4 text-sm text-steel">
              New here? <Link href="/register" className="font-semibold text-pine hover:underline">Sign up</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense><LoginInner /></Suspense>;
}
