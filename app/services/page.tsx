import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "../components/CtaBand";
import ProcessSteps from "../components/ProcessSteps";
import ServiceIcon from "../components/ServiceIcon";
import { ArrowLink, PageHeader } from "../components/ui";
import { services } from "../lib/services";

const description =
  "Web development, custom software, mobile apps, digital marketing, branding and AI automation from Zaitech Innovation in Lusaka, Zambia.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | Zaitech Innovation", description },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        image={{ src: "/technician/5.jpg" }}
        title={
          <>
            What we do<span className="text-brand">.</span>
          </>
        }
        lead={
          <p>
            Practical digital services built around the needs of your business. Most projects
            combine more than one — a new brand often needs a website, and a website often needs
            a system behind it.
          </p>
        }
      />

      <section aria-label="All services" className="bg-white">
        <div className="container-x py-12 md:py-20">
          <ol>
            {services.map((s, i) => (
              <li key={s.slug} id={s.slug} className="grid gap-8 border-t border-line py-14 md:grid-cols-12 md:py-20" data-reveal>
                <div className="md:col-span-4">
                  <div className="md:sticky md:top-28">
                    <div className="flex items-center gap-4 text-grey">
                      <span className="font-display text-sm font-medium">{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px w-8 bg-line" />
                      <ServiceIcon slug={s.slug} className="size-6 text-ink" />
                    </div>
                    <h2 className="mt-6 text-3xl leading-tight font-semibold md:text-4xl">{s.name}</h2>
                    <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl bg-line">
                      <Image
                        src={s.heroImage}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <p className="text-lg leading-relaxed text-grey-strong">{s.intro}</p>
                  <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    {s.includes.map((inc) => (
                      <div key={inc.title} className="border-l-2 border-brand pl-4">
                        <dt className="font-semibold">{inc.title}</dt>
                        <dd className="mt-1 text-grey-strong">{inc.detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <ArrowLink href={`/services/${s.slug}`} className="mt-10">
                    More on {s.name.toLowerCase()}
                  </ArrowLink>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid gap-6 border-t border-line pt-12 md:grid-cols-12" data-reveal>
            <h2 className="text-xl font-semibold md:col-span-4">Also available: IT support and networking</h2>
            <p className="leading-relaxed text-grey-strong md:col-span-7 md:col-start-6">
              Alongside our main services we help with office networks, hardware set-up, point-of-sale
              installation and day-to-day technical support. Ask us about it when you get in touch.
            </p>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand
        title="Not sure which service you need?"
        body="Describe what your business does and what's getting in the way. We'll suggest where to start — and tell you if you don't need us."
      />
    </>
  );
}
