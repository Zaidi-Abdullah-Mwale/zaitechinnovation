import type { CSSProperties } from "react";
import { Mail, MapPin } from "lucide-react";
import { nextSteps } from "../lib/inquiry";
import { contact, whatsappLink } from "../lib/site";
import InquiryForm from "./InquiryForm";
import { SocialIcon } from "./SocialIcon";

export default function ContactSection({
  headingLevel = "h2",
  defaultService,
}: {
  headingLevel?: "h1" | "h2";
  defaultService?: string;
}) {
  const Heading = headingLevel;
  const SubHeading = headingLevel === "h1" ? "h2" : "h3";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark bg-ink text-white">
      <div className="container-x grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow text-brand-light">Start a project</p>
          <Heading
            id="contact-heading"
            className="mt-6 text-[clamp(2.5rem,5vw,4rem)] leading-[1] font-semibold"
          >
            Have a project in mind?
            <br />
            <span className="text-white/45">Let&apos;s talk.</span>
          </Heading>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/70">
            Tell us what you&apos;re planning, what challenge you&apos;re facing, or what you&apos;d
            like to improve. We&apos;ll help you explore the next step.
          </p>

          <ul className="mt-12 divide-y divide-line-dark border-y border-line-dark">
            <li>
              <a
                href={whatsappLink("Hi Zaitech, I'd like to talk about a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                  <SocialIcon name="WhatsApp" className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/55">WhatsApp</span>
                  <span className="block font-medium group-hover:underline group-hover:underline-offset-4">
                    {contact.phones[0].display}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="group flex items-center gap-4 py-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20">
                  <Mail aria-hidden className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/55">Email</span>
                  <span className="block break-all font-medium group-hover:underline group-hover:underline-offset-4">
                    {contact.email}
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4 py-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20">
                <MapPin aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-white/55">Based in</span>
                <span className="block font-medium">
                  {contact.location} <span className="text-white/55">· working with clients anywhere</span>
                </span>
              </span>
            </li>
          </ul>

          <SubHeading className="mt-12 font-display text-lg font-semibold">What happens next</SubHeading>
          <ol className="mt-5 space-y-4">
            {nextSteps.map((step, i) => (
              <li key={step} className="flex gap-4 leading-relaxed text-white/75">
                <span className="font-display text-sm font-medium text-brand-light">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div className="rounded-3xl border border-line-dark bg-ink-soft p-6 sm:p-8 md:p-10">
            <SubHeading className="text-xl font-semibold">Project inquiry</SubHeading>
            <p className="mt-2 mb-8 text-white/60">
              A few details help us reply with something useful.
            </p>
            <InquiryForm tone="dark" defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
