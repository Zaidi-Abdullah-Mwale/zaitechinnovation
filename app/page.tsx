import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import ContactSection from "./components/ContactSection";
import HeroComposition from "./components/HeroComposition";
import ProcessSteps from "./components/ProcessSteps";
import ProjectCard from "./components/ProjectCard";
import ServicesOverview from "./components/ServicesOverview";
import Testimonials from "./components/Testimonials";
import { ArrowLink, ButtonLink, HeroBackdrop } from "./components/ui";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "./lib/projects";
import { getService, type ServiceSlug } from "./lib/services";

export const metadata: Metadata = {
  title: { absolute: "Zaitech Innovation | Digital Design & Technology Studio in Lusaka" },
  description:
    "Websites, custom software, mobile apps and brand identities for businesses in Zambia and beyond. Talk to Zaitech Innovation about your next project.",
  alternates: { canonical: "/" },
};

const disciplines = [
  "Websites",
  "Custom software",
  "Mobile apps",
  "Branding",
  "Digital marketing",
  "AI automation",
];

// Common starting points, each pointing at the service that answers it.
const starters: { question: string; slug: ServiceSlug }[] = [
  { question: "Need a website that brings in enquiries?", slug: "web-development" },
  { question: "Outgrown spreadsheets and paperwork?", slug: "custom-software" },
  { question: "Starting or refreshing a brand?", slug: "branding-design" },
];

const principles = [
  {
    title: "Solve the actual problem",
    body: "We ask what's slowing you down before suggesting what to build. Sometimes the answer is smaller than you expect.",
  },
  {
    title: "Communicate clearly",
    body: "Plain language, regular updates and straight answers about cost, time and trade-offs.",
  },
  {
    title: "Design with care",
    body: "Interfaces and brands that are easy to use and easy to recognise, on the devices your customers actually own.",
  },
  {
    title: "Build to be maintained",
    body: "Clean, documented work that your team, or another developer, can look after long after launch.",
  },
];

