"use client";
import { useState } from "react";
import Image from "next/image";
import FadeIn from "./FadeIn";

const projects = [
  // ── IT Support ──────────────────────────────────────────────────────────
  {
    title: "Onsite IT Support & Troubleshooting",
    category: "IT Support",
    desc: "Hands-on technical support for businesses — diagnosing hardware faults, fixing network issues, and keeping office systems running smoothly.",
    tags: ["Hardware Support", "Networking", "Helpdesk"],
    accent: "from-blue-600 to-cyan-500",
    icon: "🛠️",
    image: "/technician/2.jpg",
    metrics: ["Same-day Response", "Hardware & Network", "Helpdesk Support"],
  },
  {
    title: "Electronics & Hardware Repair",
    category: "IT Support",
    desc: "Component-level diagnostics and repair work in our hardware lab — from soldering circuit boards to getting devices back up and running.",
    tags: ["Hardware Repair", "Diagnostics", "Electronics"],
    accent: "from-violet-600 to-purple-500",
    icon: "🔧",
    image: "/technician/tech.jpg",
    metrics: ["Component-level Repair", "In-house Lab", "Fast Turnaround"],
  },
  {
    title: "Remote IT Support & Consulting",
    category: "IT Support",
    desc: "Remote troubleshooting and consulting for clients who need reliable IT support without an engineer on-site.",
    tags: ["Remote Support", "Consulting", "Workstation Setup"],
    accent: "from-slate-600 to-gray-500",
    icon: "💻",
    image: "/technician/5.jpg",
    metrics: ["Remote Diagnostics", "Flexible Support", "Quick Response"],
  },
  {
    title: "System Maintenance & Code Review",
    category: "IT Support",
    desc: "Ongoing maintenance and code review for client systems — catching bugs, tightening security, and keeping web platforms healthy after launch.",
    tags: ["Code Review", "Maintenance", "Bug Fixes"],
    accent: "from-orange-600 to-amber-400",
    icon: "🧩",
    image: "/technician/4.jpg",
    metrics: ["Bug Fixes", "Ongoing Maintenance", "Security Checks"],
  },
  {
    title: "POS & Payment Systems Setup",
    category: "IT Support",
    desc: "Installing and supporting point-of-sale and card payment systems so retail and hospitality businesses can take payments reliably.",
    tags: ["POS Systems", "Card Payments", "Retail Tech"],
    accent: "from-emerald-600 to-green-400",
    icon: "💳",
    image: "/technician/pos.jpg",
    metrics: ["POS Installation", "Card Payments", "Staff Training"],
  },
  {
    title: "Helpdesk & Technical Support",
    category: "IT Support",
    desc: "Day-to-day helpdesk support for businesses — resolving software issues, account access, and everyday IT troubles quickly.",
    tags: ["Helpdesk", "Technical Support", "Troubleshooting"],
    accent: "from-cyan-600 to-blue-500",
    icon: "🖥️",
    image: "/technician/7.png",
    metrics: ["Quick Resolution", "Software Support", "User Assistance"],
  },

  // ── App Development ───────────────────────────────────────────────────────────────
  {
    title: "Mobile App Development",
    category: "App Development",
    desc: "End-to-end mobile app development for Android and iOS — from concept and design through to deployment on the app stores.",
    tags: ["Android", "iOS", "Custom Apps"],
    accent: "from-teal-600 to-cyan-400",
    icon: "📱",
    image: "/apps/phon.jpg",
    metrics: ["Android & iOS", "Concept to Launch", "Custom Built"],
  },
  {
    title: "Food Ordering App UI",
    category: "App Development",
    desc: "Clean, appetite-driven UI for a food ordering app — browsing menus, viewing item details, and adding to cart with a smooth user flow.",
    tags: ["UI Design", "Food Delivery", "Mobile App"],
    accent: "from-red-600 to-orange-400",
    icon: "🥗",
    image: "/apps/food.jpg",
    metrics: ["Menu Browsing", "Order Flow", "Clean UI"],
  },
  {
    title: "Responsive Events & Culture Platform",
    category: "App Development",
    desc: "A responsive web platform for browsing and following cultural events and theatre listings, built to work seamlessly across desktop, tablet, and mobile.",
    tags: ["Responsive Design", "Events Platform", "Multi-device"],
    accent: "from-amber-600 to-yellow-400",
    icon: "🎭",
    image: "/apps/res.jpg",
    metrics: ["Multi-device", "Live Listings", "Responsive Layout"],
  },
  {
    title: "UX/UI for Project Management App",
    category: "App Development",
    desc: "Dashboard UI design for a project management app — tracking ongoing projects, team members, and task progress at a glance.",
    tags: ["Figma", "Dashboard UI", "Prototyping"],
    accent: "from-purple-600 to-indigo-400",
    icon: "📊",
    image: "/apps/UX.jpg",
    metrics: ["Dashboard UI", "Team Collaboration", "Progress Tracking"],
  },

  // ── Web Development ───────────────────────────────────────────────────────────────
  {
    title: "Real Estate Lead Generation Website",
    category: "Web Development",
    desc: "A responsive lead-generation website for a home-buying business, with a fast contact form built to convert visitors into leads on any device.",
    tags: ["Responsive Design", "Lead Generation", "Real Estate"],
    accent: "from-blue-600 to-sky-400",
    icon: "🏠",
    image: "/web/web.jpg",
    metrics: ["Lead Capture", "Mobile-first", "Fast Load"],
  },
  {
    title: "Custom Web Development",
    category: "Web Development",
    desc: "Full-stack websites and web apps built with modern frameworks and clean, maintainable code.",
    tags: ["Full-stack", "Modern Stack", "Custom Build"],
    accent: "from-indigo-600 to-blue-400",
    icon: "🌐",
    image: "/web/website.jpg",
    metrics: ["Modern Stack", "Clean Code", "Scalable"],
  },
  {
    title: "Website Wireframing & Planning",
    category: "Web Development",
    desc: "Early-stage UX wireframes mapping out page layout and content structure before a single line of code is written.",
    tags: ["Wireframing", "UX Planning", "Sketch to Build"],
    accent: "from-cyan-600 to-teal-400",
    icon: "✏️",
    image: "/web/plan.jpg",
    metrics: ["UX Planning", "Layout Mapping", "Client Sign-off"],
  },
  {
    title: "E-Learning Platform Website",
    category: "Web Development",
    desc: "A conversion-focused landing page for an online learning platform, showcasing courses, student numbers, and partner brands.",
    tags: ["Next.js", "E-Learning", "Landing Page"],
    accent: "from-blue-600 to-sky-400",
    icon: "🎓",
    image: "/web/e.jpg",
    metrics: ["Course Showcase", "Student Stats", "Partner Logos"],
  },
  {
    title: "Design Agency Showcase Website",
    category: "Web Development",
    desc: "A portfolio-style landing page for a web and app design agency, showcasing services, client reviews, and a clear call to action.",
    tags: ["Agency Website", "UI/UX", "Portfolio"],
    accent: "from-indigo-600 to-blue-400",
    icon: "💼",
    image: "/web/dev.jpg",
    metrics: ["Service Showcase", "Client Reviews", "Clear CTAs"],
  },
  {
    title: "Cloud Solutions Web & Content Design",
    category: "Web Development",
    desc: "Educational web content explaining cloud computing layers, designed to support a cloud services provider's marketing site.",
    tags: ["Cloud", "Content Design", "Infographic"],
    accent: "from-cyan-600 to-teal-400",
    icon: "☁️",
    image: "/web/cloud.jpg",
    metrics: ["Cloud Content", "Visual Explainers", "Brand Aligned"],
  },

  // ── Digital Marketing ────────────────────────────────────────────────────────
  {
    title: "E-Commerce Marketing Campaign",
    category: "Digital Marketing",
    desc: "Promotional campaign visuals for an online store, highlighting secure checkout and a smooth shopping experience.",
    tags: ["E-commerce", "Online Payments", "Campaign"],
    accent: "from-emerald-600 to-green-400",
    icon: "🛒",
    image: "/marketing/e.jpg",
    metrics: ["Campaign Ready", "Secure Checkout", "Conversion Focused"],
  },
  {
    title: "Social Media Design for Zaitech Innovation",
    category: "Digital Marketing",
    desc: "Branded social media creative promoting Zaitech Innovation's own design services — branding, web design, social media management, and more.",
    tags: ["Social Media", "Brand Promotion", "Graphic Design"],
    accent: "from-sky-500 to-blue-400",
    icon: "📲",
    image: "/marketing/s.jpeg",
    metrics: ["On-brand", "Platform Ready", "High Engagement"],
  },
  {
    title: "Content Strategy & Planning",
    category: "Digital Marketing",
    desc: "Content calendar and analytics planning to keep a client's marketing strategy organised and data-driven.",
    tags: ["Content Strategy", "Analytics", "Planning"],
    accent: "from-indigo-500 to-purple-400",
    icon: "🗂️",
    image: "/marketing/cy.png",
    metrics: ["Content Calendar", "Analytics Driven", "Organised Workflow"],
  },
  {
    title: "Digital Marketing Strategy",
    category: "Digital Marketing",
    desc: "End-to-end digital marketing plan covering branding, social media, content, advertising, and analytics to grow online visibility.",
    tags: ["SEO", "Social Media", "Analytics"],
    accent: "from-violet-500 to-purple-400",
    icon: "📈",
    image: "/marketing/digit.jpg",
    metrics: ["SEO Growth", "Social Strategy", "Analytics"],
  },
  {
    title: "Zaitech Innovation Services Banner",
    category: "Digital Marketing",
    desc: "A promotional banner for Zaitech Innovation showcasing its full design and digital growth service offering.",
    tags: ["Brand Promotion", "Service Banner", "Marketing Design"],
    accent: "from-sky-600 to-cyan-400",
    icon: "🚀",
    image: "/marketing/zi.jpg",
    metrics: ["Service Showcase", "Brand Promotion", "Lead Generation"],
  },

  // ── Branding ─────────────────────────────────────────────────────────────────
  {
    title: "Brenza Studio Brand Identity",
    category: "Branding",
    desc: "A complete brand identity package for Brenza Studio — logo, stationery, apparel, and merchandise mockups in a bold blue-and-orange palette.",
    tags: ["Brand Identity", "Merchandise", "Stationery"],
    accent: "from-blue-700 to-orange-400",
    icon: "🎨",
    image: "/brand/branding.jpg",
    metrics: ["Full Identity", "Apparel & Merch", "Stationery Suite"],
  },
  {
    title: "Guided Steps Foundation Business Card",
    category: "Branding",
    desc: "Business card design for Guided Steps Foundation, built around its logo and the message \"Guiding Today, Empowering Tomorrow.\"",
    tags: ["Business Card", "NGO Branding", "Print Design"],
    accent: "from-rose-500 to-pink-400",
    image: "/brand/brand1.jpeg",
    metrics: ["NGO Branding", "Print Ready", "On-brand"],
  },
  {
    title: "Zaitech Innovation Company Profile",
    category: "Branding",
    desc: "Tri-fold company profile brochure design for Zaitech Innovation's 2026 edition.",
    tags: ["Company Profile", "Brochure Design", "Print"],
    accent: "from-orange-500 to-amber-400",
    image: "/brand/brand2.png",
    metrics: ["Company Profile", "Brochure Design", "Print Ready"],
  },
  {
    title: "Zaitech Innovation Branded Mug",
    category: "Branding",
    desc: "Branded merchandise mockup applying the Zaitech Innovation logo to a ceramic mug.",
    tags: ["Merchandise", "Brand Application", "Product Mockup"],
    accent: "from-violet-500 to-indigo-400",
    image: "/brand/brand3.jpeg",
    metrics: ["Merch Design", "Logo Application", "Product Mockup"],
  },
  {
    title: "LIT Islam Lead Brand Kit",
    category: "Branding",
    desc: "Full brand rollout across a poster, cap, polo shirt, laptop, mug, and notebook for the LIT Islam Lead initiative.",
    tags: ["Brand Kit", "Apparel", "Merchandise"],
    accent: "from-orange-500 to-amber-400",
    image: "/brand/brand4.png",
    metrics: ["Brand Rollout", "Apparel & Merch", "Cohesive Kit"],
  },
  {
    title: "Osmanovich General Dealers Company Profile",
    category: "Branding",
    desc: "Company profile brochure design for Osmanovich General Dealers, built around the brand's maroon and grey palette.",
    tags: ["Company Profile", "Brochure", "Corporate"],
    accent: "from-teal-500 to-emerald-400",
    image: "/brand/brand5.jpeg",
    metrics: ["Company Profile", "Corporate Brand", "Print Ready"],
  },
  {
    title: "Zaitech Innovation Tips Graphic",
    category: "Branding",
    desc: "Educational social media graphic on corporate identity, used to promote Zaitech Innovation's branding expertise.",
    tags: ["Social Media", "Branding Tips", "Content Design"],
    accent: "from-cyan-500 to-sky-400",
    image: "/brand/bland1.jpeg",
    metrics: ["Social Content", "Brand Promotion", "On-brand"],
  },
  {
    title: "UNAISA Company Profile",
    category: "Branding",
    desc: "Company profile brochure design for UNAISA's 2026 edition, presenting the brand's identity and services.",
    tags: ["Company Profile", "Brochure Design", "Corporate"],
    accent: "from-lime-500 to-green-400",
    image: "/brand/brand profile.png",
    metrics: ["Company Profile", "Corporate Brand", "Presentation Ready"],
  },
  {
    title: "Zaitech Innovation Business Card",
    category: "Branding",
    desc: "Business card design for Zaitech Innovation's marketing agency arm, in the brand's navy and orange palette.",
    tags: ["Business Card", "Print Design", "Branding"],
    accent: "from-slate-600 to-gray-500",
    image: "/brand/business card.jpg.jpeg",
    metrics: ["Print Ready", "On-brand", "Professional"],
  },
  {
    title: "Beard Oil Product Ad",
    category: "Branding",
    desc: "Social media product ad for a beard growth oil brand, built around a limited-time promotional price.",
    tags: ["Product Ad", "Social Media", "Promotion"],
    accent: "from-yellow-500 to-orange-400",
    image: "/brand/graphic2.png",
    metrics: ["Product Promo", "Social Ready", "Eye-catching"],
  },
  {
    title: "Soursop Juice Poster Design",
    category: "Branding",
    desc: "Vibrant product poster design for a soursop juice drink — bold colours, fresh fruit visuals, and a layout ready for print and digital.",
    tags: ["Poster Design", "Product", "Print & Digital"],
    accent: "from-green-500 to-lime-400",
    image: "/brand/juice-poster.jpg",
    metrics: ["Print Ready", "Product Focus", "Bold Visuals"],
  },
  {
    title: "Sport Water Bottle Branding",
    category: "Branding",
    desc: "Branded merchandise design applying a sports brand identity to a stainless steel water bottle.",
    tags: ["Merchandise", "Product Branding", "Packaging"],
    accent: "from-emerald-500 to-teal-400",
    image: "/brand/bottle.jpg",
    metrics: ["Product Mockup", "On-brand", "Merch Ready"],
  },
  {
    title: "Coffee Shop Business Card",
    category: "Branding",
    desc: "Business card design for a coffee brand, featuring a custom logo and a warm cream-and-navy palette.",
    tags: ["Business Card", "Coffee Branding", "Print Design"],
    accent: "from-pink-500 to-fuchsia-400",
    image: "/brand/card.jpg",
    metrics: ["Print Ready", "Branded", "Warm Palette"],
  },
  {
    title: "Personalised Birthday Poster",
    category: "Branding",
    desc: "Custom celebratory poster design with photos and a personal message, created as a birthday social media shoutout.",
    tags: ["Poster Design", "Personalised", "Social Media"],
    accent: "from-red-500 to-orange-400",
    image: "/brand/graphic1.jpeg",
    metrics: ["Personalised", "Social Ready", "Photo Layout"],
  },
  {
    title: "Osmanovich General Dealers Brand Identity",
    category: "Branding",
    desc: "A complete brand identity system for Osmanovich General Dealers — logo variations, colour palette, typography, stationery, and corporate uniform.",
    tags: ["Brand Guidelines", "Identity System", "Logo Design"],
    accent: "from-amber-500 to-yellow-400",
    image: "/brand/newbrand.jpeg",
    metrics: ["Full Identity System", "Logo Variations", "Brand Guidelines"],
  },
  {
    title: "Zaitech Innovation Logo",
    category: "Branding",
    desc: "The official Zaitech Innovation logo mark and wordmark, designed in a bold navy-and-orange palette.",
    tags: ["Logo Design", "Brand Mark", "Identity"],
    accent: "from-rose-500 to-orange-400",
    image: "/brand/logo5.png",
    metrics: ["Brand Mark", "Wordmark", "Identity"],
  },
];

