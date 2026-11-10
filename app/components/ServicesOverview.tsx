import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { services } from "../lib/services";
import ServiceIcon from "./ServiceIcon";

/**
 * Two lead services get room to explain themselves; the rest sit in a
 * compact index below. Order follows how most inquiries start.
 */
export default function ServicesOverview() {
  const lead = services.slice(0, 2);
  const rest = services.slice(2);

  return (
    <section aria-labelledby="services-heading" className="on-dark bg-ink text-white">
      <div className="container-x py-24 md:py-32">
        <div className="grid gap-8 md:grid-cols-12 md:items-end" data-reveal>
          <h2
            id="services-heading"
            className="text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] font-semibold md:col-span-7"
          >
            What we do.
          </h2>
          <p className="max-w-sm text-lg leading-relaxed text-white/65 md:col-span-4 md:col-start-9 md:pb-3">
            Practical digital services built around the needs of your business.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-line-dark md:mt-24 md:grid-cols-2">
          {lead.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
              className="group relative flex flex-col bg-ink p-8 transition-colors hover:bg-ink-soft md:p-12"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-14 items-center justify-center rounded-2xl border border-white/15 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                  <ServiceIcon slug={s.slug} className="size-6" />
                </span>
                <ArrowUpRight aria-hidden className="size-6 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand" />
              </div>
              <h3 className="mt-16 text-3xl font-semibold md:text-4xl">{s.name}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-white/65">{s.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/50">
                {s.includes.map((inc) => (
                  <li key={inc.title}>{inc.title}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        <ul className="mt-6 border-t border-line-dark">
          {rest.map((s, i) => (
            <li key={s.slug} className="border-b border-line-dark" data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-7 md:grid-cols-12 md:gap-x-8 md:py-9"
              >
                <ServiceIcon slug={s.slug} className="size-6 text-white/50 transition-colors group-hover:text-brand md:col-span-1" />
                <h3 className="text-xl font-semibold md:col-span-4 md:text-2xl">{s.name}</h3>
                <ArrowUpRight aria-hidden className="size-5 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand md:order-last md:col-span-1 md:justify-self-end" />
                <p className="col-span-3 leading-relaxed text-white/60 md:col-span-6 md:col-start-6">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
