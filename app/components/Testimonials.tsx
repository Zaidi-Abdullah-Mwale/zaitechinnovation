import { testimonials } from "../lib/testimonials";

/** Renders nothing until approved testimonials are added to lib/testimonials.ts. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="bg-paper">
      <div className="container-x py-24 md:py-32">
        <h2 id="testimonials-heading" className="eyebrow text-grey-strong">
          From our clients
        </h2>
        <div className="mt-12 grid gap-16 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={`${t.name}-${t.company}`} data-reveal>
              <blockquote className="font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-snug font-medium">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-grey-strong">
                <span className="font-semibold text-ink">{t.name}</span> — {t.role}, {t.company}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
