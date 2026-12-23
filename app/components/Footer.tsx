import Link from "next/link";

type FooterProps = {
  id?: string;
  logo: string;
  links: { label: string; href: string }[];
  contact: {
    heading: string;
    phone: { label: string; href: string };
    email: { label: string; href: string };
    address: string[];
  };
};

export default function Footer({ id, logo, links, contact }: FooterProps) {
  return (
    <footer id={id} className="scroll-mt-28 bg-[#1f2933] py-12 text-slate-200">
      <div className="mx-auto w-full max-w-6xl px-4 text-sm md:px-6">
        <h2 className="font-serif text-3xl text-white">{contact.heading}</h2>
        <address className="mt-6 grid grid-cols-1 gap-6 not-italic sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Phone</p>
            <a href={contact.phone.href} className="mt-1 inline-block hover:text-white hover:underline">
              {contact.phone.label}
            </a>
          </div>
          <div>
            <p className="font-semibold text-white">Email</p>
            <a href={contact.email.href} className="mt-1 inline-block hover:text-white hover:underline">
              {contact.email.label}
            </a>
          </div>
          <div>
            <p className="font-semibold text-white">Office</p>
            <p className="mt-1">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </address>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-600/60 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold uppercase tracking-[0.08em]">{logo}</p>
          <nav className="flex flex-wrap items-center gap-4" aria-label="Footer links">
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
