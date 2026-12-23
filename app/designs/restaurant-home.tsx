"use client";

import Image from "next/image";
import { useState, useEffect, useRef, type FormEvent, type ReactNode } from "react";

function FadeInSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [isVisible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#specials", label: "Specials" },
  { href: "#hours", label: "Hours" },
];

type Tag = "V" | "GF" | "Spicy";
type MenuItem = { name: string; description: string; price: string; tags?: Tag[] };

const MENU: Record<string, MenuItem[]> = {
  Brunch: [
    { name: "Skillet Biscuits", description: "Buttermilk biscuits, sausage gravy, soft scrambled eggs", price: "14" },
    { name: "Sweet Potato Hash", description: "Crispy sweet potato, peppers, onions, two eggs any style", price: "13", tags: ["V", "GF"] },
    { name: "Lemon Ricotta Pancakes", description: "Blueberry compote, whipped butter, maple syrup", price: "12", tags: ["V"] },
    { name: "Shrimp & Grits", description: "Stone-ground grits, andouille, tomato pan sauce", price: "18", tags: ["GF", "Spicy"] },
  ],
  Lunch: [
    { name: "Juniper Burger", description: "Local beef, white cheddar, onion jam, brioche bun, fries", price: "16" },
    { name: "Roasted Beet Salad", description: "Mixed greens, goat cheese, candied pecans, cider vinaigrette", price: "13", tags: ["V", "GF"] },
    { name: "Hot Chicken Sandwich", description: "Crispy thigh, pickles, slaw, comeback sauce", price: "15", tags: ["Spicy"] },
    { name: "Tomato Soup & Grilled Cheese", description: "Sourdough, three cheeses, basil tomato soup", price: "12", tags: ["V"] },
  ],
  Dinner: [
    { name: "Trout Almondine", description: "Pan-seared mountain trout, brown butter, green beans", price: "26", tags: ["GF"] },
    { name: "Braised Short Rib", description: "Red wine braise, garlic mashed potatoes, glazed carrots", price: "29", tags: ["GF"] },
    { name: "Mushroom Risotto", description: "Wild mushrooms, parmesan, thyme, truffle oil", price: "21", tags: ["V", "GF"] },
    { name: "Half Roast Chicken", description: "Herb jus, roasted root vegetables, cornbread", price: "24" },
  ],
  Drinks: [
    { name: "House Lemonade", description: "Fresh-squeezed, with seasonal fruit", price: "5", tags: ["V", "GF"] },
    { name: "Cold Brew", description: "Locally roasted, served over ice", price: "5", tags: ["V", "GF"] },
    { name: "Local Draft Beer", description: "Rotating taps from nearby breweries", price: "7" },
    { name: "Seasonal Cocktail", description: "Ask your server about this month's pour", price: "12" },
  ],
};

const TAG_STYLES: Record<Tag, string> = {
  V: "bg-emerald-100 text-emerald-800",
  GF: "bg-amber-100 text-amber-800",
  Spicy: "bg-red-100 text-red-800",
};

const SPECIALS = [
  { day: "Tuesday", title: "Taco Tuesday", detail: "Three tacos and a drink, all night" },
  { day: "Thursday", title: "Live Music", detail: "Local acoustic sets, 6:30 PM to 8:30 PM" },
  { day: "Sunday", title: "Family Brunch", detail: "Kids eat free with any adult entrée" },
];

// Hours in 24h for logic, displayed in 12-hour format. open === close means closed.
type DayHours = { day: string; open: number; close: number };
const HOURS: DayHours[] = [
  { day: "Sunday", open: 10, close: 15 },
  { day: "Monday", open: 0, close: 0 },
  { day: "Tuesday", open: 11, close: 21 },
  { day: "Wednesday", open: 11, close: 21 },
  { day: "Thursday", open: 11, close: 21 },
  { day: "Friday", open: 11, close: 22 },
  { day: "Saturday", open: 10, close: 22 },
];

