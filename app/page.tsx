import Link from 'next/link';
import FadeIn from './components/FadeIn';

const stats = [
  { n: "50+", l: "Projects Delivered" },
  { n: "30+", l: "Happy Clients" },
  { n: "7", l: "Core Services" },
  { n: "24/7", l: "Support" },
];

const services = [
  { icon: "🌐", title: "Web Development", desc: "Stunning business websites, e-commerce stores, and landing pages engineered for conversion and growth.", color: "from-blue-600/15 to-cyan-600/10" },
  { icon: "⚙️", title: "Custom Software", desc: "School systems, hotel platforms, POS, inventory , purpose-built software that fits your exact workflow.", color: "from-orange-600/15 to-amber-600/10" },
  { icon: "📱", title: "Mobile Apps", desc: "Native Android & iOS apps with polished UX, secure authentication, and seamless payment integrations.", color: "from-violet-600/15 to-purple-600/10" },
  { icon: "📢", title: "Digital Marketing", desc: "Social media campaigns, SEO, and targeted ads that generate real leads and measurable business growth.", color: "from-emerald-600/15 to-green-600/10" },
  { icon: "🎨", title: "Branding & Design", desc: "Logo, brand identity, and marketing collateral , design that communicates authority and builds trust.", color: "from-pink-600/15 to-rose-600/10" },
  { icon: "🔧", title: "IT Support", desc: "Network setup, CCTV installation, hardware & software support that keeps your business running.", color: "from-yellow-600/15 to-orange-600/10" },
];

const whyUs = [
  { icon: "⚡", title: "Fast Delivery", desc: "We move quickly without sacrificing quality , most projects ship ahead of schedule." },
  { icon: "🔒", title: "Secure by Design", desc: "Security is baked into every layer, not bolted on as an afterthought." },
  { icon: "📈", title: "Built to Scale", desc: "Architecture that grows with your business from launch day to enterprise scale." },
  { icon: "🎯", title: "Results-Driven", desc: "We measure success by the real-world impact on your revenue and operations." },
];

const testimonials = [
  { initials: "CA", name: "Client A", role: "Business Owner, Lusaka", text: "Zaitech delivered a professional website that significantly improved our online presence and customer engagement. Exceptional work." },
  { initials: "SB", name: "Client B", role: "School Administrator", text: "Their team was responsive, knowledgeable, and committed to quality. The school management system transformed how we operate." },
  { initials: "MK", name: "Client C", role: "Hotel Manager", text: "The custom hotel platform saved us hours of manual work every single day. Best technology investment we've made." },
];

