"use client";
import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import Link from 'next/link';

const contactInfo = [
  {
    icon: "📱",
    label: "WhatsApp",
    values: ["+260 969 679 663", "+260 970 783 035"],
    href: "https://wa.me/260969679663",
  },
  {
    icon: "✉️",
    label: "Email",
    values: ["zaitechinnovation@gmail.com"],
    href: "mailto:zaitechinnovation@gmail.com",
  },
  {
    icon: "📘",
    label: "Facebook",
    values: ["Zaitech Innovation"],
    href: "#",
  },
  {
    icon: "📸",
    label: "Instagram",
    values: ["@zaitech_innovation"],
    href: "#",
  },
  {
    icon: "📍",
    label: "Location",
    values: ["Lusaka, Zambia"],
    href: null,
  },
];

const services = [
  "Website Design & Development",
  "Custom Software Development",
  "Mobile App Development",
  "Digital Marketing",
  "Branding & Graphic Design",
  "IT Support & Networking",
  "Other",
];

const budgets = [
  "Under K5,000",
  "K5,000 – K15,000",
  "K15,000 – K50,000",
  "K50,000+",
  "Not sure yet",
];

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', budget: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  return (
    <main>
      {/* Header */}
      <section className="pt-[100px] pb-20 bg-gradient-to-br from-[#07163a] via-[#0d2461] to-[#070f28] relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="glow-orb w-[500px] h-[500px] bg-[#e85e1a] opacity-[0.07] -bottom-[100px] right-[-80px]"></div>
        <div className="glow-orb w-[350px] h-[350px] bg-blue-500 opacity-[0.05] top-[-60px] left-[-60px]"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <span className="section-tag">Get In Touch</span>
            <h1 className="section-title !text-white mt-2" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
              Let&apos;s Build Something <span>Amazing</span>
            </h1>
            <p className="section-sub !text-white/55 mx-auto mt-4">
              Tell us about your project. We&apos;ll get back to you within 24 hours with a plan and a quote.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact body */}
      <section className="py-20 bg-[#f0f2f8] relative">
        <div className="dot-grid-light absolute inset-0"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h3 className="font-extrabold text-[#0d2461] text-[22px] mb-6">Contact Information</h3>
                <div className="space-y-3 mb-8">
                  {contactInfo.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-4 p-4 bg-white rounded-xl border border-[#dde2ef] hover:border-[#e85e1a]/30 hover:shadow-md transition-all group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#f0f2f8] border border-[#dde2ef] flex items-center justify-center text-xl shrink-0 group-hover:bg-[#e85e1a]/10 group-hover:border-[#e85e1a]/20 transition-all">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-[11px] text-[#4a5568] mb-1 uppercase tracking-wider font-semibold">{item.label}</div>
                        {item.values.map((v, vi) =>
                          item.href ? (
                            <a key={vi} href={item.href} className="block font-semibold text-[#0d2461] text-[14px] hover:text-[#e85e1a] transition-colors no-underline">
                              {v}
                            </a>
                          ) : (
                            <div key={vi} className="font-semibold text-[#0d2461] text-[14px]">{v}</div>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Office hours */}
                <div className="bg-[#0d2461] rounded-2xl p-6 text-white">
                  <h4 className="font-extrabold text-[17px] mb-4">Office Hours</h4>
                  <div className="space-y-2 text-sm">
                    {[
                      { d: "Monday – Friday", h: "8:00 AM – 6:00 PM" },
                      { d: "Saturday", h: "9:00 AM – 2:00 PM" },
                      { d: "Sunday", h: "Closed" },
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between">
                        <span className="text-white/50">{row.d}</span>
                        <span className={row.h === "Closed" ? "text-white/30" : "text-white font-medium"}>{row.h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 text-[12.5px] text-white/45 leading-relaxed">
                    WhatsApp support available 24/7 for urgent project matters.
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <FadeIn delay={100}>
                {submitted ? (
                  <div className="bg-white rounded-2xl border border-[#dde2ef] p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
                    <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center text-4xl mb-5">
                      ✅
                    </div>
                    <h3 className="font-extrabold text-[#0d2461] text-[24px] mb-3">Message Sent!</h3>
                    <p className="text-[#4a5568] text-[15px] leading-relaxed max-w-[380px] mb-6">
                      Thanks for reaching out. We&apos;ll review your project details and respond within 24 hours.
                    </p>
                    <Link href="/services" className="text-[#e85e1a] font-semibold text-sm hover:underline no-underline">
                      Explore our services →
                    </Link>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-[#4a5568] text-sm hover:text-[#0d2461] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#dde2ef] p-8">
                    <h3 className="font-extrabold text-[#0d2461] text-[22px] mb-6">Send Us a Message</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Full Name *</label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          required
                          className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm transition-all"
                          onChange={(e) => update('name', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Email Address *</label>
                        <input
                          type="email"
                          placeholder="you@email.com"
                          required
                          className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm transition-all"
                          onChange={(e) => update('email', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          placeholder="+260 ..."
                          className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm transition-all"
                          onChange={(e) => update('phone', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Budget Range</label>
                        <select
                          className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm bg-white cursor-pointer text-[#4a5568] transition-all"
                          onChange={(e) => update('budget', e.target.value)}
                        >
                          <option value="">Select budget...</option>
                          {budgets.map((b) => <option key={b}>{b}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Service Needed</label>
                      <select
                        className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm bg-white cursor-pointer text-[#4a5568] transition-all"
                        onChange={(e) => update('service', e.target.value)}
                      >
                        <option value="">Select a service...</option>
                        {services.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5 mb-6">
                      <label className="text-[11px] font-bold text-[#1a2340] uppercase tracking-wider">Project Details *</label>
                      <textarea
                        placeholder="Tell us about your project , what you need, your timeline, and any specific requirements..."
                        required
                        className="p-3.5 rounded-xl border border-[#dde2ef] outline-none focus:border-[#0d2461] focus:ring-2 focus:ring-[#0d2461]/10 text-sm min-h-[130px] resize-y transition-all"
                        onChange={(e) => update('message', e.target.value)}
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white rounded-xl font-extrabold text-[15px] hover:shadow-xl hover:shadow-[#e85e1a]/25 hover:-translate-y-0.5 transition-all"
                    >
                      Send Message →
                    </button>
                    <p className="text-center text-[12px] text-[#4a5568] mt-4">
                      We respond within 24 hours. No spam, ever.
                    </p>
                  </form>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-16 bg-[#07163a] text-center relative overflow-hidden">
        <div className="dot-grid absolute inset-0"></div>
        <div className="max-w-[600px] mx-auto px-6 relative z-10">
          <FadeIn>
            <p className="text-white/50 text-sm mb-3">Prefer to chat directly?</p>
            <a
              href="https://wa.me/260969679663"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-[15px] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-500/25 transition-all no-underline"
            >
              <span className="text-xl">💬</span>
              Chat on WhatsApp Now
            </a>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
