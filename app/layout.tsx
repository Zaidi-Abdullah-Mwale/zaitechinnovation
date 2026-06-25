import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./lib/seo";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"], // Added 500, 600 for more flexibility
  variable: "--font-head",
  display: "swap", // Better performance
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Added 700 for bold emphasis
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zaitech Innovation | Creative Design. Digital Growth.",
    template: "%s | Zaitech Innovation",
  },
  description: SITE_DESCRIPTION,
  keywords: "SaaS, innovation, digital growth, web development, IT solutions, Zambia",
  authors: [{ name: "Zaitech Innovation" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZM",
    url: "/",
    siteName: SITE_NAME,
    title: "Zaitech Innovation | Creative Design. Digital Growth.",
    description: SITE_DESCRIPTION,
    images: [{ url: "/hero-bg.jpg", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaitech Innovation | Creative Design. Digital Growth.",
    description: SITE_DESCRIPTION,
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo1.jpeg`,
  description: SITE_DESCRIPTION,
  telephone: "+260969679663",
  email: "zaitechinnovation@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lusaka",
    addressCountry: "ZM",
  },
  sameAs: ["https://wa.me/260969679663"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${dmSans.variable} font-body antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Navbar />
        <main>{children}</main> {/* Added semantic main tag */}
        <Footer />
      </body>
    </html>
  );
}