import Link from 'next/link';

const services = [
  "Web Development",
  "Custom Software",
  "Mobile Apps",
  "Digital Marketing",
  "Branding & Design",
  "IT Support",
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  { label: "f", href: "#" },
  { label: "in", href: "#" },
  { label: "w", href: "https://wa.me/260969679663" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050e24] border-t border-white/5 pt-16 pb-6">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-5 no-underline">
              <div className="w-9 h-9 bg-gradient-to-br from-[#e85e1a] to-[#c44c0e] rounded-lg flex items-center justify-center text-white font-extrabold text-sm">ZI</div>
              <div>
                <div className="font-extrabold text-white text-lg leading-none">ZAITECH</div>
                <div className="text-[9px] font-medium text-white/30 tracking-[0.2em] uppercase">Innovation</div>
              </div>
            </Link>
            <p className="text-sm text-white/35 leading-relaxed mb-6">
              Creative Designs. Smart Solutions. Real Results. Empowering businesses across Zambia.
            </p>
            <div className="flex gap-2">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-[#e85e1a] hover:border-[#e85e1a] hover:text-white transition-all text-xs font-bold uppercase no-underline"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-extrabold text-xs text-white tracking-[0.15em] uppercase mb-5">Services</h4>
            <div className="flex flex-col gap-2.5">
              {services.map((l) => (
                <Link key={l} href="/services" className="text-sm text-white/35 hover:text-[#e85e1a] transition-colors no-underline">
                  {l}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-extrabold text-xs text-white tracking-[0.15em] uppercase mb-5">Company</h4>
            <div className="flex flex-col gap-2.5">
              {company.map((l) => (
                <Link key={l.name} href={l.href} className="text-sm text-white/35 hover:text-[#e85e1a] transition-colors no-underline">
                  {l.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-extrabold text-xs text-white tracking-[0.15em] uppercase mb-5">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-white/35">
              <a href="https://wa.me/260969679663" className="hover:text-[#e85e1a] transition-colors no-underline">+260 969 679 663</a>
              <a href="https://wa.me/260970783035" className="hover:text-[#e85e1a] transition-colors no-underline">+260 970 783 035</a>
              <a href="mailto:zaitechinnovation@gmail.com" className="hover:text-[#e85e1a] transition-colors no-underline">zaitechinnovation@gmail.com</a>
              <p>Lusaka, Zambia</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between items-center pt-6 gap-4">
          <p className="text-[12px] text-white/20">© 2025 Zaitech Innovation. All rights reserved.</p>
          <p className="text-[12px] text-white/20">Built with <span className="text-[#e85e1a]">♥</span> in Lusaka, Zambia</p>
        </div>
      </div>
    </footer>
  );
}
