import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import ContactSection from "../../components/ContactSection";
import ProjectCard from "../../components/ProjectCard";
import ServiceIcon from "../../components/ServiceIcon";
import { PageHeader } from "../../components/ui";
import { projects } from "../../lib/projects";
import { getService, services } from "../../lib/services";
import { SITE_URL } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const description = `${service.summary} Zaitech Innovation, Lusaka, Zambia.`;
  return {
    title: service.name,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { url: `/services/${service.slug}`, title: `${service.name} | Zaitech Innovation`, description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((p) => p.serviceSlugs.includes(service.slug)).slice(0, 2);
  const others = services.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHeader eyebrow="Services" title={service.name} lead={<p>{service.intro}</p>} image={{ src: service.heroImage }}>
        <div className="hero-rise mt-12 flex size-16 items-center justify-center rounded-2xl bg-brand-strong text-white">
          <ServiceIcon slug={service.slug} className="size-7" />
        </div>
      </PageHeader>

      <section aria-labelledby="includes-heading" className="bg-white">
        <div className="container-x py-20 md:py-28">
          <h2 id="includes-heading" className="text-3xl font-semibold md:text-4xl" data-reveal>
            What it covers
          </h2>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {service.includes.map((inc) => (
              <div key={inc.title} className="bg-white p-8 md:p-10" data-reveal>
                <dt className="font-display text-xl font-semibold">{inc.title}</dt>
                <dd className="mt-3 leading-relaxed text-grey-strong">{inc.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="container-x grid gap-16 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5" data-reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">A good fit if…</h2>
            <ul className="mt-8 space-y-5">
              {service.goodFit.map((item) => (
                <li key={item} className="flex gap-4 text-lg leading-relaxed text-grey-strong">
                  <span aria-hidden className="mt-[0.55em] size-2 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">How we approach it</h2>
            <ol className="mt-8 border-t border-ink">
              {service.approach.map((item, i) => (
                <li key={item} className="flex gap-6 border-b border-line py-6 text-lg leading-relaxed">
                  <span className="font-display text-sm font-medium text-grey">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-grey-strong">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-white">
          <div className="container-x py-20 md:py-28">
            <h2 id="related-heading" className="text-3xl font-semibold md:text-4xl" data-reveal>
              Related work
            </h2>
            <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-10">
              {related.map((p) => (
                <div key={p.slug} data-reveal>
                  <ProjectCard project={p} aspect="aspect-[10/7]" sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav aria-labelledby="other-services-heading" className="border-t border-line">
        <div className="container-x py-16">
          <h2 id="other-services-heading" className="eyebrow text-grey-strong">Other services</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-[15px] transition-colors hover:border-ink"
                >
                  {s.name}
                  <ArrowUpRight aria-hidden className="size-4 text-grey" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ContactSection defaultService={service.formValue} />
    </>
  );
}
