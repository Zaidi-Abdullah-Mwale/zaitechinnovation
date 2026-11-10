import type { CSSProperties } from "react";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We learn how your business works, what's getting in the way, what you want to achieve and what the project needs to include.",
  },
  {
    n: "02",
    title: "Plan & Design",
    body: "We agree on scope, map the user experience, choose the technical approach and set the visual direction, in writing, before we build.",
  },
  {
    n: "03",
    title: "Build & Refine",
    body: "We develop in stages, test as we go, and review progress with you so changes happen early rather than at the end.",
  },
  {
    n: "04",
    title: "Launch & Support",
    body: "We deploy the finished product, hand over access and documentation, and provide the post-launch support we agreed on.",
  },
];

export default function ProcessSteps() {
  return (
    <section aria-labelledby="process-heading" className="bg-white">
      <div className="container-x py-24 md:py-32">
        <div className="grid gap-8 md:grid-cols-12" data-reveal>
          <p className="eyebrow text-grey-strong md:col-span-3 md:pt-4">How we work</p>
          <h2
            id="process-heading"
            className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold md:col-span-9"
          >
            A straightforward process.
            <br />
            <span className="text-grey">From idea to launch.</span>
          </h2>
        </div>

        <ol className="mt-16 grid border-t border-ink md:mt-24 md:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.n}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              className="group relative border-b border-line py-8 md:border-b-0 md:border-l md:px-6 md:pt-10 md:pb-4 md:first:border-l-0 md:first:pl-0"
            >
              <span
                aria-hidden
                className="absolute -top-px left-0 h-[3px] w-0 bg-brand transition-[width] duration-500 ease-out group-hover:w-full md:left-6 md:group-first:left-0 md:group-hover:w-[calc(100%-1.5rem)]"
              />
              <div className="flex items-baseline gap-5 md:block">
                <span className="font-display text-sm font-medium text-grey">{step.n}</span>
                <h3 className="text-2xl font-semibold md:mt-10 md:text-[1.75rem]">{step.title}</h3>
              </div>
              <p className="mt-4 max-w-sm leading-relaxed text-grey-strong md:mt-5">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
