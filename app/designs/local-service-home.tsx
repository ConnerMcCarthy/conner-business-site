"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ServiceAreaMap = dynamic(() => import("../components/ServiceAreaMap"), { ssr: false });

type Section = "home" | "services" | "servicearea" | "reviews" | "faq" | "rates" | "contact";

const SCROLL_OFFSET = 0; // adjust if needed for header overlap

const NAV_ITEMS: { id: Section; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "servicearea", label: "Service Area" },
  { id: "rates", label: "Rates" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

function getNextSection(current: Section) {
  const idx = NAV_ITEMS.findIndex((n) => n.id === current);
  if (idx < 0 || idx >= NAV_ITEMS.length - 1) return null;
  return NAV_ITEMS[idx + 1];
}

function NextSectionButton({
  current,
  onNext,
}: {
  current: Section;
  onNext: (s: Section) => void;
}) {
  const next = getNextSection(current);
  if (!next) return null;
  return (
    <div className="mt-auto flex flex-shrink-0 justify-center pb-8 pt-8">
      <button
        type="button"
        onClick={() => onNext(next.id)}
        className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 shadow-sm transition-all hover:border-fuchsia-300 hover:bg-fuchsia-50 hover:text-fuchsia-700"
      >
        Next: {next.label} →
      </button>
    </div>
  );
}

export default function CritterSitter() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [contactSent, setContactSent] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  function goToSection(id: Section) {
    setActiveSection(id);
    setMobileNavOpen(false);
  }

  function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo only: nothing is sent anywhere.
    setContactSent(true);
  }

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const scroll = () => {
      el.scrollTop = SCROLL_OFFSET;
      window.scrollTo(0, SCROLL_OFFSET);
    };
    requestAnimationFrame(scroll);
  }, [activeSection]);

  const testimonials = [
    {
      name: "Pam M.",
      dog: "Golden Retriever, Max",
      text: "Rick watched Max for a week while we were on vacation. He sent daily photos and updates. Max was so happy when we picked him up!",
      rating: 5,
    },
    {
      name: "Elaine J.",
      dog: "French Bulldog, Luna",
      text: "Luna has separation anxiety, but Rick knew exactly how to help her feel comfortable. We couldn't have asked for better care.",
      rating: 5,
    },
    {
      name: "Mel",
      dog: "Border Collie, Charlie",
      text: "Charlie needs lots of exercise, and Rick made sure he got plenty of walks and playtime. Highly recommend!",
      rating: 5,
    },
  ];

  const services = [
    {
      icon: "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6",
      title: "Overnight Stays",
      desc: "Your dog stays with me or I stay at your place. Same routine, less stress.",
    },
    {
      icon: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
      title: "Day Care",
      desc: "Drop off for the day. Play, rest, and company while you're at work or out.",
    },
    {
      icon: "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",
      title: "Walks",
      desc: "Regular walks every 2 hrs so your dog gets exercise and bathroom breaks on schedule.",
    },
  ];

  const rates = [
    { service: "Overnight stays", price: "$50–80/night" },
    { service: "Day care", price: "$35–50/day" },
    { service: "Dog taxi / transport", price: "$25–40/trip" },
    { service: "House and Dog sitting", price: "$100/night" },
  ];

  const faqs = [
    {
      q: "How far in advance should I book?",
      a: "I recommend booking at least 2-3 weeks in advance, especially for holidays. However, I often have availability for last-minute requests. Just reach out!",
    },
    {
      q: "Do you take multiple dogs at once?",
      a: "Yes, I can watch multiple dogs from the same family. I always do a meet-and-greet first.",
    },
    {
      q: "What if my dog has special needs?",
      a: "I'm experienced with medications, special diets, mobility issues, and senior care. Just let me know your dog's specific needs during booking.",
    },
    {
      q: "Will I get updates while I'm away?",
      a: "Absolutely! I send daily photos and updates via text or email so you can see how your pup is doing and have peace of mind.",
    },
    {
      q: "What is dog taxi/transport?",
      a: "Pick-up and drop-off for vet, groomer, daycare, etc.",
    },
  ];

  const featured = testimonials[0];

  const serviceCards = (
    <div className="grid gap-6 md:grid-cols-3">
      {services.map((service) => (
        <div
          key={service.title}
          className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:border-fuchsia-200 hover:shadow-md"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-4 h-8 w-8 text-fuchsia-700"
            aria-hidden="true"
          >
            <path d={service.icon} />
          </svg>
          <h3 className="text-lg font-bold text-stone-900">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{service.desc}</p>
        </div>
      ))}
    </div>
  );

  return (
    <main className="flex min-h-screen flex-col bg-white text-stone-900">
      {/* Header - switches sections */}
      <header
        className="sticky z-30 flex-shrink-0 border-b border-stone-200 bg-white"
        style={{ top: "var(--topbar-height)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4 md:px-6">
          <div className="font-bold uppercase tracking-tight text-stone-900 text-lg md:text-base">
            Rick Johnson
          </div>
          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex md:gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`relative text-sm font-medium text-stone-700 transition-colors hover:text-stone-900 ${
                  activeSection === item.id ? "text-stone-900" : ""
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-fuchsia-500" />
                )}
              </button>
            ))}
          </nav>
          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 md:hidden"
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
          >
            {mobileNavOpen ? (
              <span className="text-xl">✕</span>
            ) : (
              <span className="text-xl">☰</span>
            )}
          </button>
        </div>
        {/* Mobile nav dropdown */}
        {mobileNavOpen && (
          <nav className="flex flex-col border-t border-stone-200 bg-white px-4 py-3 md:hidden">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => goToSection(item.id)}
                className={`py-2.5 text-left text-sm font-medium ${
                  activeSection === item.id ? "text-fuchsia-600" : "text-stone-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main content - one section at a time, no scroll */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Home */}
        {activeSection === "home" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:py-8 md:flex-row md:items-start md:gap-16 md:px-6 md:py-16">
              <div className="flex-1 min-w-0">
                <h1 className="text-3xl font-bold uppercase leading-tight tracking-tight text-stone-900 sm:text-4xl md:text-5xl lg:text-6xl">
                  <span className="block">Your Dog&apos;s</span>
                  <span className="block">Home Away</span>
                  <span className="block">From Home</span>
                </h1>
                <div className="mt-4 h-1 w-12 bg-fuchsia-500 sm:mt-6 sm:w-16" />
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-600 sm:mt-6 sm:text-base md:mt-8 md:text-lg">
                  Reliable, experienced dog sitting from Rick Johnson. Overnight stays and day care. Your pup gets personalized care in a safe, loving environment.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => goToSection("contact")}
                    className="inline-block rounded-lg border-2 border-fuchsia-700 bg-fuchsia-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-fuchsia-800 hover:bg-fuchsia-800"
                  >
                    Book a stay
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSection("rates")}
                    className="inline-block rounded-lg border-2 border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-fuchsia-300 hover:bg-fuchsia-50 hover:text-fuchsia-700"
                  >
                    See rates
                  </button>
                </div>
              </div>
              <div className="relative aspect-square w-full max-w-[280px] flex-shrink-0 self-center overflow-hidden rounded-xl sm:max-w-sm md:max-w-md md:mt-0 md:self-start">
                <Image
                  src="/theme4-dog-hero.png"
                  alt="Happy dog"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 384px, 448px"
                />
              </div>
            </div>
            <div className="grow border-t border-stone-200 bg-stone-50">
              <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
                <h2 className="mb-6 text-2xl font-bold uppercase tracking-tight text-stone-900">What I offer</h2>
                {serviceCards}
                <figure className="mx-auto mt-10 max-w-2xl text-center">
                  <div className="text-amber-400" role="img" aria-label={`${featured.rating} out of 5 stars`}>
                    {"★".repeat(featured.rating)}
                  </div>
                  <blockquote className="mt-3 text-base italic leading-relaxed text-stone-700">
                    &quot;{featured.text}&quot;
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-stone-600">
                    <span className="font-semibold text-stone-900">{featured.name}</span> · {featured.dog}
                  </figcaption>
                </figure>
              </div>
            </div>
            <NextSectionButton current="home" onNext={goToSection} />
          </section>
        )}

        {/* Services */}
        {activeSection === "services" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12 md:px-6 md:py-16">
              <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                What I offer
              </h2>
              <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
              <p className="mt-6 max-w-2xl text-base text-stone-600 md:text-lg">
                Flexible options so your dog gets the personalized care that fits their needs and your schedule.
              </p>
              <div className="mt-12">{serviceCards}</div>
            </div>
            <NextSectionButton current="services" onNext={goToSection} />
          </section>
        )}

        {/* Service Area */}
        {activeSection === "servicearea" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12 md:px-6 md:py-16">
              <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                Service area
              </h2>
              <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
              <p className="mt-6 max-w-2xl text-base text-stone-600 md:text-lg">
                I serve a 20-mile radius around Columbus, NC including Tryon, Landrum, Hendersonville, Spartanburg, and surrounding areas.
              </p>
              <div className="mt-8 overflow-hidden rounded-xl border border-stone-200 bg-stone-50/50">
                <ServiceAreaMap />
              </div>
              <p className="mt-4 text-center text-sm text-stone-500">
                © <a href="https://www.openstreetmap.org/copyright" className="text-stone-600 underline hover:text-fuchsia-600" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors
              </p>
            </div>
            <NextSectionButton current="servicearea" onNext={goToSection} />
          </section>
        )}

        {/* Rates */}
        {activeSection === "rates" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12 md:px-6 md:py-16">
              <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                Simple, clear rates
              </h2>
              <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
              <p className="mt-6 max-w-2xl text-base text-stone-600 md:text-lg">
                Pricing depends on your dog and length of stay. I&apos;ll give you a straightforward quote when you reach out. No hidden fees, no surprises.
              </p>
              <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
                <div className="space-y-4">
                  {rates.map((rate) => (
                    <div
                      key={rate.service}
                      className="flex items-center justify-between gap-4 rounded-lg border border-stone-200 bg-stone-50/50 p-4"
                    >
                      <span className="text-stone-700">{rate.service}</span>
                      <span className="whitespace-nowrap font-bold text-stone-900">{rate.price}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border-2 border-fuchsia-200 bg-fuchsia-50/50 p-8 text-center">
                  <div className="text-2xl font-bold text-stone-900">Starting at</div>
                  <div className="mt-2 text-5xl font-bold text-stone-900">$35</div>
                  <div className="mt-2 text-lg text-stone-600">per day</div>
                  <button
                    onClick={() => goToSection("contact")}
                    className="mt-6 inline-block rounded-lg bg-fuchsia-700 px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-fuchsia-800"
                  >
                    Get a personalized quote
                  </button>
                </div>
              </div>
            </div>
            <NextSectionButton current="rates" onNext={goToSection} />
          </section>
        )}

        {/* Reviews */}
        {activeSection === "reviews" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12 md:px-6 md:py-16">
              <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                What dog owners say
              </h2>
              <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
              <p className="mt-6 max-w-xl text-base text-stone-600 md:text-lg">
                Don&apos;t just take my word for it—hear from happy pet parents.
              </p>
              <div className="mt-12">
                <div className="rounded-xl border border-stone-200 bg-stone-50/30 p-8 md:p-12">
                  <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((t, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border-2 p-6 transition-all ${
                          idx === activeTestimonial
                            ? "border-fuchsia-400 bg-white shadow-lg"
                            : "border-stone-200 bg-white/80"
                        }`}
                        onMouseEnter={() => setActiveTestimonial(idx)}
                      >
                        <div className="mb-3 flex gap-0.5">
                          {[...Array(t.rating)].map((_, i) => (
                            <span key={i} className="text-amber-400">★</span>
                          ))}
                        </div>
                        <p className="mb-4 text-sm leading-relaxed text-stone-700 italic">
                          &quot;{t.text}&quot;
                        </p>
                        <div className="border-t border-stone-200 pt-4">
                          <div className="font-semibold text-stone-900">{t.name}</div>
                          <div className="text-xs text-stone-500">{t.dog}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-center gap-2">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeTestimonial ? "w-8 bg-fuchsia-500" : "w-2 bg-stone-300"
                        }`}
                        aria-label={`View testimonial ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <NextSectionButton current="reviews" onNext={goToSection} />
          </section>
        )}

        {/* FAQ */}
        {activeSection === "faq" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-12 md:px-6 md:py-16">
              <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                Frequently asked questions
              </h2>
              <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
              <div className="mt-12 space-y-4">
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all open:border-fuchsia-300 open:shadow-md"
                  >
                    <summary className="flex cursor-pointer items-center justify-between font-semibold text-stone-900">
                      <span>{faq.q}</span>
                      <span className="text-fuchsia-500 transition-transform group-open:rotate-180">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-4 text-stone-600 leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <NextSectionButton current="faq" onNext={goToSection} />
          </section>
        )}

        {/* Contact */}
        {activeSection === "contact" && (
          <section ref={sectionRef} className="flex flex-1 flex-col overflow-y-auto">
            <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[220px_1fr_1.2fr]">
                <div className="flex justify-center">
                  <img
                    src="/ric-contact.png"
                    alt="Rick Johnson with dog"
                    className="aspect-[3/4] w-60 rounded-xl object-cover lg:w-full"
                  />
                </div>
                <div>
                  <h2 className="text-3xl font-bold uppercase tracking-tight text-stone-900 md:text-4xl">
                    Book a stay or ask a question
                  </h2>
                  <div className="mt-4 h-1 w-16 bg-fuchsia-500" />
                  <p className="mt-6 text-base leading-relaxed text-stone-600 md:text-lg">
                    Tell me about your dog, dates, and what you need. I&apos;ll get back quickly to confirm availability and rates.
                  </p>
                  <div className="mt-8 space-y-4">
                    <a
                      href="mailto:ericj3742@gmail.com"
                      className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 transition-all hover:border-fuchsia-300 hover:shadow-md"
                    >
                      <div className="rounded-full bg-fuchsia-100 p-3">
                        <span className="text-xl">✉️</span>
                      </div>
                      <div>
                        <div className="font-semibold text-stone-900">Email</div>
                        <div className="text-sm text-stone-600">ericj3742@gmail.com</div>
                      </div>
                    </a>
                    <a
                      href="tel:+18643573991"
                      className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 transition-all hover:border-fuchsia-300 hover:shadow-md"
                    >
                      <div className="rounded-full bg-fuchsia-100 p-3">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" /></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-stone-900">Phone</div>
                        <div className="text-sm text-stone-600">(864) 357-3991</div>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 bg-stone-50/50 p-6">
                  {contactSent ? (
                    <div role="status">
                      <p className="text-lg font-bold text-stone-900">Thanks! (Sample only)</p>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        This is a sample site, so nothing was sent. On a real site, your message would go straight to
                        the owner&apos;s inbox.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactSent(false)}
                        className="mt-5 rounded-lg bg-fuchsia-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-fuchsia-800"
                      >
                        Try again
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="mb-4 font-semibold text-stone-900">Send a message</div>
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-stone-700">
                            Your name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-stone-700">
                            Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-dog" className="mb-1 block text-sm font-medium text-stone-700">
                            Dog&apos;s name & breed
                          </label>
                          <input
                            id="contact-dog"
                            name="dogInfo"
                            type="text"
                            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
                            placeholder="Max, Golden Retriever"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-stone-700">
                            Message
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={4}
                            required
                            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-fuchsia-500 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
                            placeholder="Tell me about your dog and what you need..."
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full rounded-lg bg-fuchsia-700 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fuchsia-800"
                        >
                          Send message
                        </button>
                        <p className="text-center text-xs text-stone-500">Sample site: this form doesn&apos;t send anything.</p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