const filters = [
  { label: "All Projects", value: "all", icon: "✦" },
  { label: "Branding", value: "Branding", icon: "🎨" },
  { label: "Digital Marketing", value: "Digital Marketing", icon: "📢" },
  { label: "IT Support", value: "IT Support", icon: "⚙️" },
  { label: "Web Development", value: "Web Development", icon: "🌐" },
  { label: "App Development", value: "App Development", icon: "📱" },
];

export default function PortfolioFilter() {
  const [active, setActive] = useState("all");

  const visible = active === "all"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Filter pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((f) => {
          const isActive = active === f.value;
          return (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold border transition-all duration-200 cursor-pointer
                ${isActive
                  ? "bg-[#e85e1a] text-white border-[#e85e1a] shadow-lg shadow-[#e85e1a]/25 scale-105"
                  : "bg-white text-[#4a5568] border-[#dde2ef] hover:border-[#e85e1a]/40 hover:text-[#e85e1a] hover:shadow-md"
                }`}
            >
              <span>{f.icon}</span>
              {f.label}
              {f.value !== "all" && (
                <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/25 text-white" : "bg-[#f0f2f8] text-[#0d2461]"}`}>
                  {projects.filter((p) => p.category === f.value).length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Count label */}
      <p className="text-center text-[13px] text-[#4a5568] mb-8 -mt-6">
        Showing <span className="font-bold text-[#0d2461]">{visible.length}</span> project{visible.length !== 1 ? "s" : ""}
        {active !== "all" && <span> in <span className="text-[#e85e1a] font-semibold">{active}</span></span>}
      </p>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((p, i) => (
          <FadeIn key={`${p.category}-${p.title}-${i}`} delay={i * 70}>
            <div className="group bg-white rounded-2xl border border-[#dde2ef] overflow-hidden hover:shadow-2xl hover:-translate-y-2 hover:border-[#e85e1a]/20 transition-all duration-300 card-glow h-full">
              <div className={`relative h-48 overflow-hidden ${p.image ? "bg-[#f0f2f8]" : `bg-gradient-to-br ${p.accent}`} flex items-center justify-center`}>
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <>
                    <div
                      className="absolute inset-0 opacity-15"
                      style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }}
                    />
                    <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">{p.icon}</span>
                  </>
                )}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-black/40 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-extrabold text-[#0d2461] text-[17px] mb-2">{p.title}</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed mb-4">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.metrics.map((m) => (
                    <span key={m} className="bg-[#f0f2f8] text-[#0d2461] text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-[#dde2ef]">
                      ✓ {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 block">🔍</span>
          <p className="text-[#4a5568] text-lg">No projects in this category yet.</p>
        </div>
      )}
    </>
  );
}
