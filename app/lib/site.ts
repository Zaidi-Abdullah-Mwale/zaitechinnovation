// Business facts used across the site. Everything here appears on Zaitech's
// own published material (company profile, social banners, existing site).
// Keep this the single source of truth — pages should import from here.

export const SITE_URL = "https://www.zaitechinnovation.com";
export const SITE_NAME = "Zaitech Innovation";
export const SITE_DESCRIPTION =
  "Zaitech Innovation is a design and technology studio in Lusaka, Zambia. We build websites, custom software, mobile apps and brand identities for businesses.";

export const contact = {
  email: "zaitechinnovation@gmail.com",
  phones: [
    { display: "+260 969 679 663", e164: "+260969679663" },
    { display: "+260 970 783 035", e164: "+260970783035" },
  ],
  whatsapp: "260969679663",
  location: "Lusaka, Zambia",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Handles are taken from Zaitech's own social banner artwork.
// TODO(content): confirm the exact Facebook page URL — the banner only shows
// the page name "Zaitech Innovation".
export const socials = [
  { name: "Facebook", href: "https://facebook.com/zaitechinnovation" },
  { name: "Instagram", href: "https://instagram.com/zaitech_innovation" },
  { name: "WhatsApp", href: whatsappLink() },
] as const;

export const mainNav = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Our Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;
