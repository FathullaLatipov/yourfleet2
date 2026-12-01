import Link from "next/link";

/* Stylised glowing app-mockup panel (generic — no real screenshot). */
function GlowMock({ tint = "sky" }: { tint?: "sky" | "grape" | "teal" | "rose" }) {
  const glow = {
    sky: "from-sky/40 via-grape/30 to-teal/30",
    grape: "from-grape/40 via-sky/30 to-rose/30",
    teal: "from-teal/40 via-sky/30 to-grape/30",
    rose: "from-rose/40 via-grape/30 to-sky/30",
  }[tint];
  return (
    <div className="relative">
      <div className={`absolute -inset-6 rounded-[2rem] bg-gradient-to-tr ${glow} blur-2xl`} aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-(--shadow-lift)">
        <div className="flex items-center gap-1.5 border-b border-line bg-mist/60 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-moss/70" />
        </div>
        <div className="grid grid-cols-4 gap-2 p-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg border border-line bg-mist/40 p-2">
              <div className="h-1.5 w-8 rounded-full bg-line" />
              <div className="mt-2 h-4 w-6 rounded bg-pine/70" />
            </div>
          ))}
        </div>
        <div className="space-y-1.5 px-3 pb-3">
          {[80, 64, 72, 56].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-3 w-10 rounded bg-mist" />
              <span className="h-2 rounded-full bg-line" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const STRIP = [
  ["1 screen", "For oil, repairs, papers and PTI."],
  ["Every morning", "A list of what needs a decision."],
  ["ELD sync", "Odometer, hours and fuel."],
  ["Many companies", "One sign-in, data kept apart."],
];

const PROBLEMS = [
  ["Oil changes slip by", "Mileage lives in the ELD, the due date is in someone's head. The truck runs 3,000 miles over and nobody notices until the engine does."],
  ["Papers expire quietly", "A registration, an annual inspection or a medical card runs out, and you find out at a weigh station with the load on."],
  ["Trucks sit in the shop", "The drop promised Tuesday, it's Friday. Nobody chased it, because the repair lives in a text thread."],
  ["Defects get lost in chat", "A driver reports a cracked hose in the group chat. It scrolls away. Two weeks later it's a road call."],
];

const FEATURES = [
  ["Today", "One list of what needs a decision today", "Every morning Fleet puts overdue oil changes, expired papers, open defects, late shops and missing walk-arounds in one list, with the next action on each.", ["Overdue first, then due today, then this week", "One click to book, renew, chase or assign", "Filters by oil, shop, documents, PTI, drivers"], "sky"],
  ["Preventive maintenance", "Oil changes by odometer, not by memory", "Set the interval per truck type. Fleet reads the odometer from your ELD and shows how many miles each truck has used, which are over, and which shop did the last service.", ["Intervals by truck type or per truck", "Odometer and engine hours from your ELD", "Book the service straight from the overdue row"], "grape"],
  ["Repairs", "Every repair, from booked to back on the road", "Open a repair in seconds: truck, shop, what's wrong. Track it through booked, in the shop, waiting for parts and done, with the promised date, downtime and the invoice lines.", ["Downtime and promised dates, late shops flagged", "Invoice lines by system: brakes, engine, tires, labor", "Cost per truck, per mile and per kind of work"], "teal"],
  ["Inspections", "Weekly walk-arounds and defects with an owner", "Drivers send a walk-around every week. Your team reviews it, clears it, and turns anything into a defect with an owner and a due date — out of service if it has to be.", ["Pre-trip boards: who sent, who's missing", "Defects with owner, due date and repair link", "Roadside inspections and DOT corrections tracked"], "rose"],
];

const TRACK = [
  ["Trucks and trailers", "Units, VINs, plates, ownership, lease and status."],
  ["Drivers and teams", "Licences, medical cards, phones, dispatchers, team drivers."],
  ["Expiry reminders", "Registration, insurance, annual DOT, IFTA, finances."],
  ["Vendors", "Shops, dealers, tire and mobile service, with contacts."],
  ["Invoices and documents", "Every paper on file, attached to the truck or repair."],
  ["Roadside inspections", "Inspections, corrections and deadlines per report."],
  ["Several companies", "Run many fleets with one sign-in, each kept separate."],
  ["AI assistant", "Ask “which trucks are due this week?” and get the list."],
  ["User roles", "Owner, admin, specialist and view-only access."],
];

const START = [
  ["Send us your lists", "Trucks, trailers and drivers in any spreadsheet. We load them into your workspace."],
  ["Connect your ELD", "Paste your TrackPro token and odometers, hours and positions start coming in."],
  ["Work the list", "Your team opens Today each morning and clears what needs a decision."],
];

export default function HomePage() {
  return (
    <div className="ui-sans">
      {/* Hero */}
      <section className="bg-panel">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:py-24">
          <div>
            <p className="text-sm font-semibold text-pine">Fleet maintenance &amp; compliance for trucking</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Every truck, every repair, every paper. <span className="text-pine">On one screen.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
              Fleet tells your team what needs doing today: the oil change that&apos;s overdue, the insurance that
              expires Friday, the truck that&apos;s been in the shop too long, the defect nobody owns.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/register" className="btn text-base !px-6 !py-3">Book a demo</Link>
              <Link href="/#pricing" className="btn-quiet text-base !px-6 !py-3">See pricing</Link>
            </div>
          </div>
          <GlowMock tint="grape" />
        </div>
      </section>

      {/* Strip */}
      <section className="border-y border-line bg-mist/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {STRIP.map(([t, d]) => (
            <div key={t}>
              <p className="font-bold text-ink">{t}</p>
              <p className="mt-0.5 text-sm text-steel">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problems */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-faint">Sound familiar?</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-ink">
          Fleets don&apos;t break down all at once. They slip, one forgotten thing at a time.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map(([t, d]) => (
            <div key={t} className="card p-5">
              <h3 className="font-bold text-ink">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-steel">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The product */}
      <section id="product" className="bg-mist/40 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-faint">The product</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-ink">
            Built by people who run fleets, for the people who keep them rolling.
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-6xl space-y-16 px-4 sm:px-6">
          {FEATURES.map(([eyebrow, title, body, bullets, tint], i) => (
            <div key={title as string} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-pine">{eyebrow as string}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{title as string}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel">{body as string}</p>
                <ul className="mt-4 space-y-2">
                  {(bullets as string[]).map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pine" />{b}
                    </li>
                  ))}
                </ul>
              </div>
              <GlowMock tint={tint as "sky" | "grape" | "teal" | "rose"} />
            </div>
          ))}
        </div>
      </section>

      {/* Everything you track */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-faint">And the rest of the job</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">Everything your fleet team keeps track of.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACK.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line bg-panel p-5">
              <h3 className="font-bold text-ink">{t}</h3>
              <p className="mt-1 text-sm text-steel">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Getting started */}
      <section id="pricing" className="bg-mist/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-faint">Getting started</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">Running in a day, not a quarter.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {START.map(([t, d], i) => (
              <div key={t} className="card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-ink">
          See your next missed oil change before it happens.
        </h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="btn text-base !px-6 !py-3">Book a demo</Link>
          <Link href="/login" className="btn-quiet text-base !px-6 !py-3">Log in</Link>
        </div>
      </section>
    </div>
  );
}
