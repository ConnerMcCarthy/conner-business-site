import type { ReactNode } from "react";
import Link from "next/link";

type BenefitIconName = "receipt" | "shield" | "compass";

type Benefit = {
  title: string;
  subtitle: string;
  icon: BenefitIconName;
};

type DarkBenefitsBandProps = {
  id?: string;
  heading: string;
  benefits: Benefit[];
  cta: {
    label: string;
    href: string;
  };
};

const iconPaths: Record<BenefitIconName, ReactNode> = {
  receipt: (
    <>
      <path d="M5 3v18l2.33-1.5L9.67 21 12 19.5l2.33 1.5 2.34-1.5L19 21V3l-2.33 1.5L14.33 3 12 4.5 9.67 3 7.33 4.5z" />
      <path d="M9 9.5h6M9 14h6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 5.5V11c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V5.5z" />
      <path d="m9 11.8 2.2 2.2 3.8-4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4z" />
    </>
  ),
};

function BenefitIcon({ name }: { name: BenefitIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-8 w-8 text-[#e56a2e]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function DarkBenefitsBand({ id, heading, benefits, cta }: DarkBenefitsBandProps) {
  return (
    <section id={id} className="scroll-mt-28 bg-[#2f3a46] py-14 md:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 text-center md:px-6">
        <h2 className="mx-auto max-w-4xl font-serif text-4xl leading-tight text-white md:text-5xl">{heading}</h2>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="px-3">
              <div className="mx-auto mb-4 w-fit">
                <BenefitIcon name={benefit.icon} />
              </div>
              <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
              <p className="mt-2 text-sm text-slate-200">{benefit.subtitle}</p>
            </article>
          ))}
        </div>

        <Link
          href={cta.href}
          className="mt-10 inline-flex rounded-full bg-[#c2501a] px-8 py-3 text-sm font-bold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#a84314]"
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