export default function Home() {
  const [lead, second, third, fourth] = featuredProjects;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section data-dark-hero="" className="on-dark relative isolate overflow-hidden bg-ink text-white">
        <HeroBackdrop image={{ src: "/brand/brand2.png" }} />
        <div className="container-x pt-36 pb-16 md:pt-44 md:pb-24">
          <p className="hero-rise eyebrow flex items-center gap-3 text-white/90">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            Digital design &amp; technology studio
          </p>
          <h1
            className="hero-rise isolate mt-7 max-w-[15ch] text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[0.96] font-semibold lg:max-w-none"
            style={{ "--rise-delay": "80ms" } as CSSProperties}
          >
            We build digital solutions <br className="hidden lg:block" />
            <span className="relative whitespace-nowrap">
              that move
              <span aria-hidden className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.28em] bg-brand" />
            </span>{" "}
            businesses forward.
          </h1>
        </div>
      </section>

      {/* ── Introduction and work collage ────────────────── */}
      <section>
        <div className="container-x py-14 md:py-20 lg:pb-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4 lg:pt-2">
              <p
                className="hero-rise max-w-[46ch] text-lg leading-relaxed text-grey-strong"
                style={{ "--rise-delay": "160ms" } as CSSProperties}
              >
                From professional websites and custom software to mobile applications and digital
                branding, we help businesses turn everyday challenges into better digital experiences.
              </p>
              <div
                className="hero-rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                style={{ "--rise-delay": "240ms" } as CSSProperties}
              >
                <ButtonLink href="/contact">Start a Project</ButtonLink>
                <ButtonLink href="/work" variant="outline">Explore Our Work</ButtonLink>
              </div>

              <nav
                aria-labelledby="starters-heading"
                className="hero-rise mt-14 border-t border-line pt-8"
                style={{ "--rise-delay": "320ms" } as CSSProperties}
              >
                <h2 id="starters-heading" className="eyebrow text-grey-strong">Not sure where to start?</h2>
                <ul className="mt-4 divide-y divide-line">
                  {starters.map(({ question, slug }) => (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className="group flex items-center justify-between gap-4 py-4">
                        <span>
                          <span className="block font-semibold text-ink">{question}</span>
                          <span className="mt-0.5 block text-sm text-grey-strong">{getService(slug)?.name}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 shrink-0 text-grey transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="lg:col-span-8">
              <HeroComposition />
            </div>
          </div>
        </div>

        <div className="border-y border-line">
          <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-2 py-5 text-sm text-grey-strong md:flex md:flex-wrap md:justify-between">
            {disciplines.map((d) => (
              <li key={d} className="flex items-center gap-3">
                <span aria-hidden className="size-1 rounded-full bg-ink/40" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Featured work ────────────────────────────────── */}
      <section aria-labelledby="work-heading" className="bg-white">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:items-end" data-reveal>
            <h2
              id="work-heading"
              className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold md:col-span-7"
            >
              Selected work.
              <br />
              <span className="text-grey">Built for real-world challenges.</span>
            </h2>
            <p className="max-w-sm text-lg leading-relaxed text-grey-strong md:col-span-4 md:col-start-9 md:pb-2">
              A closer look at the digital products, websites and brand experiences we&apos;ve
              worked on.
            </p>
          </div>

          <div className="mt-16 md:mt-24" data-reveal>
            <ProjectCard project={lead} layout="wide" aspect="aspect-square sm:aspect-[5/4]" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>

          <div className="mt-20 grid gap-20 md:mt-28 md:grid-cols-12 md:gap-x-10">
            <div className="md:col-span-7" data-reveal>
              <ProjectCard project={second} aspect="aspect-[10/7]" sizes="(min-width: 768px) 58vw, 100vw" />
            </div>
            <div className="md:col-span-5 md:mt-16" data-reveal>
              <ProjectCard project={third} aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <div className="md:col-span-5 md:col-start-2" data-reveal>
              <ProjectCard project={fourth} aspect="aspect-square" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <div className="flex flex-col md:col-span-5 md:col-start-8" data-reveal>
              <Link
                href="/work/zaitech-company-profile"
                aria-label="View the Zaitech company profile project"
                className="group relative block aspect-[5/4] overflow-hidden rounded-2xl bg-line"
              >
                <Image
                  src="/brand/brand2.png"
                  alt="Stack of Zaitech Innovation 2026 company profiles with the ZI mark in navy and orange"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </Link>
              <p className="mt-8 font-display text-2xl leading-snug font-medium">
                More identities, company profiles and campaign design in the full portfolio.
              </p>
              <ArrowLink href="/work" className="mt-6 self-start">See all work</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <ServicesOverview />

      {/* ── About ────────────────────────────────────────── */}
      <section aria-labelledby="about-heading">
        <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-grey-strong">About Zaitech</p>
              <h2 id="about-heading" className="mt-6 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold">
                Technology should make business easier.
              </h2>
              {/* TODO(content): swap for a genuine team or workspace photo when available. */}
              <figure className="mt-10">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-line">
                  <Image
                    src="/brand/business card.jpg.jpeg"
                    alt="Zaitech Innovation business cards in navy and orange with the ZI mark"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-grey-strong">Our own business cards, designed in-house.</figcaption>
              </figure>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <div className="space-y-6 text-lg leading-relaxed text-grey-strong">
              <p>
                <strong className="font-semibold text-ink">Zaitech Innovation</strong> is a design and
                technology studio based in Lusaka, Zambia. We work with businesses, organisations and
                founders who need practical digital tools: a website that brings in enquiries, a
                system that replaces a pile of spreadsheets, or a brand that looks as established as
                the business behind it.
              </p>
              <p>
                Working in Zambia shapes how we build. We design for mobile-first visitors, variable
                connections and customers who would rather send a WhatsApp message than fill in a
                long form. Those same habits make our work dependable wherever your customers are,
                and we work with clients outside Zambia remotely.
              </p>
            </div>

            <dl className="mt-14 grid gap-x-10 border-t border-ink sm:grid-cols-2">
              {principles.map((p) => (
                <div key={p.title} className="border-b border-line py-7">
                  <dt className="font-display text-xl font-semibold">{p.title}</dt>
                  <dd className="mt-2 leading-relaxed text-grey-strong">{p.body}</dd>
                </div>
              ))}
            </dl>

            <ArrowLink href="/about" className="mt-10">More about how we work</ArrowLink>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <Testimonials />
      <ContactSection />
    </>
  );
}