function formatHour(h: number) {
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour} ${suffix}`;
}

function hoursLabel(open: number, close: number) {
  return open === close ? "Closed" : `${formatHour(open)} – ${formatHour(close)}`;
}

const PHONE = "(555) 555-0123";
const PHONE_HREF = "tel:5555550123";
const STREET = "123 Main Street";
const CITY = "Downtown Asheville, NC";

// Day and hour at the café, whatever timezone the visitor is in.
function cafeTime(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: get("weekday"), hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

export default function Theme8Home() {
  const categories = Object.keys(MENU);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [reserved, setReserved] = useState(false);
  // This sample only renders in the browser (see ClientThemeShell), so reading the clock here is safe.
  const [now] = useState(() => new Date());

  const { day: dayNow, hour: hourNow } = cafeTime(now);
  const today = HOURS.find((h) => h.day === dayNow) ?? HOURS[0];
  const isOpen = today.open !== today.close && hourNow >= today.open && hourNow < today.close;

  function handleReserve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo only: nothing is sent anywhere.
    setReserved(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f1e3] text-[#1c2a22]">
      {/* Header */}
      <header
        className="sticky z-30 border-b border-[#1f3d2b]/15 bg-[#f7f1e3]/95 backdrop-blur"
        style={{ top: "var(--topbar-height)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#top" className="font-serif text-2xl font-bold tracking-tight text-[#1f3d2b]">
            Juniper Table
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-[#c2552d]">
                {n.label}
              </a>
            ))}
            <a
              href="#reserve"
              className="rounded-full bg-[#c2552d] px-5 py-2.5 font-semibold text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#a8461f]"
            >
              Reserve a table
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1f3d2b] hover:bg-[#1f3d2b]/10 md:hidden"
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
          >
            <span className="text-xl">{mobileNavOpen ? "✕" : "☰"}</span>
          </button>
        </div>
        {mobileNavOpen && (
          <nav className="flex flex-col border-t border-[#1f3d2b]/15 px-4 py-3 md:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMobileNavOpen(false)} className="py-2.5 text-sm font-medium">
                {n.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMobileNavOpen(false)}
              className="mt-2 rounded-full bg-[#c2552d] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Reserve a table
            </a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="scroll-mt-32 bg-[#1f3d2b] text-[#f7f1e3]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr] md:py-16">
          <div>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                isOpen ? "bg-emerald-400/20 text-emerald-200" : "bg-white/10 text-[#f7f1e3]/80"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isOpen ? "bg-emerald-400" : "bg-[#f7f1e3]/50"}`} />
              {isOpen ? `Open now · until ${formatHour(today.close)}` : "Closed right now"}
            </div>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight md:text-6xl">
              Neighborhood kitchen,
              <span className="block text-[#e8a35c]">mountain ingredients.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#f7f1e3]/80 md:text-lg">
              Seasonal Southern cooking made from scratch, with produce from farms just down the road. Brunch, lunch and
              dinner in downtown Asheville.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#reserve"
                className="rounded-full bg-[#c2552d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#a8461f]"
              >
                Reserve a table
              </a>
              <a
                href="#menu"
                className="rounded-full border border-[#f7f1e3]/40 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:scale-105 hover:bg-[#f7f1e3]/10"
              >
                See the menu
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src="/restaurant-hero.jpg"
              alt="Plate of eggs Benedict with asparagus and grapes"
              fill
              preload
              sizes="(max-width: 767px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-32 mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c2552d]">Our menu</p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">Made from scratch, every day</h2>
        </div>

        <div role="tablist" aria-label="Menu categories" className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={activeCategory === c}
              onClick={() => setActiveCategory(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                activeCategory === c
                  ? "bg-[#1f3d2b] text-[#f7f1e3] shadow-sm"
                  : "border border-[#1f3d2b]/20 bg-white text-[#1f3d2b] hover:border-[#1f3d2b]/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-10 grid gap-4 md:grid-cols-2">
          {MENU[activeCategory].map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-[#1f3d2b]/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-lg font-bold">{item.name}</h3>
                <span className="flex-1 border-b border-dotted border-[#1f3d2b]/25" />
                <span className="font-semibold text-[#c2552d]">${item.price}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1c2a22]/70">{item.description}</p>
              {item.tags && (
                <div className="mt-3 flex gap-1.5">
                  {item.tags.map((t) => (
                    <span key={t} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${TAG_STYLES[t]}`}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#1c2a22]/60">
          V = vegetarian · GF = gluten-free · Please tell your server about any allergies.
        </p>
      </section>

      {/* Specials */}
      <section id="specials" className="scroll-mt-32 bg-[#e9dfc8]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <FadeInSection>
            <h2 className="text-center font-serif text-3xl font-bold md:text-4xl">This week at Juniper</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {SPECIALS.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl bg-[#1f3d2b] p-6 text-[#f7f1e3] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8a35c]">{s.day}</p>
                  <h3 className="mt-2 font-serif text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#f7f1e3]/75">{s.detail}</p>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Hours + Visit */}
      <section id="hours" className="scroll-mt-32 mx-auto max-w-6xl px-4 py-16 md:py-24">
        <FadeInSection>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#1f3d2b]/10 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-bold">Hours</h2>
              <ul className="mt-5 divide-y divide-[#1f3d2b]/10 text-sm">
                {HOURS.map((h) => {
                  const isToday = h.day === today.day;
                  return (
                    <li
                      key={h.day}
                      className={`flex justify-between gap-4 py-2.5 ${isToday ? "font-semibold text-[#c2552d]" : ""}`}
                    >
                      <span>
                        {h.day}
                        {isToday && " · Today"}
                      </span>
                      <span className="whitespace-nowrap">{hoursLabel(h.open, h.close)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col rounded-3xl bg-[#1f3d2b] p-7 text-[#f7f1e3] shadow-sm">
              <h2 className="font-serif text-2xl font-bold">Visit us</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#f7f1e3]/80">
                {STREET}
                <br />
                {CITY}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#f7f1e3]/80">
                Free parking in the deck behind the building. Patio seating and dogs welcome, weather permitting.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a
                  href={PHONE_HREF}
                  className="rounded-full bg-[#f7f1e3] px-5 py-2.5 text-sm font-semibold text-[#1f3d2b] transition-all duration-200 hover:scale-105"
                >
                  Call {PHONE}
                </a>
                <a
                  href="#reserve"
                  className="rounded-full border border-[#f7f1e3]/40 px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105 hover:bg-[#f7f1e3]/10"
                >
                  Book a table
                </a>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Reservation */}
      <section id="reserve" className="scroll-mt-32 bg-[#c2552d] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">Save your seat</h2>
            <p className="mt-4 max-w-md">
              Reservations recommended on weekends. Parties of 8 or more, give us a call and we&apos;ll set you up.
            </p>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd className="mt-0.5">
                  <a href={PHONE_HREF} className="underline underline-offset-4">
                    {PHONE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Address</dt>
                <dd className="mt-0.5">
                  {STREET}, {CITY}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Today&apos;s hours</dt>
                <dd className="mt-0.5">{hoursLabel(today.open, today.close)}</dd>
              </div>
            </dl>
          </div>

          {reserved ? (
            <div className="rounded-3xl bg-white/10 p-7" role="status">
              <p className="font-serif text-xl font-bold">Thanks! (Sample only)</p>
              <p className="mt-2 text-sm">
                This is a demo site, so no reservation was made. On a real site, this form would connect to your
                booking system or send the request straight to your inbox.
              </p>
              <button
                type="button"
                onClick={() => setReserved(false)}
                className="mt-5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#c2552d]"
              >
                Try again
              </button>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="grid gap-4 rounded-3xl bg-white p-7 text-[#1c2a22] shadow-lg sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">
                Name
                <input required name="name" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5" />
              </label>
              <label className="text-sm font-medium">
                Date
                <input required type="date" name="date" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5" />
              </label>
              <label className="text-sm font-medium">
                Time
                <select name="time" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5">
                  {["11 AM", "12 PM", "1 PM", "5 PM", "6 PM", "7 PM", "8 PM"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Party size
                <select name="party" defaultValue={2} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5">
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="rounded-full bg-[#1f3d2b] px-6 py-3 text-sm font-semibold text-[#f7f1e3] transition-all duration-200 hover:scale-[1.02] hover:bg-[#16301f] sm:col-span-2"
              >
                Request reservation
              </button>
              <p className="text-center text-xs text-stone-500 sm:col-span-2">Sample site: this form doesn&apos;t send anything.</p>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-[#1f3d2b] text-[#f7f1e3]/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm md:flex-row md:justify-between">
          <span className="font-serif font-bold text-[#f7f1e3]">Juniper Table</span>
          <span>© {now.getFullYear()} Juniper Table · A sample site by Conner McCarthy Websites</span>
        </div>
      </footer>
    </main>
  );
}
