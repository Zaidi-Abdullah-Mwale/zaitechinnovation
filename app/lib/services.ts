export type ServiceSlug =
  | "web-development"
  | "custom-software"
  | "mobile-apps"
  | "digital-marketing"
  | "branding-design"
  | "ai-automation";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** One line used in lists and meta descriptions. */
  summary: string;
  /** Opening paragraph on the detail page. */
  intro: string;
  includes: { title: string; detail: string }[];
  goodFit: string[];
  approach: string[];
  /** Pre-selects the service in the inquiry form. */
  formValue: string;
  /** Decorative background for the detail page hero. */
  heroImage: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    summary:
      "Business websites, corporate platforms, online stores and custom web applications.",
    intro:
      "A website is often the first place a customer checks whether your business is real. We build sites that load quickly on mobile data, explain what you do in plain language, and make it easy for people to contact you or buy from you.",
    includes: [
      { title: "Business and corporate websites", detail: "Clear structure, fast pages and content you can update yourself." },
      { title: "E-commerce", detail: "Product catalogues, carts and checkout connected to the payment methods your customers use." },
      { title: "Custom web applications", detail: "Booking tools, client portals and internal dashboards that run in the browser." },
      { title: "Hosting, domains and handover", detail: "We set up hosting and email, and show your team how to manage the site." },
    ],
    goodFit: [
      "You have no website, or the current one is slow, outdated or hard to update.",
      "Customers keep asking the same questions that a good website could answer.",
      "You want to take orders or bookings online.",
    ],
    approach: [
      "We start with the pages and actions that matter most to your customers, not with a template.",
      "Designs are reviewed on a phone first, because that is how most visitors will see them.",
      "You get access to everything we set up — domain, hosting and code.",
    ],
    formValue: "Web Development",
    heroImage: "/technician/4.jpg",
  },
  {
    slug: "custom-software",
    name: "Custom Software Development",
    summary:
      "Business management systems, workflow automation, dashboards and tailored internal tools.",
    intro:
      "When spreadsheets, paper records and WhatsApp threads start slowing a business down, a purpose-built system can help. We design software around the way your team already works, then remove the steps that waste time.",
    includes: [
      { title: "Management systems", detail: "Records, inventory, bookings, billing or student data in one place." },
      { title: "Workflow automation", detail: "Approvals, reminders and reports that run without someone chasing them." },
      { title: "Dashboards and reporting", detail: "The numbers you check every week, without copying between files." },
      { title: "Integrations", detail: "Connecting existing tools, payment providers and third-party APIs." },
    ],
    goodFit: [
      "Your team re-enters the same information in several places.",
      "Off-the-shelf software forces you to change how you work.",
      "You need clearer visibility of stock, sales or operations.",
    ],
    approach: [
      "We map the current process with the people who use it before writing any code.",
      "We release in stages, so your team can use and test early versions.",
      "We document the system so it can be maintained by us or by someone else.",
    ],
    formValue: "Custom Software Development",
    heroImage: "/technician/team.jpg",
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    summary:
      "Android and iOS apps designed around real business and customer needs.",
    intro:
      "A mobile app makes sense when customers or staff need to do something often, on the move. We help you decide whether an app is the right tool, then design and build one that is simple to use on everyday phones.",
    includes: [
      { title: "Customer-facing apps", detail: "Ordering, bookings, loyalty and account management." },
      { title: "Staff and field apps", detail: "Data collection, deliveries and job tracking, including patchy-connection use." },
      { title: "UI and UX design", detail: "Screens and flows tested with real users before development." },
      { title: "Backend and app store release", detail: "The server, admin tools and store submission that an app depends on." },
    ],
    goodFit: [
      "Customers interact with your business repeatedly, not just once.",
      "Your staff work away from a desk and need to record or look up information.",
      "You need features a website can't provide well, such as offline use or notifications.",
    ],
    approach: [
      "We will tell you if a mobile-friendly website would do the job for less.",
      "We design for mid-range Android phones and limited data, not just flagship devices.",
      "We plan for updates and support after the app is in the stores.",
    ],
    formValue: "Mobile App Development",
    heroImage: "/technician/2.jpg",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    summary:
      "Social media marketing, digital campaigns, search visibility and online growth plans.",
    intro:
      "Good marketing starts with knowing who you're talking to and what you want them to do next. We plan and run campaigns across social media and search, and design the content that goes with them.",
    includes: [
      { title: "Social media management", detail: "Content planning, design and posting for Facebook, Instagram and TikTok." },
      { title: "Paid campaigns", detail: "Targeted ads with a clear budget and a clear action for people to take." },
      { title: "Search visibility", detail: "Website and Google Business Profile improvements so local customers can find you." },
      { title: "Reporting", detail: "Plain-language summaries of what worked and what to change." },
    ],
    goodFit: [
      "You post on social media but don't see enquiries from it.",
      "You're launching a product, service or location and need people to know.",
      "Customers can't find you when they search for what you sell.",
    ],
    approach: [
      "We agree on what success looks like — enquiries, sales or visits — before spending on ads.",
      "Campaign visuals are designed in-house, so they match your brand.",
      "We report honestly, including what didn't work.",
    ],
    formValue: "Digital Marketing",
    heroImage: "/marketing/cy.png",
  },
  {
    slug: "branding-design",
    name: "Branding and Graphic Design",
    summary:
      "Logos, visual identity systems, company profiles and marketing materials.",
    intro:
      "A consistent brand makes a business look established and makes it easier to recognise. We design identities and the everyday materials that carry them — from business cards to company profiles and signage.",
    includes: [
      { title: "Logo and identity systems", detail: "Primary and alternate logos, colour palette, typography and usage rules." },
      { title: "Company profiles", detail: "Structured documents that present your services to clients and partners." },
      { title: "Stationery and print", detail: "Business cards, letterheads, flyers, banners and roll-ups." },
      { title: "Merchandise and social media", detail: "Uniforms, branded items and templates for regular posts." },
    ],
    goodFit: [
      "You're starting a business or formalising one that has grown.",
      "Your materials look different every time someone new designs them.",
      "You're pitching for contracts and need a professional company profile.",
    ],
    approach: [
      "We ask about your customers and competitors before sketching anything.",
      "We show the identity applied to real items so you can judge it in context.",
      "You receive organised, print-ready and digital files you own outright.",
    ],
    formValue: "Branding and Graphic Design",
    heroImage: "/brand/brand5.jpeg",
  },
  // {
  //   slug: "ai-automation",
  //   name: "AI and Business Automation",
  //   summary:
  //     "AI-powered workflows, assistants and automation for repetitive business tasks.",
  //   intro:
  //     "AI is useful when it takes a repetitive task off someone's desk. We look for practical places to apply it — answering common questions, drafting documents, sorting information — and build tools that fit into the systems you already use.",
  //   includes: [
  //     { title: "Customer assistants", detail: "Answering common questions on your website or WhatsApp, with handover to a person." },
  //     { title: "Document and data processing", detail: "Extracting, summarising and organising information from forms, emails and files." },
  //     { title: "Workflow automation", detail: "Connecting tools so routine steps happen automatically." },
  //     { title: "Internal knowledge tools", detail: "Helping staff find answers in your own policies and documents." },
  //   ],
  //   goodFit: [
  //     "Your team spends hours each week on the same manual task.",
  //     "You receive many similar enquiries that need quick, accurate replies.",
  //     "You want to try AI but need advice on where it is worth it.",
  //   ],
  //   approach: [
  //     "We start with a small, measurable task before automating anything larger.",
  //     "We keep a person in the loop wherever mistakes would be costly.",
  //     "We explain what data is used and where it goes.",
  //   ],
  //   formValue: "AI and Business Automation",
  //   heroImage: "/technician/tech.jpg",
  // },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const formServiceOptions = [
  ...services.map((s) => s.formValue),
  "IT Support and Networking",
  "Not sure yet",
];
