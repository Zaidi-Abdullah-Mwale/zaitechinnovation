import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import CtaBand from "../../components/CtaBand";
import { getProject, projects } from "../../lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      url: `/work/${project.slug}`,
      title: `${project.name} | Zaitech Innovation`,
      description: project.summary,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

const showMissing = process.env.NODE_ENV !== "production";

/** A labelled row of the case study. Empty rows are hidden in production. */
function Row({ label, missing, children }: { label: string; missing?: string; children?: ReactNode }) {
  if (!children) {
    if (!showMissing) return null;
    return (
      <div className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
        <h2 className="eyebrow text-grey-strong md:col-span-3">{label}</h2>
        <p className="rounded-xl border border-dashed border-ink/30 p-4 text-sm text-grey-strong md:col-span-8 md:col-start-5">
          <strong className="text-ink">Content needed (only visible in development):</strong> {missing}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:py-14" data-reveal>
      <h2 className="eyebrow text-grey-strong md:col-span-3 md:pt-1.5">{label}</h2>
      <div className="text-lg leading-relaxed text-grey-strong md:col-span-8 md:col-start-5">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-ink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Client", value: project.client },
    { label: "Sector", value: project.sector },
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
    { label: "Services", value: project.services.join(", ") },
  ];

  return (
    <article>
      <header data-dark-hero="" className="on-dark bg-ink text-white">
        <div className="container-x pt-32 pb-14 md:pt-40 md:pb-16">
          <Link href="/work" className="hero-rise inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft aria-hidden className="size-4" />
            All work
          </Link>
          <h1 className="hero-rise mt-8 max-w-[18ch] text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] font-semibold">
            {project.name}
          </h1>
          <p className="hero-rise mt-6 max-w-[52ch] text-xl leading-relaxed text-white/85">{project.summary}</p>

          <dl className="hero-rise mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/25 pt-6 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow text-white/70">{f.label}</dt>
                <dd className="mt-2 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-x mt-14 md:mt-20">
        <div
          className="hero-rise relative mx-auto overflow-hidden rounded-2xl bg-line"
          style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}`, maxHeight: "85vh" }}
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            preload
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="container-x py-16 md:py-24">
        <Row label="The challenge" missing="What problem did the client come to us with?">
          {project.challenge && <p>{project.challenge}</p>}
        </Row>
        <Row label="Objectives" missing="What did the project need to achieve?">
          {project.objectives?.length ? <List items={project.objectives} /> : null}
        </Row>
        <Row label="What we delivered">
          <p>{project.solution}</p>
          <div className="mt-8">
            <List items={project.deliverables} />
          </div>
        </Row>
        <Row label="Design decisions">
          <List items={project.decisions} />
        </Row>
        <Row label="Tools" missing="Which tools or technologies were used?">
          {project.tools?.length ? <p>{project.tools.join(", ")}</p> : null}
        </Row>
        <Row label="Outcomes" missing="Verified results only — feedback, launch details or measurable changes the client has confirmed.">
          {project.outcomes?.length ? <List items={project.outcomes} /> : null}
        </Row>
      </div>

      {project.gallery.length > 0 && (
        <div className="container-x space-y-6 pb-20 md:pb-28">
          {project.gallery.map((img) => (
            <div
              key={img.src}
              data-reveal
              className="relative overflow-hidden rounded-2xl bg-line"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 1184px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="border-t border-line">
          <Link href={`/work/${next.slug}`} className="group container-x flex items-center justify-between gap-6 py-12 md:py-16">
            <span>
              <span className="eyebrow text-grey-strong">Next project</span>
              <span className="mt-3 block font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold">
                {next.name}
              </span>
            </span>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-brand group-hover:bg-brand">
              <ArrowRight aria-hidden className="size-5" />
            </span>
          </Link>
        </nav>
      )}

      <CtaBand title="Need something similar?" body="Tell us about your business and what you'd like your brand or product to do." />
    </article>
  );
}
