import Image from "next/image";
import Link from "next/link";
import { services } from "../lib/services";
import { contact, socials } from "../lib/site";
import { SocialIcon } from "./SocialIcon";

const company = [
  { name: "About", href: "/about" },
  { name: "Our Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark border-t border-line-dark bg-ink text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Link href="/" aria-label="Zaitech Innovation, home" className="inline-block">
            <Image src="/logo/zaitech-light.png" alt="" width={879} height={331} className="h-9 w-auto" />
          </Link>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/65">
            A design and technology studio in Lusaka, building websites, software, apps and
            brands for businesses in Zambia and beyond.
          </p>
          <ul className="mt-8 flex gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Zaitech Innovation on ${s.name}`}
                  className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand hover:text-brand"
                >
                  <SocialIcon name={s.name} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="eyebrow text-white/50">Services</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-white/80 transition-colors hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="eyebrow text-white/50">Company</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 transition-colors hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-white/50">Contact</h2>
          <address className="mt-5 space-y-3 text-[15px] not-italic">
            <a href={`mailto:${contact.email}`} className="block break-all text-white/80 hover:text-white">
              {contact.email}
            </a>
            {contact.phones.map((p) => (
              <a key={p.e164} href={`tel:${p.e164}`} className="block text-white/80 hover:text-white">
                {p.display}
              </a>
            ))}
            <p className="text-white/60">{contact.location}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Zaitech Innovation. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