export default function Home() {
  return (
    <main>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-bg.jpg')", filter: "blur(6px)", transform: "scale(1.05)" }}
        ></div>
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-[#07163a]/80"></div>
        <div className="dot-grid absolute inset-0"></div>
        {/* Glow orbs */}
        <div className="glow-orb w-[600px] h-[600px] bg-[#e85e1a] opacity-[0.08] top-[-100px] right-[-100px]"></div>
        <div className="glow-orb w-[450px] h-[450px] bg-blue-600 opacity-[0.06] bottom-[-80px] left-[-80px]"></div>

        <div className="max-w-[1200px] mx-auto px-6 relative z-10 py-20 w-full">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-[#e85e1a] rounded-full animate-pulse-dot"></span>
              <span className="text-[12px] text-white/70 font-medium tracking-wider">Zambia&apos;s Leading Tech Partner</span>
            </div>

            <h1 className="font-extrabold text-white leading-[1.06] mb-6 max-w-[800px]" style={{ fontSize: 'clamp(38px, 5.5vw, 70px)' }}>
              Build Your<br />
              <span className="gradient-text">Digital Future</span><br />
              With Zaitech
            </h1>

            <p className="text-[17px] text-white/60 leading-relaxed mb-10 max-w-[560px]">
              From websites and apps to custom software and IT infrastructure , we help Zambian businesses thrive in the digital age.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] hover:shadow-xl hover:shadow-[#e85e1a]/25 hover:-translate-y-0.5 transition-all no-underline"
              >
                Get a Free Consultation
              </Link>
              <Link
                href="/services"
                className="bg-white/5 border border-white/15 text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] hover:bg-white/10 hover:-translate-y-0.5 transition-all no-underline backdrop-blur-sm"
              >
                Explore Services →
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center gap-10 pt-8 border-t border-white/8 w-full max-w-[600px]">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="font-extrabold text-[30px] text-[#e85e1a] leading-none">{s.n}</div>
                  <div className="text-[12px] text-white/40 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 text-[10px] tracking-[0.2em] uppercase">
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent scroll-line"></div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────── */}
      <section className="py-24 bg-[#f0f2f8] relative">
        <div className="dot-grid-light absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">What We Do</span>
              <h2 className="section-title">Our <span>Services</span></h2>
              <p className="section-sub mx-auto">Comprehensive digital solutions tailored to help your business grow, operate efficiently, and reach more customers.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className={`group relative bg-white rounded-2xl p-7 border border-[#dde2ef] hover:border-[#e85e1a]/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden card-glow`}>
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${svc.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                  <div className="relative z-10">
                    <div className="w-13 h-13 rounded-2xl bg-[#f0f2f8] flex items-center justify-center text-[26px] mb-5 group-hover:scale-110 transition-transform duration-300 w-[52px] h-[52px]">
                      {svc.icon}
                    </div>
                    <h3 className="font-extrabold text-[#0d2461] text-[17px] mb-2.5">{svc.title}</h3>
                    <p className="text-sm text-[#4a5568] leading-relaxed">{svc.desc}</p>
                    <div className="mt-5 flex items-center gap-1.5 text-[#e85e1a] text-[13px] font-semibold group-hover:gap-3 transition-all duration-200">
                      Learn more <span>→</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#0d2461] text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#1a3580] hover:-translate-y-0.5 hover:shadow-lg transition-all no-underline"
              >
                View All Services →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <section className="py-24 bg-[#07163a] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="glow-orb w-[700px] h-[700px] bg-[#e85e1a] opacity-[0.04] -top-[200px] -right-[200px]"></div>
        <div className="glow-orb w-[500px] h-[500px] bg-blue-500 opacity-[0.04] -bottom-[150px] -left-[150px]"></div>

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <span className="section-tag">Why Zaitech</span>
              <h2 className="section-title !text-white mt-1">
                The Smart Choice for <span>Digital Growth</span>
              </h2>
              <p className="section-sub !text-white/45 mt-3 mb-10">
                We combine deep technical expertise with local market insight to deliver solutions that actually work for Zambian businesses.
              </p>
              <div className="space-y-4">
                {whyUs.map((f, i) => (
                  <FadeIn key={i} delay={i * 80}>
                    <div className="flex gap-4 p-4 rounded-xl border border-white/6 hover:border-white/15 hover:bg-white/3 transition-all group cursor-default">
                      <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-xl shrink-0 group-hover:bg-[#e85e1a]/15 group-hover:border-[#e85e1a]/25 transition-all">
                        {f.icon}
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
                        <div className="text-white/45 text-[13px] leading-relaxed">{f.desc}</div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { n: "100%", l: "Client Satisfaction", icon: "🏆" },
                  { n: "24/7", l: "Technical Support", icon: "🛡️" },
                  { n: "5+", l: "Years Experience", icon: "📅" },
                  { n: "50+", l: "Projects Delivered", icon: "🚀" },
                ].map((s, i) => (
                  <div key={i} className="glass-dark p-6 text-center hover:-translate-y-1 transition-all cursor-default">
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <div className="font-extrabold text-[32px] text-[#e85e1a] leading-none">{s.n}</div>
                    <div className="text-white/45 text-[12px] mt-2 leading-snug">{s.l}</div>
                  </div>
                ))}
              </div>

              {/* Mini testimonial */}
              <div className="glass-dark p-6">
                <div className="text-[#e85e1a] text-sm mb-3">★★★★★</div>
                <p className="text-white/65 text-[13.5px] leading-relaxed italic">
                  &quot;Their team delivered exactly what we needed , on time and within budget. Truly professional service that I highly recommend.&quot;
                </p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/8">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#e85e1a] to-[#c44c0e] flex items-center justify-center font-bold text-white text-xs">JM</div>
                  <div>
                    <div className="text-white text-sm font-semibold">John M.</div>
                    <div className="text-white/35 text-[11px]">CEO, Local Business</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="section-tag">How We Work</span>
              <h2 className="section-title">Our <span>Process</span></h2>
              <p className="section-sub mx-auto">A streamlined 5-step approach that ensures quality delivery from concept to launch.</p>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-9 left-[calc(10%+36px)] right-[calc(10%+36px)] h-px bg-gradient-to-r from-[#e85e1a]/30 via-[#0d2461]/30 to-[#e85e1a]/30"></div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { n: "01", t: "Consultation", d: "We discuss your goals, requirements, and expectations in detail.", icon: "💬" },
                { n: "02", t: "Planning", d: "We craft a strategic roadmap tailored to your specific project.", icon: "📋" },
                { n: "03", t: "Development", d: "Our team designs and builds your solution using modern technology.", icon: "⚙️" },
                { n: "04", t: "Testing", d: "Rigorous QA ensures quality, security, and peak performance.", icon: "🔍" },
                { n: "05", t: "Launch", d: "We deploy your solution and provide ongoing support and updates.", icon: "🚀" },
              ].map((step, idx) => (
                <FadeIn key={idx} delay={idx * 90}>
                  <div className="text-center group cursor-default">
                    <div className="relative mx-auto w-[72px] h-[72px] mb-5">
                      <div className="w-full h-full rounded-2xl bg-[#f0f2f8] border-2 border-[#dde2ef] group-hover:border-[#e85e1a] group-hover:bg-[#e85e1a] flex items-center justify-center transition-all duration-300 relative z-10">
                        <span className="font-extrabold text-[#0d2461] group-hover:text-white text-lg transition-colors duration-300">{step.n}</span>
                      </div>
                      <div className="absolute inset-0 rounded-2xl bg-[#e85e1a] opacity-0 group-hover:opacity-20 blur-lg transition-opacity"></div>
                    </div>
                    <h4 className="font-extrabold text-[#0d2461] text-sm mb-2">{step.t}</h4>
                    <p className="text-[12px] text-[#4a5568] leading-relaxed px-1">{step.d}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section className="py-24 bg-[#07163a] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">Client Reviews</span>
              <h2 className="section-title !text-white">What Our <span>Clients</span> Say</h2>
              <p className="section-sub !text-white/45 mx-auto">Real feedback from businesses we&apos;ve helped grow and transform.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 90}>
                <div className="glass-dark p-7 hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                  <div className="text-[#e85e1a] text-sm mb-4 tracking-wider">★★★★★</div>
                  <p className="text-white/65 text-[14.5px] leading-relaxed italic flex-1">&quot;{t.text}&quot;</p>
                  <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/8">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e85e1a] to-[#c44c0e] flex items-center justify-center font-bold text-white text-xs shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{t.name}</div>
                      <div className="text-white/35 text-[11px]">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ─────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#e85e1a] to-[#c44c0e]"></div>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23fff'/%3E%3C/svg%3E")` }}
        ></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[12px] text-white font-semibold tracking-wide">Limited spots available this month</span>
            </div>
            <h2 className="font-extrabold text-white mb-4" style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}>
              Ready to Build Something Amazing?
            </h2>
            <p className="text-[17px] text-white/80 mb-8 max-w-[540px] mx-auto leading-relaxed">
              Let&apos;s turn your vision into reality , fast, affordable, and built to grow with you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-white text-[#e85e1a] px-8 py-4 rounded-xl font-bold text-[15px] hover:-translate-y-0.5 hover:shadow-2xl transition-all no-underline"
              >
                Get a Free Consultation
              </Link>
              <a
                href="https://wa.me/260969679663"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-[15px] hover:-translate-y-0.5 hover:bg-white/20 transition-all no-underline"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
