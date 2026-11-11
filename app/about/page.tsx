import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "../components/CtaBand";
import ProcessSteps from "../components/ProcessSteps";
import { ArrowLink, PageHeader } from "../components/ui";

const description =
  "Zaitech Innovation is a design and technology studio in Lusaka, Zambia, building websites, software, apps and brands that make business easier.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | Zaitech Innovation", description },
};

const beliefs = [
  {
    title: "Start with the problem",
    body: "Before we propose a website, an app or a new logo, we want to understand what's actually slowing the business down. The right answer is sometimes smaller and cheaper than the one you came in with.",
  },
  {
    title: "Say things plainly",
    body: "You should always know what we're doing, what it costs, and what happens next. We explain technical choices in everyday language and flag problems as soon as we see them.",
  },
  {
    title: "Design is how it works",
    body: "Good design isn't decoration. It's a customer finding your phone number in two seconds, or a staff member finishing a task without calling for help.",
  },
  {
    title: "Leave it maintainable",
    body: "We hand over access, documentation and files you own, and we build with mainstream tools so you're never locked in to us.",
  },
];

const clientTypes = [
  { title: "Retail and trading businesses", body: "Identity, print and online presence for companies selling to the public and to other businesses." },
  { title: "Foundations and non-profits", body: "Clear, trustworthy materials that help organisations explain their work and reach supporters." },
  { title: "Community initiatives", body: "Recognisable branding that works across posters, apparel and digital channels." },
  { title: "Service companies", body: "Company profiles and websites that help firms present their capabilities when bidding for work." },
  { title: "Growing businesses and founders", body: "Practical systems and digital tools for teams that have outgrown spreadsheets and paper." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Zaitech"
        image={{ src: "/brand/business card.jpg.jpeg" }}
        title={
          <>
            Technology should make business <span className="text-white/70">easier.</span>
          </>
        }
        lead={
          <p>
            Zaitech Innovation is a digital design and technology studio in Lusaka, Zambia. We build
            websites, custom software, mobile apps and brand identities for businesses that want
            their tools to work as hard as they do.
          </p>
        }
      />

      <section className="bg-white">
        <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="flex flex-col md:col-span-4 md:pt-3">
            <p className="eyebrow text-grey-strong">Who we are</p>
            {/* Grows to match the height of the text column beside it. */}
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl bg-line md:aspect-auto md:min-h-64 md:flex-1" data-reveal>
              <Image
                src="/brand/brand2.png"
                alt="Zaitech Innovation 2026 company profiles with the ZI mark in navy and orange"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8 md:col-start-5" data-reveal>
            <p className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.2] font-medium">
              We bring design and development under one roof, so the people shaping how something
              looks work alongside the people making it work.
            </p>
            <div className="mt-10 grid gap-8 text-lg leading-relaxed text-grey-strong md:grid-cols-2">
              <p>
                That matters because most digital projects fail in the gaps between the brand and
                the website, or between what a system was designed to do and what the team actually
                needs. Keeping both in one place means fewer hand-offs and fewer surprises.
              </p>
              <p>
                It also means we can help with whatever comes next. A business that starts with a
                logo will usually need a company profile, then a website, then perhaps a system to
                manage orders. We can grow with it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="beliefs-heading">
        <div className="container-x py-20 md:py-28">
          <h2 id="beliefs-heading" className="max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold" data-reveal>
            What we believe about good work.
          </h2>
          <ol className="mt-16 grid gap-x-12 md:grid-cols-2">
            {beliefs.map((b, i) => (
              <li key={b.title} className="border-t border-ink py-8 md:py-10" data-reveal>
                <span className="font-display text-sm font-medium text-grey">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-2xl font-semibold">{b.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-grey-strong">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="clients-heading" className="on-dark bg-ink text-white">
        <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4" data-reveal>
            <h2 id="clients-heading" className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold">
              Who we work with
            </h2>
            <p className="mt-5 leading-relaxed text-white/65">
              Our clients range from general dealers to foundations and community initiatives.
              What they share is a need for work that is clear, dependable and easy to live with.
            </p>
            <ArrowLink href="/work" className="mt-8 text-white">See their projects</ArrowLink>
          </div>
          <ul className="md:col-span-7 md:col-start-6">
            {clientTypes.map((c) => (
              <li key={c.title} className="grid gap-2 border-b border-line-dark py-6 first:border-t sm:grid-cols-[1fr_1.4fr] sm:gap-8" data-reveal>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-white/60">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TODO(content): add genuine team or workspace photography here when available. */}
      <section aria-labelledby="location-heading" className="bg-white">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-28">
          <div className="md:col-span-7" data-reveal>
            <p className="eyebrow text-grey-strong">Where we are</p>
            <h2 id="location-heading" className="mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.9] font-semibold">
              Lusaka,
              <br />
              Zambia.
            </h2>
            <p className="mt-6 font-display text-sm tracking-wide text-grey">15.3875° S, 28.3228° E</p>
          </div>
          <div className="md:col-span-4 md:col-start-9" data-reveal>
            <p className="text-lg leading-relaxed text-grey-strong">
              We&apos;re based in Lusaka and can work with clients anywhere — by video
              call, email and WhatsApp. Good communication matters more than time zones.
            </p>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand />
    </>
  );
}
