import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { contact } from "../lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the Zaitech Innovation website.",
  alternates: { canonical: "/terms" },
};

// TODO(legal): have these reviewed before relying on them. Project-specific
// terms (payment, scope, ownership) belong in each client's written agreement.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="27 October 2026">
      <p>
        These terms apply to your use of zaitechinnovation.com. By using the site, you agree to
        them.
      </p>

      <h2>Information on this site</h2>
      <p>
        We try to keep the information here accurate and up to date, but it is provided for general
        information only. Nothing on this site is a binding offer or quotation.
      </p>

      <h2>Project work</h2>
      <p>
        Any work we do for you is governed by the written proposal or agreement we send you, which
        sets out the scope, timeline, cost and ownership of what we deliver. If that agreement
        conflicts with these terms, the agreement applies.
      </p>

      <h2>Our portfolio</h2>
      <p>
        Projects shown on this site are published with our clients&apos; knowledge. Client names,
        logos and brand assets belong to their owners and may not be reused without their
        permission.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The design, text and code of this website belong to Zaitech Innovation unless stated
        otherwise. Please don&apos;t copy them without asking.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to services such as WhatsApp, Facebook and Instagram. We aren&apos;t responsible for
        the content or privacy practices of those sites.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, we are not liable for any loss arising from your use of this
        website.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
