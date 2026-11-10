import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import InquiryForm from "../components/InquiryForm";
import { SocialIcon } from "../components/SocialIcon";
import { PageHeader } from "../components/ui";
import { nextSteps } from "../lib/inquiry";
import { formServiceOptions } from "../lib/services";
import { contact, socials, whatsappLink } from "../lib/site";

const description =
  "Start a project with Zaitech Innovation. Send us an inquiry, message us on WhatsApp or email zaitechinnovation@gmail.com.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | Zaitech Innovation", description },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const preselected = typeof service === "string" && formServiceOptions.includes(service) ? service : "";

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        image={{ src: "/web/plan.jpg" }}
        title={
          <>
            Have a project in mind? <span className="text-white/70">Let&apos;s talk.</span>
          </>
        }
        lead={
          <p>
            Tell us what you&apos;re planning, what challenge you&apos;re facing, or what you&apos;d
            like to improve. We&apos;ll help you explore the next step.
          </p>
        }
      />

      <section aria-label="Contact options and inquiry form" className="container-x grid gap-16 pt-16 pb-24 md:pt-24 md:pb-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:order-2" data-reveal>
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8 md:p-12">
            <h2 className="text-2xl font-semibold">Project inquiry</h2>
            <p className="mt-2 mb-10 text-grey-strong">
              Fields marked optional can be left blank. Everything else helps us reply properly.
            </p>
            <InquiryForm defaultService={preselected} />
          </div>
        </div>

        <aside className="lg:col-span-4 lg:order-1" data-reveal aria-label="Other ways to reach us">
          <a
            href={whatsappLink("Hi Zaitech, I'd like to talk about a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl bg-ink p-5 text-white"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
              <SocialIcon name="WhatsApp" className="size-6" />
            </span>
            <span>
              <span className="block text-sm text-white/60">Prefer chat?</span>
              <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">
                Message us on WhatsApp
              </span>
            </span>
          </a>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            <div className="flex gap-4 py-5">
              <dt><Mail aria-label="Email" className="mt-0.5 size-5 text-grey" /></dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="break-all font-medium underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-4 py-5">
              <dt><Phone aria-label="Phone" className="mt-0.5 size-5 text-grey" /></dt>
              <dd className="space-y-1">
                {contact.phones.map((p) => (
                  <a key={p.e164} href={`tel:${p.e164}`} className="block font-medium underline-offset-4 hover:underline">
                    {p.display}
                  </a>
                ))}
              </dd>
            </div>
            <div className="flex gap-4 py-5">
              <dt><MapPin aria-label="Location" className="mt-0.5 size-5 text-grey" /></dt>
              <dd className="font-medium">{contact.location}</dd>
            </div>
          </dl>

          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {socials.filter((s) => s.name !== "WhatsApp").map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Zaitech Innovation on ${s.name}`}
                  className="flex size-11 items-center justify-center rounded-full border border-line text-grey-strong transition-colors hover:border-ink hover:text-ink"
                >
                  <SocialIcon name={s.name} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 font-display text-xl font-semibold">What happens next</h2>
          <ol className="mt-6 space-y-5">
            {nextSteps.map((step, i) => (
              <li key={step} className="flex gap-4 leading-relaxed text-grey-strong">
                <span className="font-display text-sm font-medium text-ink">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}
