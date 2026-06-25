import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '../components/FadeIn';

const description = "Learn about Zaitech Innovation , Zambia's trusted technology partner for web development, software, and digital solutions.";

export const metadata: Metadata = {
  title: "About Us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Us | Zaitech Innovation", description },
};

const values = [
  { icon: "💡", title: "Innovation", desc: "We continuously explore and adopt cutting-edge technologies to keep our clients ahead of the curve." },
  { icon: "🏆", title: "Excellence", desc: "Every line of code, every pixel, and every interaction is crafted with uncompromising attention to detail." },
  { icon: "🤝", title: "Partnership", desc: "We build long-term relationships , investing in your success as much as our own." },
  { icon: "🛡️", title: "Integrity", desc: "Honest communication, transparent pricing, and trustworthy processes in everything we do." },
  { icon: "⚡", title: "Speed", desc: "We move fast without cutting corners, delivering projects on time because we respect your time." },
  { icon: "🌍", title: "Impact", desc: "We measure our success by the tangible difference we make for Zambian businesses and communities." },
];

const timeline = [
  { year: "2019", title: "Founded in Lusaka", desc: "Zaitech Innovation was established to transform Zambia's digital landscape." },
  { year: "2021", title: "Service Expansion", desc: "Grew into mobile app development and digital marketing alongside web and software." },
  { year: "2023", title: "30+ Clients Served", desc: "Reached 30+ satisfied clients across multiple industries throughout Zambia." },
  { year: "2024+", title: "Growing Strong", desc: "Continuing to grow our team and offering to serve even more Zambian businesses." },
];

