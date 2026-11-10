import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/projects";

/**
 * Editorial project card. `wide` puts image and text side by side for the
 * lead project; `stacked` is used in the asymmetric grid below it.
 */
export default function ProjectCard({
  project,
  layout = "stacked",
  aspect = "aspect-[4/3]",
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  aside,
}: {
  /** Wide layout only: shown at the top of the text column on large screens. */
  aside?: React.ReactNode;
  project: Project;
  layout?: "wide" | "stacked";
  aspect?: string;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  const href = `/work/${project.slug}`;

  const image = (
    <div className={`relative overflow-hidden rounded-2xl bg-line ${aspect}`}>
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );

  const meta = (
    <>
      <p className="eyebrow text-grey-strong">
        {project.client === project.name ? project.sector : `${project.client} · ${project.sector}`}
      </p>
      <Heading className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] font-semibold">
        <Link href={href} className="after:absolute after:inset-0 after:content-['']">
          {project.name}
        </Link>
      </Heading>
      <p className="mt-4 max-w-[46ch] leading-relaxed text-grey-strong">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services provided">
        {project.services.map((s) => (
          <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-grey-strong">
            {s}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-1.5 font-semibold underline decoration-ink/30 underline-offset-[6px] transition-colors group-hover:decoration-ink">
        View Project
        <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  if (layout === "wide") {
    return (
      <article className="group relative grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">{image}</div>
        <div className="flex flex-col gap-10 lg:col-span-5 lg:self-stretch lg:pb-4">
          {aside && <div className="hidden lg:block">{aside}</div>}
          <div className="mt-auto">{meta}</div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative">
      {image}
      <div className="mt-6">{meta}</div>
    </article>
  );
}
