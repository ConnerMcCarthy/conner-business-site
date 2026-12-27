"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { search, type SearchFields } from "./search";

export type SiteItem = SearchFields & { href: string; image: string };

const SAMPLES: SiteItem[] = [
  { name: "Professional", category: "Accounting", place: "", description: "Accounting and professional services firm", keywords: "accountant bookkeeping tax finance lawyer consultant office", href: "/?theme=theme7", image: "/screenshots/sample-professional.jpg" },
  { name: "Portfolio", category: "Photography", place: "", description: "Designer and photographer portfolio", keywords: "photographer art artist creative gallery", href: "/?theme=theme5", image: "/screenshots/sample-portfolio.jpg" },
  { name: "Contractor", category: "Plumbing", place: "", description: "Plumbing company with Smart FAQ and service area", keywords: "plumber repair home services hvac electrician", href: "/?theme=theme2", image: "/screenshots/sample-contractor.jpg" },
  { name: "Small Business", category: "Catering", place: "", description: "Catering business for weddings and events", keywords: "caterer food party chef", href: "/?theme=theme3", image: "/screenshots/sample-small-business.jpg" },
  { name: "Local Service", category: "Dog sitting", place: "", description: "Dog sitting with booking, rates and service area", keywords: "pet pets sitter boarding walking animals", href: "/?theme=theme4", image: "/screenshots/sample-local-service.jpg" },
  { name: "Restaurant", category: "Café", place: "", description: "Café with tabbed menu, live hours and reservations", keywords: "food coffee dining bakery", href: "/?theme=theme8", image: "/screenshots/sample-restaurant.jpg" },
];

// The sites on the Live Websites page, so the search finds them too
const LIVE: SiteItem[] = [
  { name: "Critter Sitter", category: "Dog sitting", place: "", description: "Overnight stays, day care and walks", keywords: "pet pets care sitter boarding animals", href: "https://crittersitter.net", image: "/screenshots/crittersitter.jpg" },
  { name: "Lady K Cosmic", category: "Live streamer", place: "", description: "Stream schedule for live drumming on TikTok", keywords: "music musician drummer entertainment creator", href: "https://ladykcosmic.com", image: "/screenshots/ladykcosmic.jpg" },
  { name: "MKP Hendo", category: "Support group", place: "Hendersonville, NC", description: "A weekly support group for men", keywords: "nonprofit community organization", href: "https://mkphendo.com", image: "/screenshots/mkphendo.jpg" },
  { name: "Pamela McCarthy", category: "Catering", place: "", description: "Catering for weddings, parties and events", keywords: "caterer food chef", href: "https://pamelamccarthy.com", image: "/screenshots/pamelamccarthy.jpg" },
  { name: "McCarthy Studies", category: "Artist portfolio", place: "", description: "Original paintings by Michael McCarthy", keywords: "art gallery painter painting shop", href: "https://mccarthystudies.com", image: "/screenshots/mccarthystudies.jpg" },
  { name: "Oort", category: "Science", place: "", description: "A 3D model of the comet cloud around the solar system", keywords: "space astronomy education interactive", href: "https://oort.connermccarthy.com", image: "/screenshots/oort.jpg" },
];

