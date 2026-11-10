import type { ServiceSlug } from "./services";

// Only projects with real delivered artwork in /public are listed here.
// Every statement is something visible in the delivered work itself.
//
// Case-study fields that only Zaitech can answer (the client's challenge,
// objectives, verified outcomes) are left undefined on purpose. The detail
// page hides empty sections in production and flags them in development.
// Never fill them with guesses.

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  client: string;
  sector: string;
  year?: string;
  summary: string;
  services: string[];
  serviceSlugs: ServiceSlug[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  deliverables: string[];
  decisions: string[];
  tools?: string[];
  challenge?: string;
  objectives?: string[];
  solution: string;
  outcomes?: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "osmanovich-general-dealers",
    name: "Osmanovich General Dealers",
    client: "Osmanovich General Dealers",
    sector: "Retail and trading",
    summary:
      "A full identity system logo family, colour, type, stationery, company profile and uniform — for a general dealer.",
    services: ["Brand identity", "Company profile", "Print and merchandise"],
    serviceSlugs: ["branding-design"],
    cover: {
      src: "/brand/newbrand.jpeg",
      alt: "Osmanovich General Dealers brand board showing the logo, colour palette, Montserrat typeface, business cards, company profile, signage and uniform",
      width: 1254,
      height: 1254,
    },
    gallery: [
      {
        src: "/brand/brand5.jpeg",
        alt: "Three printed Osmanovich General Dealers company profiles with crimson cover band and the line Building Relationships, Delivering Excellence",
        width: 3000,
        height: 2250,
      },
    ],
    deliverables: [
      "Primary, horizontal and monochrome logo versions",
      "Brand icon and repeat pattern",
      "Colour palette and typography",
      "Business cards",
      "Company profile",
      "Signage, uniform and merchandise applications",
    ],
    decisions: [
      "A restrained three-colour palette — crimson #B0105A, graphite #6D6E71 and light grey #F2F2F2 — so the crimson reads as the signature colour.",
      "Montserrat as the single typeface across logo, documents and signage for consistency.",
      "A monochrome logo version for single-colour printing and embroidery.",
      "The tagline “Building Relationships. Delivering Excellence.” carried across the company profile and brand board.",
    ],
    solution:
      "We developed the Osmanovich identity as a system rather than a single logo. The mark works in full colour, horizontally and in one colour, and is applied across the business cards, a company profile, storefront signage, a corporate uniform and everyday items such as pens and mugs.",
    featured: true,
  },
  {
    slug: "unaisa-company-profile",
    name: "UNAISA Company Profile",
    client: "UNAISA Innovations Ltd",
    sector: "Corporate",
    year: "2026",
    summary:
      "A 2026 company profile for UNAISA Innovations, built on a bold navy and orange cover system.",
    services: ["Company profile", "Print design"],
    serviceSlugs: ["branding-design"],
    cover: {
      src: "/brand/brand profile.png",
      alt: "Stack of UNAISA 2026 company profiles with navy and orange diagonal cover design",
      width: 3000,
      height: 2100,
    },
    gallery: [],
    deliverables: ["2026 company profile", "Cover design", "Print-ready files"],
    decisions: [
      "Strong diagonal bands in navy and orange give the cover energy and make the year stand out.",
      "Contact details are placed on the cover so the document works as a leave-behind.",
    ],
    solution:
      "We designed UNAISA's 2026 company profile, giving the cover a clear structure: brand mark, title, the edition year and direct contact details.",
    featured: true,
  },
  {
    slug: "guided-steps-foundation",
    name: "Guided Steps Foundation",
    client: "Guided Steps Foundation",
    sector: "Non-profit · Chipata",
    summary:
      "Business cards for a Chipata-based foundation, built around its woven logo and the line “Guiding Today, Empowering Tomorrow.”",
    services: ["Business cards", "Print design"],
    serviceSlugs: ["branding-design"],
    cover: {
      src: "/brand/brand1.jpeg",
      alt: "Guided Steps Foundation business cards in navy and white on a wooden surface",
      width: 4000,
      height: 2500,
    },
    gallery: [],
    deliverables: ["Double-sided business card", "Print-ready files"],
    decisions: [
      "A deep navy and white palette that matches the woven logo mark.",
      "A curved divide separates the logo side from contact details, echoing the shape of the mark.",
      "All social channels listed with icons, so the card points people to the foundation online.",
    ],
    solution:
      "We designed a double-sided business card for Guided Steps Foundation. The front carries the logo and tagline; the back lists address, phone numbers, email and social channels.",
    featured: true,
  },
  {
    slug: "let-islam-lead",
    name: "Let Islam Lead",
    client: "Let Islam Lead",
    sector: "Community initiative",
    summary:
      "A brand rollout for a community initiative across print, apparel and everyday items.",
    services: ["Brand application", "Merchandise"],
    serviceSlugs: ["branding-design"],
    cover: {
      src: "/brand/brand4.png",
      alt: "Let Islam Lead logo applied to a framed poster, cap, green polo shirt, laptop screen and mug",
      width: 1024,
      height: 1024,
    },
    gallery: [],
    deliverables: ["Poster", "Cap and polo shirt", "Mug and notebook", "Screen use"],
    decisions: [
      "Deep green as the main colour, with the logo reversed out on dark items so it stays legible.",
      "One badge-style mark used consistently from screen to embroidery.",
    ],
    solution:
      "We applied the Let Islam Lead identity across a set of items for the initiative: a poster, cap, polo shirt, mug, notebook and on-screen use.",
    featured: true,
  },
  {
    slug: "zaitech-company-profile",
    name: "Zaitech Company Profile",
    client: "Zaitech Innovation (in-house)",
    sector: "Our own brand",
    year: "2026",
    summary:
      "Our own 2026 company profile, built around the ZI mark.",
    services: ["Company profile", "Print design"],
    serviceSlugs: ["branding-design"],
    cover: {
      src: "/brand/brand2.png",
      alt: "Stack of Zaitech Innovation 2026 company profiles with the ZI mark in navy and orange",
      width: 3000,
      height: 2100,
    },
    gallery: [],
    deliverables: ["2026 company profile", "Cover design"],
    decisions: [
      "The ZI mark enlarged on the cover as a frame for photography.",
    ],
    solution:
      "The company profile we hand to prospective clients, presenting our services and contact details.",
    featured: false,
  },
  {
    slug: "zaitech-social-media",
    name: "Zaitech Social Media Campaign",
    client: "Zaitech Innovation (in-house)",
    sector: "Our own brand",
    summary:
      "Social media graphics and a cover banner promoting our design and digital services on Facebook and Instagram.",
    services: ["Social media graphics", "Social media management"],
    serviceSlugs: ["digital-marketing"],
    cover: {
      src: "/marketing/zi.jpg",
      alt: "Zaitech Innovation cover banner listing design services with the line Design, Digital, Growth and contact details",
      width: 1942,
      height: 809,
    },
    gallery: [
      {
        src: "/marketing/s.jpeg",
        alt: "Zaitech social media post titled Get quality Social Media Design for your brand",
        width: 736,
        height: 736,
      },
      {
        src: "/brand/bland1.jpeg",
        alt: "Zaitech social media graphic explaining corporate identity",
        width: 736,
        height: 736,
      },
    ],
    deliverables: [
      "Facebook and Instagram cover banner",
      "Promotional social media posts",
      "Educational brand posts",
    ],
    decisions: [
      "Navy and orange from the ZI mark carried across every post so the feed reads as one brand.",
      "WhatsApp, Facebook and Instagram details placed on each graphic so every post can turn into an enquiry.",
      "A clear list of services on the cover banner so visitors see what we offer at a glance.",
    ],
    solution:
      "We run our own social media channels and design the graphics for them, using a consistent layout, colour and type across the cover banner and individual posts.",
    featured: true,
  },

  // ---------------------------------------------------------------------------
  // PLACEHOLDERS — temporary images and generic text until real web, app and
  // software projects are supplied. Replace the images, name, client and text
  // with the real project before treating these as case studies.
  // ---------------------------------------------------------------------------
  {
    slug: "education-website",
    name: "Online Learning Website",
    client: "Education platform",
    sector: "Education",
    summary:
      "A landing page for an online course platform, with clear calls to start learning or browse courses.",
    services: ["Website design", "Web development"],
    serviceSlugs: ["web-development"],
    cover: {
      src: "/web/e.jpg",
      alt: "Online learning website homepage with the headline Become a professional in either field",
      width: 736,
      height: 552,
    },
    gallery: [
      {
        src: "/web/plan.jpg",
        alt: "Hand-drawn website wireframe sketches in a notebook beside a phone",
        width: 1280,
        height: 853,
      },
    ],
    deliverables: ["Wireframes", "Homepage design", "Responsive build"],
    decisions: [
      "A bold headline and two clear buttons so visitors know the next step straight away.",
      "Layout sketched as wireframes first, before any visual design.",
    ],
    solution:
      "We planned the page structure with wireframes, then designed and built a responsive homepage focused on getting visitors to start a course.",
    featured: true,
  },
  {
    slug: "food-ordering-app",
    name: "Food Ordering App",
    client: "Restaurant",
    sector: "Food and hospitality",
    summary:
      "A mobile app for browsing a menu, viewing dishes and ordering, with daily special offers.",
    services: ["Mobile app design", "App development"],
    serviceSlugs: ["mobile-apps"],
    cover: {
      src: "/apps/food.jpg",
      alt: "Two food ordering app screens showing special offers and a chicken salad product page",
      width: 736,
      height: 736,
    },
    gallery: [],
    deliverables: ["App screen designs", "Menu and product pages", "Ordering flow"],
    decisions: [
      "Large food photography so dishes sell themselves.",
      "Price and quantity controls kept together on the product page for quick ordering.",
    ],
    solution:
      "We designed a simple ordering flow: browse offers and categories, open a dish to see ingredients and price, then add it to the order.",
    featured: true,
  },
  {
    slug: "retail-pos-system",
    name: "Retail Point of Sale System",
    client: "Retail business",
    sector: "Retail",
    summary:
      "A point of sale and stock system for recording sales, accepting card payments and tracking inventory.",
    services: ["Custom software", "POS system"],
    serviceSlugs: ["custom-software"],
    cover: {
      src: "/technician/pos.jpg",
      alt: "Customer paying by card at a point of sale terminal on a shop counter",
      width: 4096,
      height: 2295,
    },
    gallery: [],
    deliverables: ["Sales recording", "Card payment support", "Stock tracking", "Sales reports"],
    decisions: [
      "A fast checkout screen so staff can serve customers without delay.",
      "Stock levels update automatically with every sale.",
    ],
    solution:
      "We set up a point of sale system that records each sale, supports card payments and keeps stock levels up to date.",
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

/** Smaller design pieces from the previous portfolio, shown as a simple gallery. */
export const designArchive: (ProjectImage & { caption: string })[] = [
  { src: "/brand/juice-poster.jpg", caption: "Soursop juice product poster", alt: "Product poster for a soursop juice drink with three green cans on a wooden table", width: 1200, height: 1200 },
  { src: "/brand/graphic2.png", caption: "Beard oil promotional post", alt: "Social media advertisement for a beard growth oil product", width: 1080, height: 1080 },
];