// TODO: replace with real team members
const team = [
  { initials: "ZAM", name: "Zaidi Abdula Mwale", role: "Founder & CEO" },
  { initials: "AM", name: "Kelvin Banda", role: "Lead Developer" },
  { initials: "TB", name: "Dumiso Mvula", role: "UI/UX Designer" },
  { initials: "CN", name: "Isaac Phiri", role: "Project Manager" },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-[100px] pb-20 bg-gradient-to-br from-[#07163a] via-[#0d2461] to-[#070f28] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="glow-orb w-[500px] h-[500px] bg-[#e85e1a] opacity-[0.07] top-[-60px] right-[-60px]"></div>
        <div className="glow-orb w-[350px] h-[350px] bg-blue-500 opacity-[0.05] bottom-0 left-[-80px]"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="max-w-[720px]">
            <FadeIn>
              <span className="section-tag">Our Story</span>
              <h1 className="section-title !text-white mt-2" style={{ fontSize: 'clamp(32px, 5vw, 58px)' }}>
                We Are Zaitech <span>Innovation</span>
              </h1>
              <p className="section-sub !text-white/55 mt-4 mb-8 max-w-[600px]">
                A Lusaka-based technology company on a mission to make powerful digital solutions accessible to every Zambian business , regardless of size or industry.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white px-7 py-3.5 rounded-xl font-semibold hover:shadow-xl hover:shadow-[#e85e1a]/25 hover:-translate-y-0.5 transition-all no-underline"
                >
                  Work With Us →
                </Link>
                <Link
                  href="/portfolio"
                  className="bg-white/5 border border-white/15 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 hover:-translate-y-0.5 transition-all no-underline"
                >
                  View Our Work
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <span className="section-tag">What Drives Us</span>
              <h2 className="section-title">Mission & <span>Vision</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FadeIn delay={80}>
              <div className="bg-[#0d2461] rounded-2xl p-10 text-white relative overflow-hidden h-full">
                <div className="glow-orb w-[200px] h-[200px] bg-[#e85e1a] opacity-10 -top-[60px] -right-[60px]"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-5">🎯</div>
                  <h3 className="font-extrabold text-[22px] mb-4">Our Mission</h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">
                    To provide reliable, affordable, and innovative digital solutions that empower businesses to thrive in a rapidly evolving digital world. We believe every Zambian business deserves world-class technology , and we&apos;re here to make that a reality.
                  </p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="bg-[#f0f2f8] rounded-2xl p-10 border border-[#dde2ef] h-full">
                <div className="text-4xl mb-5">🔭</div>
                <h3 className="font-extrabold text-[22px] text-[#0d2461] mb-4">Our Vision</h3>
                <p className="text-[#4a5568] text-[15px] leading-relaxed">
                  To become Zambia&apos;s most trusted and innovative technology partner , recognized for transforming how businesses operate and compete, both locally and on the global stage.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#f0f2f8] relative">
        <div className="dot-grid-light absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">What We Stand For</span>
              <h2 className="section-title">Our <span>Core Values</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className="bg-white rounded-2xl p-7 border border-[#dde2ef] hover:border-[#e85e1a]/30 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group card-glow">
                  <div className="w-12 h-12 rounded-2xl bg-[#f0f2f8] flex items-center justify-center text-[24px] mb-4 group-hover:bg-[#e85e1a]/10 group-hover:scale-110 transition-all">
                    {v.icon}
                  </div>
                  <h4 className="font-extrabold text-[#0d2461] text-[17px] mb-2">{v.title}</h4>
                  <p className="text-[#4a5568] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">The People Behind Zaitech</span>
              <h2 className="section-title">Meet Our <span>Team</span></h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className="bg-[#f0f2f8] rounded-2xl p-7 text-center border border-[#dde2ef] hover:border-[#e85e1a]/30 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#e85e1a] to-[#c44c0e] flex items-center justify-center font-bold text-white text-lg mb-4">
                    {m.initials}
                  </div>
                  <h4 className="font-extrabold text-[#0d2461] text-[17px]">{m.name}</h4>
                  <p className="text-[#4a5568] text-sm">{m.role}</p>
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
              { n: "5+", l: "Years in Business" },
              { n: "100%", l: "Satisfaction Rate" },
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

      {/* Timeline */}
      <section className="py-20 bg-[#07163a] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="max-w-[900px] mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">Our Journey</span>
              <h2 className="section-title !text-white">Company <span>Timeline</span></h2>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px"></div>

            <div className="space-y-8">
              {timeline.map((t, i) => (
                <FadeIn key={i} delay={i * 70}>
                  <div className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Desktop: alternating content */}
                    <div className={`hidden md:flex flex-1 ${i % 2 === 0 ? 'pr-10 justify-end' : 'pl-10 justify-start'}`}>
                      {i % 2 !== 0 && (
                        <div className="glass-dark p-5 max-w-[320px]">
                          <div className="text-[#e85e1a] text-[11px] font-bold mb-1.5 uppercase tracking-wider">{t.year}</div>
                          <h4 className="text-white font-extrabold mb-1.5">{t.title}</h4>
                          <p className="text-white/45 text-sm leading-relaxed">{t.desc}</p>
                        </div>
                      )}
                    </div>

                    {/* Dot */}
                    <div className="relative z-10 shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e85e1a] to-[#c44c0e] flex items-center justify-center font-extrabold text-white text-[11px] shadow-lg shadow-[#e85e1a]/25">
                        {t.year.slice(-2)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`flex-1 md:flex ${i % 2 === 0 ? 'md:pl-10 md:justify-start' : 'md:pr-10 md:justify-end'}`}>
                      {/* Mobile always shows */}
                      <div className="glass-dark p-5 md:hidden">
                        <div className="text-[#e85e1a] text-[11px] font-bold mb-1.5 uppercase tracking-wider">{t.year}</div>
                        <h4 className="text-white font-extrabold mb-1.5">{t.title}</h4>
                        <p className="text-white/45 text-sm leading-relaxed">{t.desc}</p>
                      </div>
                      {/* Desktop even items */}
                      {i % 2 === 0 && (
                        <div className="hidden md:block glass-dark p-5 max-w-[320px]">
                          <div className="text-[#e85e1a] text-[11px] font-bold mb-1.5 uppercase tracking-wider">{t.year}</div>
                          <h4 className="text-white font-extrabold mb-1.5">{t.title}</h4>
                          <p className="text-white/45 text-sm leading-relaxed">{t.desc}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <FadeIn>
            <h2 className="section-title">Ready to <span>Work Together?</span></h2>
            <p className="section-sub mx-auto mt-2 mb-8">
              Join 30+ businesses across Zambia that trust Zaitech Innovation with their digital growth.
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
