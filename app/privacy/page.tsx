import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { contact } from "../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zaitech Innovation collects, uses and protects the information you share with us.",
  alternates: { canonical: "/privacy" },
};

// TODO(legal): have this reviewed against the Zambian Data Protection Act, 2021
// before relying on it.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="27 October 2026">
      <p>
        This policy explains what information Zaitech Innovation (&ldquo;we&rdquo;) collects through
        this website and how we use it.
      </p>

      <h2>What we collect</h2>
      <p>When you send an inquiry through our form, we receive:</p>
      <ul>
        <li>your name and email address;</li>
        <li>your phone number and budget range, if you choose to provide them;</li>
        <li>the service you&apos;re interested in and your project description.</li>
      </ul>
      <p>
        If you contact us by email or WhatsApp, we receive whatever you include in that message.
        Our hosting provider may also keep standard technical logs, such as IP addresses, for
        security and reliability.
      </p>

      <h2>How we use it</h2>
      <p>
        We use your details only to reply to your inquiry, discuss a potential project and, if you
        become a client, deliver and support that project. We do not sell your information or add
        you to marketing lists without your permission.
      </p>

      <h2>Who we share it with</h2>
      <p>
        Form submissions are delivered to our inbox through an email service provider. We share
        information with other service providers only where needed to run our business, and never
        for their own marketing.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiry emails for as long as they&apos;re useful for the conversation or project,
        and delete them on request unless we need them for legal or accounting reasons.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to show you, correct or delete the information we hold about you. Email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> and we&apos;ll respond as soon as we can.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we&apos;ll update the date at the top of this page.</p>
    </LegalPage>
  );
}
