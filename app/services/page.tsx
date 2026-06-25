import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '../components/FadeIn';

const description = "Comprehensive digital solutions: web development, custom software, mobile apps, digital marketing, branding, and IT support.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | Zaitech Innovation", description },
};

const services = [
  {
    icon: "🌐",
    title: "Website Design & Development",
    desc: "We create stunning, high-performing websites that represent your brand and drive measurable results. From clean landing pages to complex e-commerce platforms.",
    features: ["Business & Corporate Websites", "E-commerce Stores", "Landing Pages & Funnels", "Portfolio Websites", "CMS Integration (WordPress)", "Website Maintenance & Hosting"],
    accent: "from-blue-600 to-cyan-500",
    tag: "Most Popular",
  },
  {
    icon: "⚙️",
    title: "Custom Software Development",
    desc: "Purpose-built software tailored exactly to your business processes , eliminating manual work and increasing operational efficiency.",
    features: ["School Management Systems", "Hotel & Hospitality Platforms", "Inventory & POS Systems", "Church Management Systems", "HR & Payroll Systems", "Custom Business Applications"],
    accent: "from-orange-500 to-amber-400",
    tag: "Enterprise",
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    desc: "Native Android and iOS applications with polished interfaces, secure authentication, and seamless integrations that users love.",
    features: ["Android & iOS Development", "User-Friendly UI/UX", "Secure Authentication", "Payment Gateway Integration", "Push Notifications", "API & Backend Development"],
    accent: "from-violet-600 to-purple-400",
    tag: "",
  },
  {
    icon: "📢",
    title: "Digital Marketing",
    desc: "Data-driven marketing strategies that generate real leads, increase brand visibility, and grow your customer base consistently.",
    features: ["Social Media Marketing", "Facebook & Instagram Ads", "Search Engine Optimization", "Content Strategy & Creation", "Email Marketing Campaigns", "Analytics & Performance Reports"],
    accent: "from-emerald-600 to-green-400",
    tag: "",
  },
  {
    icon: "🎨",
    title: "Branding & Graphic Design",
    desc: "Visual identity that tells your brand story , from logos to complete brand guidelines that set you apart from the competition.",
    features: ["Logo & Brand Identity", "Business Cards & Letterheads", "Flyers & Brochure Design", "Social Media Templates", "Banners & Signage", "Brand Style Guides"],
    accent: "from-pink-600 to-rose-400",
    tag: "",
  },
  {
    icon: "🔧",
    title: "IT Support & Networking",
    desc: "Comprehensive IT infrastructure that keeps your business running , from network setup to ongoing technical support.",
    features: ["IT Consulting & Strategy", "Network Setup & Management", "CCTV Installation", "Structured Cabling", "Hardware & Software Support", "Cloud Solutions & Migration"],
    accent: "from-yellow-500 to-orange-400",
    tag: "",
  },
];

const faqs = [
  { q: "How long does a website take to build?", a: "Most business websites are completed in 2–4 weeks. E-commerce and complex platforms may take 4–8 weeks depending on features and content volume." },
  { q: "Do you offer payment plans?", a: "Yes. We offer flexible payment plans for all our services. Typically 50% upfront to begin and 50% on final delivery." },
  { q: "Do you provide ongoing support after project completion?", a: "Absolutely. We offer maintenance packages to keep your solution updated, secure, and running at peak performance after launch." },
  { q: "Can you work with my existing systems?", a: "Yes. We specialize in integrating new solutions with existing platforms, databases, and third-party APIs." },
  { q: "Do you serve clients outside Lusaka?", a: "Yes. While we are based in Lusaka, we work with clients across Zambia and can handle projects remotely." },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Header */}
      <section className="pt-[100px] pb-20 bg-gradient-to-br from-[#07163a] via-[#0d2461] to-[#070f28] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="glow-orb w-[500px] h-[500px] bg-[#e85e1a] opacity-[0.07] top-[-80px] right-[-80px]"></div>
        <div className="glow-orb w-[400px] h-[400px] bg-blue-500 opacity-[0.05] bottom-[-60px] left-[-60px]"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <span className="section-tag">What We Offer</span>
            <h1 className="section-title !text-white mt-2" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
              Services Built for <span>Real Business</span> Needs
            </h1>
            <p className="section-sub !text-white/55 mx-auto mt-4">
              From building your online presence to digitizing your entire operation , we have the expertise to make it happen.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {["Web Dev", "Software", "Mobile Apps", "Marketing", "Branding", "IT Support"].map((tag) => (
                <span key={tag} className="bg-white/8 border border-white/12 text-white/60 text-[12px] font-medium px-4 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#f0f2f8] relative">
        <div className="dot-grid-light absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className="group bg-white rounded-2xl border border-[#dde2ef] overflow-hidden hover:shadow-2xl hover:border-[#e85e1a]/25 hover:-translate-y-1 transition-all duration-300 card-glow">
                  <div className={`h-[3px] bg-gradient-to-r ${svc.accent}`}></div>
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#f0f2f8] flex items-center justify-center text-[28px] group-hover:scale-110 transition-transform duration-300">
                        {svc.icon}
                      </div>
                      {svc.tag && (
                        <span className="bg-[#e85e1a]/10 text-[#e85e1a] text-[11px] font-bold px-3 py-1 rounded-full border border-[#e85e1a]/20">
                          {svc.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-[#0d2461] text-[20px] mb-2.5">{svc.title}</h3>
                    <p className="text-[#4a5568] text-sm leading-relaxed mb-6">{svc.desc}</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
                      {svc.features.map((f, fi) => (
                        <div key={fi} className="flex items-center gap-2 text-[13px] text-[#4a5568]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e85e1a] shrink-0"></span>
                          {f}
                        </div>
                      ))}
                    </div>
                    <div className="pt-5 border-t border-[#dde2ef]">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-[#e85e1a] font-semibold text-sm hover:gap-3 transition-all no-underline group-hover:font-bold"
                      >
                        Get a Quote →
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process bar */}
      <section className="py-16 bg-[#0d2461]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "2–4 wks", l: "Avg. Website Delivery" },
              { n: "50%", l: "Upfront Payment" },
              { n: "24h", l: "Response Time" },
              { n: "Free", l: "Initial Consultation" },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div>
                  <div className="font-extrabold text-[32px] text-[#e85e1a] leading-none">{s.n}</div>
                  <div className="text-white/45 text-sm mt-2">{s.l}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-[800px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="section-tag">FAQ</span>
              <h2 className="section-title">Common <span>Questions</span></h2>
            </div>
          </FadeIn>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="bg-[#f0f2f8] rounded-2xl p-6 border border-[#dde2ef] hover:border-[#e85e1a]/30 transition-all">
                  <h4 className="font-extrabold text-[#0d2461] mb-2.5 text-[15px]">{faq.q}</h4>
                  <p className="text-[#4a5568] text-sm leading-relaxed">{faq.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23fff'/%3E%3C/svg%3E")` }}></div>
        <div className="max-w-[600px] mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="font-extrabold text-white mb-3" style={{ fontSize: 'clamp(26px, 4vw, 42px)' }}>
              Not Sure Which Service You Need?
            </h2>
            <p className="text-white/80 mb-8 text-[16px] leading-relaxed">
              Book a free 30-minute consultation. We&apos;ll help you figure out exactly what your business needs.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-[#e85e1a] px-8 py-4 rounded-xl font-bold text-[15px] hover:-translate-y-0.5 hover:shadow-2xl transition-all no-underline"
            >
              Book Free Consultation
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