function Card({ item }: { item: SiteItem }) {
  const [imgError, setImgError] = useState(false);
  const main = item.href.startsWith("/?");
  const live = item.href.startsWith("http");
  const detail = main ? item.description : [item.category, item.place].filter(Boolean).join(" · ");
  const picture = "object-cover object-top transition-transform duration-300 group-hover:scale-105";
  const alt = `Screenshot of the ${item.name} ${live ? "website" : "sample"}`;

  return (
    <a
      href={item.href}
      {...(main ? {} : { target: "_blank", rel: "noopener" })}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:border-slate-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {imgError ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-3 text-center">
            <span className="text-sm text-slate-500">{item.name}</span>
          </div>
        ) : item.image.startsWith("/sites/") ? (
          // Already small, and served by nginx outside this app
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt={alt} width={800} height={500} loading="lazy" className={`h-full w-full ${picture}`} onError={() => setImgError(true)} />
        ) : (
          <Image src={item.image} alt={alt} fill sizes="(min-width: 901px) 340px, 100vw" className={picture} onError={() => setImgError(true)} />
        )}
      </div>
      <div className="flex flex-1 items-center justify-between px-4 py-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-800">{item.name}</div>
          <div className="text-xs text-slate-500">{detail}</div>
          {live && <div className="mt-0.5 text-xs font-medium text-blue-700">Live website</div>}
        </div>
        <span className="flex-shrink-0 whitespace-nowrap pl-3 text-xs font-medium text-slate-500 transition-colors duration-200 group-hover:text-slate-700">
          View {main ? "→" : "↗"}
        </span>
      </div>
    </a>
  );
}

function Grid({ items }: { items: SiteItem[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3.5 min-[640px]:grid-cols-2 min-[901px]:grid-cols-3">
      {items.map((item) => (
        <Card key={item.href} item={item} />
      ))}
    </div>
  );
}

export default function SamplesBrowser({ sites, initialQuery, initialAll }: { sites: SiteItem[]; initialQuery: string; initialAll: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const [showAll, setShowAll] = useState(initialAll);
  const searching = query.trim() !== "";
  const { results, exact } = search([...SAMPLES, ...sites, ...LIVE], query);

  // Keep the search in the address, so the Back button returns to the same results
  function update(nextQuery: string, nextAll: boolean) {
    setQuery(nextQuery);
    setShowAll(nextAll);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextAll) params.set("all", "1");
    window.history.replaceState(null, "", params.size ? `/samples?${params}` : "/samples");
  }

  const count = `${results.length} ${results.length === 1 ? "site" : "sites"}`;
  const status = !searching ? "" : !results.length ? `Nothing matches “${query.trim()}” yet.` : exact ? count : `No exact match. ${count} close to it:`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-50/95 to-blue-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 rounded-xl transition-opacity duration-200 hover:opacity-75">
            <Image
              src="/conner-headshot-v2.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="leading-tight">
              <div className="text-sm font-semibold">Conner McCarthy Websites</div>
              <div className="text-xs text-slate-500">Web design and Hosting</div>
            </div>
          </Link>
          <Link
            href="/"
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-400 hover:bg-slate-50"
          >
            ← Back
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 md:p-12">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Website Samples</h1>
          <p className="mt-2 text-sm text-slate-500">Example designs for different kinds of businesses. Click one to explore it.</p>

          <form role="search" className="mt-6" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="sample-search" className="sr-only">
              Search samples by type of business, service or town
            </label>
            <input
              id="sample-search"
              type="search"
              value={query}
              maxLength={80}
              autoComplete="off"
              placeholder="Try food truck or contractor"
              onChange={(e) => update(e.target.value, showAll)}
              className="w-full rounded-full border border-slate-400 bg-white px-5 py-3 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
            />
          </form>
          <p role="status" className={status ? "mt-5 text-sm text-slate-600" : "sr-only"}>
            {status}
          </p>

          {searching ? (
            <>
              {results.length > 0 && <Grid items={results} />}
              {results.length === 0 && (
                <button
                  type="button"
                  onClick={() => update("", true)}
                  className="mt-4 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
                >
                  View all
                </button>
              )}
            </>
          ) : (
            <>
              <Grid items={SAMPLES} />
              {showAll && sites.length > 0 && (
                <section id="all-samples" className="mt-12">
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">More samples</h2>
                  <p className="mt-2 text-sm text-slate-500">Design samples made with real local businesses in mind.</p>
                  <Grid items={sites} />
                </section>
              )}
              {sites.length > 0 && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => update("", !showAll)}
                    className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
                  >
                    {showAll ? "Show fewer" : "View all"}
                  </button>
                </div>
              )}
            </>
          )}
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
