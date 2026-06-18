"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        isScrolled
          ? 'bg-[#07163a]/95 backdrop-blur-xl shadow-2xl shadow-black/20 border-b border-white/5'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 no-underline group">
            <div className="relative">
              <img 
                src="/logo4.png"
                alt="ZAITECH Logo"
                className="w-30 h-20 object-contain rounded-xl shadow-lg group-hover:shadow-[#e85e1a]/40 transition-all"
              />
              <div className="absolute -inset-1 bg-[#e85e1a] rounded-xl opacity-0 group-hover:opacity-20 blur-md transition-opacity"></div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`relative px-4 py-2 text-[13.5px] font-medium rounded-lg transition-all no-underline ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#e85e1a] rounded-full"></span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="relative bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all hover:shadow-lg hover:shadow-[#e85e1a]/30 hover:-translate-y-0.5 no-underline"
            >
              Get a Quote
            </Link>
          </div>

          <button
            className="lg:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-[1.5px] bg-white transition-all duration-300 block ${isMenuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`}></span>
            <span className={`w-5 h-[1.5px] bg-white transition-all duration-300 block ${isMenuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
            <span className={`w-5 h-[1.5px] bg-white transition-all duration-300 block ${isMenuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[999] lg:hidden transition-all duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        ></div>
        <div className={`absolute top-0 right-0 bottom-0 w-[280px] bg-[#07163a] border-l border-white/10 flex flex-col p-6 transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-between items-center mb-8">
            <span className="font-extrabold text-white text-lg">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-white/50 hover:text-white text-3xl leading-none">&times;</button>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 px-4 rounded-lg text-base font-medium mb-1 transition-all no-underline ${
                pathname === link.href
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-auto">
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center py-3.5 bg-gradient-to-r from-[#e85e1a] to-[#c44c0e] text-white rounded-lg font-semibold no-underline"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
