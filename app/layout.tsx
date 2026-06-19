import type { Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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

export const metadata = {
  title: "Zaitech Innovation | Creative Design. Digital Growth.",
  description: "We help businesses grow through innovative technology, modern websites, and IT solutions.",
  keywords: "SaaS, innovation, digital growth, web development, IT solutions",
  authors: [{ name: "Zaitech Innovation" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${dmSans.variable} font-body antialiased`}>
        <Navbar />
        <main>{children}</main> {/* Added semantic main tag */}
        <Footer />
      </body>
    </html>
  );
}