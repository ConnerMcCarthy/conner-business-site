"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import ContractorAskAI from "../components/ContractorAskAI";

const ServiceAreaMap = dynamic(() => import("../components/ServiceAreaMap"), { ssr: false });

const ASHEVILLE: [number, number] = [35.5951, -82.5515];
const SERVICE_RADIUS_METERS = 40234; // 25 miles

const SERVICES = [
  {
    title: "Drains & sewer",
    desc: "Clogs, cleanouts, camera inspections.",
    icon: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  },
  {
    title: "Water heaters",
    desc: "Install, repair, tank & tankless.",
    icon: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
  },
  {
    title: "Repairs and Installations",
    desc: "Leaks, pipes, fixtures, toilets.",
    icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  },
];

export default function Theme2Home() {
  return (
    <main className="min-h-screen" style={{ color: "var(--text)", background: "var(--bg)" }}>
      {/* Header — opaque for readability over hero */}
      <header
        className="sticky z-30 border-b border-white/10 bg-[#0b1220]/95 backdrop-blur-md"
        style={{ top: "var(--topbar-height)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
          <div className="flex items-center gap-2">
            <Image
              src="/plumbing-logo.png"
              alt="Plumbing company logo"
              width={56}
              height={56}
              className="h-12 w-12 flex-shrink-0 rounded-lg object-contain md:h-14 md:w-14"
            />
            <div>
              <span className="text-sm font-semibold tracking-tight text-white md:text-base">
                Your Company Plumbing
              </span>
              <span className="ml-1.5 text-xs text-white/70 md:text-sm">· Asheville, NC</span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-white/90 md:flex md:gap-8">
            <a className="transition-opacity hover:text-white" href="#services">
              What we do
            </a>
            <a className="transition-opacity hover:text-white" href="#ask-ai">
              Smart FAQ
            </a>
            <a className="transition-opacity hover:text-white" href="#service-area">
              Service area
            </a>
            <a className="transition-opacity hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
          <a
            className="flex-shrink-0 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:bg-amber-300"
            href="tel:+15551234567"
          >
            Call
          </a>
        </div>
      </header>

      {/* Hero — gradient overlay, parallax background */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: "url('/plumbing-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Dark gradient overlay — stronger center, softer edges */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.35) 100%)",
          }}
        />

        {/* Hero content — centered, max-width, backdrop blur behind text */}
        <div className="relative z-10 mx-auto max-w-[1150px] px-4 py-20 text-center md:py-28 lg:py-32">
          <div className="mx-auto max-w-2xl rounded-2xl bg-[#0b1220]/75 px-6 py-8 backdrop-blur-sm md:px-10 md:py-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/90 md:text-sm">
              Licensed &amp; insured · Asheville &amp; surrounding areas
            </p>
            <h1 className="mt-5 text-[2.5rem] font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
              Reliable plumbing when you need it
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/95 md:text-lg md:leading-[1.6]">
              Repairs, installations, and emergencies. Same-day service when we can—clear pricing,
              no surprises.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-4">
              <a
                className="inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:bg-amber-300 hover:shadow-xl sm:w-auto"
                href="tel:+15551234567"
              >
                Call now
              </a>
              <a
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/60 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/25 hover:border-white/80 sm:w-auto"
                href="#contact"
              >
                Request service
              </a>
            </div>
            <a
              className="mt-6 inline-block text-sm font-medium text-amber-300 underline underline-offset-4 transition-colors hover:text-amber-200"
              href="tel:+15551234567"
            >
              24/7 emergency? Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip — credentials under hero */}
      <section
        className="border-b border-white/10 px-4 py-6 md:py-8"
        aria-label="Credentials"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-base font-semibold text-white md:flex-row md:justify-center md:gap-14 md:text-lg">
          {["Upfront pricing", "Same-day service", "Licensed & insured"].map((item) => (
            <span key={item}>
              <span className="text-amber-400" aria-hidden>✓</span> {item}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="bg-[#0b1220] py-10 md:py-16 scroll-mt-36"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            What we do
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm opacity-80">
            Residential and light commercial plumbing across Asheville and the area.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-white/15 bg-[#151f33] p-7"
              >
                <svg
                  className="mb-4 h-7 w-7 text-amber-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d={s.icon} />
                </svg>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-white/90">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ask AI — questions about business, prices, installation */}
      <section id="ask-ai" className="mx-auto max-w-3xl px-4 py-10 md:py-14 scroll-mt-36">
        <h2 className="mb-6 text-center text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Smart FAQ
        </h2>
        <ContractorAskAI />
      </section>

      {/* Service area map — true 25-mile radius around Asheville */}
      <section
        id="service-area"
        className="border-y border-white/10 bg-white/[0.03] py-10 md:py-14 scroll-mt-36"
        aria-label="Service area"
      >
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-center text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Service area
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-center text-sm text-white/70">
            We serve Asheville and surrounding communities within a 25-mile radius.
          </p>
          {/* isolate keeps Leaflet's high z-indexes below the sticky header */}
          <div className="isolate h-[400px] overflow-hidden rounded-xl border border-white/10 bg-white/5 md:h-[450px]">
            <ServiceAreaMap
              center={ASHEVILLE}
              radiusMeters={SERVICE_RADIUS_METERS}
              color="#3b82f6"
              fitCircle
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="mx-auto max-w-4xl px-4 py-14 md:py-20 scroll-mt-36">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center md:px-12 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Schedule a job or get a quote
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm opacity-90">
            Call, text or email us. We&apos;ll get back quickly with availability and
            a straightforward estimate.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-amber-300"
              href="tel:+15551234567"
            >
              (555) 123-4567
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold hover:bg-white/10"
              href="mailto:jobs@example.com"
            >
              jobs@example.com
            </a>
          </div>
          <p className="mt-6 text-xs opacity-70">
            Serving Asheville, Black Mountain, Hendersonville, and surrounding communities.
          </p>
        </div>
      </section>

      <footer
        className="border-t border-white/10 py-8 px-4 opacity-80"
        style={{ color: "var(--text)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div>© {new Date().getFullYear()} Your Company Plumbing. Licensed &amp; insured.</div>
          <div className="opacity-70">Asheville, NC · (555) 123-4567</div>
        </div>
      </footer>
    </main>
  );
}
