import type { Metadata } from 'next';
import ContactClient from './ContactClient';

const description = "Get in touch with Zaitech Innovation. Tell us about your project and we'll get back to you within 24 hours with a plan and a quote.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Us | Zaitech Innovation", description },
};

export default function ContactPage() {
  return <ContactClient />;
}
