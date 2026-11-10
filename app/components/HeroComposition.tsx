import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

/**
 * Art-directed stack of real delivered work. Each frame links to its case
 * study so the hero doubles as a way into the portfolio.
 *
 * TODO(content): when screenshots of shipped websites or apps are available,
 * swap the lower-left frame for a browser or phone screenshot so the hero
 * shows the technology side of the studio as well as the brand work.
 */
const frames = [
  {
    href: "/work/osmanovich-general-dealers",
    src: "/brand/newbrand.jpeg",
    alt: "Osmanovich General Dealers identity board",
    caption: "Osmanovich · Identity",
    width: 1254,
    height: 1254,
    className: "left-0 top-0 w-[42%] aspect-square",
    sizes: "(min-width: 1024px) 26vw, 42vw",
    delay: 150,
  },
  {
    href: "/work/unaisa-company-profile",
    src: "/brand/brand profile.png",
    alt: "UNAISA 2026 company profile covers",
    caption: "UNAISA · Company profile",
    width: 3000,
    height: 2100,
    className: "right-0 top-[12%] w-[52%] aspect-[10/7]",
    sizes: "(min-width: 1024px) 32vw, 52vw",
    delay: 300,
  },
  {
    href: "/work/guided-steps-foundation",
    src: "/brand/brand1.jpeg",
    alt: "Guided Steps Foundation business cards",
    caption: "Guided Steps · Print",
    width: 4000,
    height: 2500,
    className: "left-[33%] bottom-0 w-[34%] aspect-[8/5]",
    sizes: "(min-width: 1024px) 22vw, 34vw",
    delay: 420,
  },
];

export default function HeroComposition() {
  return (
    <div className="relative aspect-[16/11] w-full sm:aspect-[16/10]">
      {frames.map((f) => (
        <Link
          key={f.href}
          href={f.href}
          className={`hero-rise group absolute block ${f.className}`}
          style={{ "--rise-delay": `${f.delay}ms` } as CSSProperties}
        >
          <span className="absolute inset-0 overflow-hidden rounded-xl bg-line shadow-[0_30px_60px_-30px_rgba(13,36,97,0.4)] ring-1 ring-ink/5">
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes={f.sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </span>
          <span className="absolute -bottom-3 left-3 rounded-full bg-ink px-3 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {f.caption}
          </span>
        </Link>
      ))}
      <span
        aria-hidden
        className="hero-rise absolute right-[8%] bottom-[6%] size-10 rounded-full bg-brand sm:size-14"
        style={{ "--rise-delay": "520ms" } as CSSProperties}
      />
    </div>
  );
}
