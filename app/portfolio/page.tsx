import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '../components/FadeIn';
import PortfolioFilter from '../components/PortfolioFilter';

const description = "See our work , websites, custom software, mobile apps, and branding delivered for Zambian businesses.";

export const metadata: Metadata = {
  title: "Portfolio",
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { url: "/portfolio", title: "Portfolio | Zaitech Innovation", description },
};

const industries = [
  { icon: "🏫", name: "Education" },
  { icon: "🏨", name: "Hospitality" },
  { icon: "🛒", name: "Retail & E-Commerce" },
  { icon: "⛪", name: "Non-Profits" },
  { icon: "🏥", name: "Healthcare" },
  { icon: "🚀", name: "Startups" },
  { icon: "🏢", name: "SMEs" },
  { icon: "🏛️", name: "Government" },
];

export default function PortfolioPage() {
  return (
    <main>
      {/* Header */}
      <section className="pt-[100px] pb-20 bg-gradient-to-br from-[#07163a] via-[#0d2461] to-[#070f28] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="glow-orb w-[500px] h-[500px] bg-[#e85e1a] opacity-[0.07] top-[-80px] left-[-80px]"></div>
        <div className="glow-orb w-[400px] h-[400px] bg-blue-500 opacity-[0.05] bottom-[-60px] right-[-60px]"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <span className="section-tag">Our Work</span>
            <h1 className="section-title !text-white mt-2" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
              Projects That Drive <span>Real Results</span>
            </h1>
            <p className="section-sub !text-white/55 mx-auto mt-4">
              A selection of our recent work across industries , from enterprise software to websites and branding.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Projects Grid with Filter */}
      <section className="py-20 bg-[#f0f2f8] relative">
        <div className="dot-grid-light absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <PortfolioFilter />
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="section-tag">Industries We Serve</span>
              <h2 className="section-title">Built for <span>Every Sector</span></h2>
              <p className="section-sub mx-auto">Our solutions adapt to the unique needs of each industry we serve.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="bg-[#f0f2f8] rounded-2xl p-6 text-center border border-[#dde2ef] hover:border-[#e85e1a]/30 hover:shadow-lg hover:-translate-y-1 transition-all group">
                  <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">{ind.icon}</span>
                  <div className="text-sm font-semibold text-[#1a2340] group-hover:text-[#e85e1a] transition-colors">{ind.name}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-16 bg-[#0d2461]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "50+", l: "Projects Delivered" },
              { n: "30+", l: "Happy Clients" },
              { n: "8+", l: "Industry Sectors" },
              { n: "100%", l: "Client Satisfaction" },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div>
                  <div className="font-extrabold text-[40px] text-[#e85e1a] leading-none">{s.n}</div>
                  <div className="text-white/45 text-sm mt-2">{s.l}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <FadeIn>
            <h2 className="section-title">Have a Project <span>In Mind?</span></h2>
            <p className="section-sub mx-auto mt-2 mb-8">
              Let&apos;s talk about how we can build something that makes a real difference for your business.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white px-8 py-4 rounded-xl font-bold text-[15px] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#e85e1a]/25 transition-all no-underline"
            >
              Start Your Project →
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
