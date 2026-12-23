export const siteContent = {
  brand: {
    logo: "Dukes & Company",
  },
  navbar: {
    links: [
      { label: "About Us", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Benefits", href: "#benefits" },
    ],
    cta: {
      label: "START THE CONVERSATION",
      href: "#contact",
    },
  },
  hero: {
    headlineTop: "Do what you love.",
    headlineAccent: "We'll crunch the numbers.",
    subtext:
      "Award-winning small business accountants serving Upstate South Carolina and Western North Carolina.",
    cta: {
      label: "START THE CONVERSATION",
      href: "#contact",
    },
    image: {
      src: "/theme7-hero.png",
      alt: "Smiling accountant at a desk",
    },
  },
  features: [
    {
      title: "Real People",
      text: "A dedicated accountant who knows your business.",
      icon: "people" as const,
    },
    {
      title: "Real Connections",
      text: "Check-ins all year, not just at tax time.",
      icon: "handshake" as const,
    },
    {
      title: "Real Results",
      text: "Clear numbers and a plan to keep more of what you earn.",
      icon: "chart" as const,
    },
  ],
  splitSection: {
    heading: "Break Free from Financial Blind Spots",
    paragraphs: [
      "All business owners want to save on taxes, but without proactive planning, key opportunities often slip by unnoticed.",
      "These missed chances hurt your bottom line and can lead to stressful surprises at tax time.",
      "If your accountant only checks in once a year, you're likely missing out on optimizing deductions, timing major expenses, and planning for growth.",
    ],
    image: {
      src: "/theme7-split.png",
      alt: "Business professional standing in office",
    },
    overlay: {
      text: "It's time to make your finances work smarter year-round.",
      ctaLabel: "See how we help",
      ctaHref: "#services",
    },
  },
  benefitsBand: {
    heading: "Elevate Your Business With Proactive Financial Management",
    benefits: [
      {
        title: "Reduced Tax Burden",
        subtitle: "Through year-round planning",
        icon: "receipt" as const,
      },
      {
        title: "Peace of Mind",
        subtitle: "That your accounting is accurate",
        icon: "shield" as const,
      },
      {
        title: "Strategic Guidance",
        subtitle: "For business growth",
        icon: "compass" as const,
      },
    ],
    cta: {
      label: "START THE CONVERSATION",
      href: "#contact",
    },
  },
  footer: {
    links: [
      { label: "About Us", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Benefits", href: "#benefits" },
    ],
    contact: {
      heading: "Start the conversation",
      phone: { label: "(555) 555-0142", href: "tel:+15555550142" },
      email: { label: "hello@example.com", href: "mailto:hello@example.com" },
      address: ["123 Sample Street, Suite 100", "Anytown, SC 00000"],
    },
  },
};
