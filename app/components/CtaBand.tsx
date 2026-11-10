import { whatsappLink } from "../lib/site";
import { ButtonLink } from "./ui";

/** Compact closing call to action for inner pages. */
export default function CtaBand({
  title = "Have a project in mind?",
  body = "Tell us what you're planning. We'll reply with honest advice on the next step.",
  service,
}: {
  title?: string;
  body?: string;
  service?: string;
}) {
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";

  return (
    <section className="on-dark bg-ink text-white">
      <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-7" data-reveal>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-semibold">{title}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end" data-reveal>
          <ButtonLink href={href}>Start a Project</ButtonLink>
          <ButtonLink href={whatsappLink("Hi Zaitech, I'd like to talk about a project.")} variant="outline-light" external>
            WhatsApp us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
