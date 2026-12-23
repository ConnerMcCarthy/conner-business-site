"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SAMPLES: { name: string; description: string; href: string; image: string }[] = [
  { name: "Professional", description: "Accounting and professional services firm", href: "/?theme=theme7", image: "/screenshots/sample-professional.jpg" },
  { name: "Portfolio", description: "Designer and photographer portfolio", href: "/?theme=theme5", image: "/screenshots/sample-portfolio.jpg" },
  { name: "Contractor", description: "Plumbing company with Smart FAQ and service area", href: "/?theme=theme2", image: "/screenshots/sample-contractor.jpg" },
  { name: "Small Business", description: "Catering business for weddings and events", href: "/?theme=theme3", image: "/screenshots/sample-small-business.jpg" },
  { name: "Local Service", description: "Dog sitting with booking, rates and service area", href: "/?theme=theme4", image: "/screenshots/sample-local-service.jpg" },
  { name: "Restaurant", description: "Café with tabbed menu, live hours and reservations", href: "/?theme=theme8", image: "/screenshots/sample-restaurant.jpg" },
];

function SampleCard({ name, description, href, image }: { name: string; description: string; href: string; image: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:border-slate-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <Image
            src={image}
            alt={`Screenshot of the ${name} sample`}
            fill
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <span className="text-sm text-slate-400">{name}</span>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <div className="text-sm font-semibold text-slate-800">{name}</div>
          <div className="text-xs text-slate-500">{description}</div>
        </div>
        <span className="flex-shrink-0 whitespace-nowrap pl-3 text-xs font-medium text-slate-400 transition-colors duration-200 group-hover:text-slate-700">
          View →
        </span>
      </div>
    </Link>
  );
}

export default function SamplesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-50/95 to-blue-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              src="/conner-headshot-v2.png"
              alt="Conner McCarthy"
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="leading-tight">
              <div className="text-sm font-semibold">Conner McCarthy Websites</div>
              <div className="text-xs text-slate-500">Web design and Hosting</div>
            </div>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-400 hover:bg-slate-50"
          >
            ← Back
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Website Samples
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Example designs for different kinds of businesses. Click one to explore it.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3.5 min-[901px]:grid-cols-3">
            {SAMPLES.map((sample) => (
              <SampleCard key={sample.href} {...sample} />
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Conner McCarthy Websites</div>
          <div className="text-slate-500">Built with Next.js</div>
        </div>
      </footer>
    </main>
  );
}
