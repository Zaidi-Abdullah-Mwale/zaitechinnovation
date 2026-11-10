import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-brand-strong text-white hover:bg-brand-stronger",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border border-ink/20 text-ink hover:border-ink",
  "outline-light": "border border-white/25 text-white hover:border-white",
};

export function ButtonLink({
  href,
  variant = "primary",
  external,
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const classes = `group inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
  const icon = (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}

/** Underlined text link with a diagonal arrow, used for "View project" style links. */
export function ArrowLink({
  href,
  children,
  className = "",
  ...rest
}: ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold underline decoration-current/30 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-current ${className}`}
      {...rest}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span aria-hidden className="inline-block h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}

export type HeroImage = {
  src: string;
  /** CSS object-position, for keeping the subject in frame. */
  position?: string;
};

/** Photo plus navy overlay. Place inside a `relative isolate` dark hero. */
export function HeroBackdrop({ image }: { image: HeroImage }) {
  return (
    <>
      <Image
        src={image.src}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: image.position }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/85 md:bg-transparent md:bg-linear-to-r md:from-ink/95 md:via-ink/85 md:via-55% md:to-ink/65" />
    </>
  );
}

/**
 * Page-level intro used at the top of inner pages: a full-bleed dark hero, with
 * or without a photo. `data-dark-hero` tells the site header to use white text.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  image?: HeroImage;
}) {
  return (
    <header data-dark-hero="" className="on-dark relative isolate overflow-hidden bg-ink text-white">
      {image && <HeroBackdrop image={image} />}
      <div className={`container-x ${image ? "pt-36 pb-20 md:pt-48 md:pb-28" : "pt-32 pb-14 md:pt-40 md:pb-20"}`}>
        <Eyebrow className="hero-rise text-white/90">{eyebrow}</Eyebrow>
        <h1
          className="hero-rise mt-6 max-w-[16ch] text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] font-semibold"
          style={{ "--rise-delay": "80ms" } as CSSProperties}
        >
          {title}
        </h1>
        {lead && (
          <div
            className="hero-rise mt-8 max-w-[58ch] text-lg leading-relaxed text-white/90 md:ml-[33%] md:text-xl"
            style={{ "--rise-delay": "160ms" } as CSSProperties}
          >
            {lead}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
