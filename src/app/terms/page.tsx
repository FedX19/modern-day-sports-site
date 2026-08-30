import type { Metadata } from "next";
import { company, contactEmail, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${company.legalName} corporate website.`,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use | Modern Day Sports",
    url: `${siteUrl}/terms`,
  },
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1>Terms of Use</h1>
          <p className="lead">
            These terms govern use of the {company.legalName} corporate website at{" "}
            modern-day-sports.com.
          </p>
          <p className="muted legal-effective">Last updated: August 2026</p>
        </div>
      </section>

      <section className="section" style={{ borderTop: 0, paddingTop: 12 }}>
        <div className="container legal-content">
          <div className="legal-block">
            <h2>Website purpose</h2>
            <p>
              This website provides information about {company.legalName} and the sports
              technology products associated with the company. It is an informational corporate
              website. It is not a product application, marketplace, or member portal.
            </p>
          </div>

          <div className="legal-block">
            <h2>Acceptance</h2>
            <p>
              By using this website, you agree to these Terms of Use. If you do not agree, do
              not use the website.
            </p>
          </div>

          <div className="legal-block">
            <h2>Informational content</h2>
            <p>
              Content on this website is provided for general information. We try to keep it
              accurate, but it may be incomplete or change as products evolve. Product-specific
              features, pricing, availability, and policies are described on the relevant
              product websites.
            </p>
          </div>

          <div className="legal-block">
            <h2>Intellectual property</h2>
            <p>
              The Modern Day Sports name, logo, and the content on this website are owned by{" "}
              {company.legalName} or used with permission. You may not copy, modify, or use the
              company’s names, logos, or site content for commercial purposes without prior
              written permission.
            </p>
            <p>
              UniteHQ, Modern Day Coach, and other product names and logos remain the marks of
              their respective owners and are shown here to identify products associated with
              the company.
            </p>
          </div>

          <div className="legal-block">
            <h2>External product links</h2>
            <p>
              This website links to independent product websites, including app.unite-hq.com and
              modern-day-coach.com. Those sites have their own terms, privacy policies, and
              operating practices. {company.legalName} is not responsible for the content or
              operation of third-party sites except as stated in the terms of those products.
            </p>
          </div>

          <div className="legal-block">
            <h2>Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the website in a way that is unlawful or harmful</li>
              <li>Attempt to disrupt, probe, or gain unauthorized access to the website</li>
              <li>Scrape or copy the site in a way that imposes an unreasonable load</li>
              <li>Misrepresent an affiliation with {company.legalName}</li>
            </ul>
          </div>

          <div className="legal-block">
            <h2>Disclaimers</h2>
            <p>
              The website is provided “as is” and “as available.” To the fullest extent
              permitted by law, {company.legalName} disclaims warranties of merchantability,
              fitness for a particular purpose, and non-infringement. We do not warrant that
              the site will be uninterrupted, error-free, or free of harmful components.
            </p>
          </div>

          <div className="legal-block">
            <h2>Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, {company.legalName} will not be liable
              for any indirect, incidental, special, consequential, or punitive damages, or any
              loss of profits, data, or goodwill, arising from your use of this website.
            </p>
            <p>
              Nothing in these terms limits liability that cannot be limited under applicable
              law.
            </p>
          </div>

          <div className="legal-block">
            <h2>Changes</h2>
            <p>
              We may update these Terms of Use from time to time. The “Last updated” date will
              change when we do. Continued use of the website after an update constitutes
              acceptance of the revised terms.
            </p>
          </div>

          <div className="legal-block">
            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of the United States and the jurisdiction in
              which {company.legalName} is organized, without regard to conflict-of-law rules.
              If a dispute cannot be resolved informally, it will be handled in a court of
              competent jurisdiction.
            </p>
          </div>

          <div className="legal-block">
            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent to {company.legalName} at{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
