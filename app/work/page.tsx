import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import CtaBand from "../components/CtaBand";
import ProjectCard from "../components/ProjectCard";
import { PageHeader } from "../components/ui";
import { designArchive, projects } from "../lib/projects";

const description =
  "Brand identities, company profiles and design work delivered by Zaitech Innovation for businesses and organisations in Zambia.";

export const metadata: Metadata = {
  title: "Our Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Our Work | Zaitech Innovation", description },
};

const coreValues = [
  { word: "Solve.", line: "We start with the actual problem, not the tool." },
  { word: "Clarity.", line: "Plain language and straight answers on cost and time." },
  { word: "Care.", line: "Design that is easy to use and easy to recognise." },
  { word: "Built to last.", line: "Clean work your team can look after long after launch." },
];

const leadValue = { word: "Listen.", line: "Every project begins with your goals, not ours." };

function ValueWord({ word, line, className = "mb-16" }: { word: string; line: string; className?: string }) {
  return (
    <div data-reveal className={`${className} break-inside-avoid border-t-2 border-brand-strong pt-6`}>
      <p className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] font-semibold tracking-tight text-brand-strong">
        {word}
      </p>
      <p className="mt-4 max-w-[34ch] leading-relaxed text-grey-strong">{line}</p>
    </div>
  );
}

export default function WorkPage() {
  const [lead, ...rest] = projects;

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        image={{ src: "/brand/brand1.jpeg" }}
        title={
          <>
            Work we&apos;ve <span className="text-white/70">delivered.</span>
          </>
        }
        lead={
          <p>
            Each project below links to a short case study showing what we made and the decisions
            behind it. We only publish work our clients are comfortable sharing.
          </p>
        }
      />

      <section aria-label="Projects" className="bg-white">
        <div className="container-x py-20 md:py-28">
          <div data-reveal>
            <ProjectCard project={lead} layout="wide" aside={<ValueWord {...leadValue} className="" />} headingLevel="h2" aspect="aspect-square sm:aspect-[5/4]" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>

          {/* Two independently stacking columns, so cards of different heights
              leave no holes. Core values fill the space between projects. */}
          <div className="mt-20 gap-x-10 md:columns-2">
            {rest.map((p, i) => {
              const value = i % 2 === 1 ? coreValues[Math.floor(i / 2)] : undefined;
              return (
                <Fragment key={p.slug}>
                  <div data-reveal className="mb-16 break-inside-avoid">
                    <ProjectCard project={p} headingLevel="h2" aspect={i % 3 === 1 ? "aspect-[4/5]" : "aspect-[10/7]"} sizes="(min-width: 768px) 50vw, 100vw" />
                  </div>
                  {value && <ValueWord {...value} />}
                </Fragment>
              );
            })}
            {coreValues.slice(Math.floor(rest.length / 2)).map((v) => (
              <ValueWord key={v.word} {...v} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-heading">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-6 md:grid-cols-12" data-reveal>
            <h2 id="archive-heading" className="text-3xl font-semibold md:col-span-5 md:text-4xl">
              Campaign and social design
            </h2>
            <p className="max-w-md leading-relaxed text-grey-strong md:col-span-5 md:col-start-8">
              Smaller pieces — product posters, promotional posts and content for our own channels.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {designArchive.map((img) => (
              <li key={img.src} data-reveal>
                <figure>
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-line">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-sm text-grey-strong">{img.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
