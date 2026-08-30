import type { Metadata } from "next";
import { company, contactEmail, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${company.legalName} collects, uses, and protects information on the corporate website at modern-day-sports.com.`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Modern Day Sports",
    url: `${siteUrl}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1>Privacy Policy</h1>
          <p className="lead">
            This policy describes how {company.legalName} handles information on the corporate
            website at modern-day-sports.com.
          </p>
          <p className="muted legal-effective">Last updated: August 2026</p>
        </div>
      </section>

      <section className="section" style={{ borderTop: 0, paddingTop: 12 }}>
        <div className="container legal-content">
          <div className="legal-block">
            <h2>Scope</h2>
            <p>
              This Privacy Policy applies to the Modern Day Sports corporate website at{" "}
              {siteUrl} and related pages on this domain. It does not cover product
              applications or websites operated under other domains, including UniteHQ and
              Modern Day Coach. Those products have their own privacy policies.
            </p>
          </div>

          <div className="legal-block">
            <h2>Information you provide</h2>
            <p>
              This website does not require an account and does not include a contact form. If
              you email {company.legalName} at{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>, we receive the information
              you include in that message, such as your name, email address, organization, and
              the content of your inquiry.
            </p>
            <p>
              We use that information to respond to your message and to keep a record of the
              correspondence as needed for ordinary business operations.
            </p>
          </div>

          <div className="legal-block">
            <h2>Technical information</h2>
            <p>
              Like most websites, this site is served by a hosting provider that may
              automatically receive basic technical information such as IP address, browser
              type, device type, referring URL, and request timestamps. This information is
              used to operate, secure, and diagnose the website.
            </p>
          </div>

          <div className="legal-block">
            <h2>Cookies and analytics</h2>
            <p>
              This corporate website does not use advertising cookies, marketing pixels, or a
              third-party analytics product. The hosting provider may set cookies that are
              strictly necessary to operate or secure the site.
            </p>
            <p>
              If analytics, additional cookies, or other tracking tools are added later, this
              policy will be updated to describe them.
            </p>
          </div>

          <div className="legal-block">
            <h2>Third-party services</h2>
            <p>This website currently relies on:</p>
            <ul>
              <li>Vercel, for hosting and content delivery</li>
            </ul>
            <p>
              Those providers process technical information as needed to deliver the site.
              Their handling of data is governed by their own terms and privacy policies.
            </p>
          </div>

          <div className="legal-block">
            <h2>External links</h2>
            <p>
              This website links to product websites, including app.unite-hq.com and
              modern-day-coach.com. Those sites are operated separately. If you follow an
              external link, the privacy practices of that site apply.
            </p>
          </div>

          <div className="legal-block">
            <h2>How information is used</h2>
            <p>Information collected through this website is used to:</p>
            <ul>
              <li>Respond to inquiries sent by email</li>
              <li>Operate, maintain, and secure the website</li>
              <li>Meet legal or administrative obligations if they arise</li>
            </ul>
            <p>
              We do not sell personal information collected through this corporate website.
            </p>
          </div>

          <div className="legal-block">
            <h2>Data security</h2>
            <p>
              We use reasonable administrative and technical measures appropriate for a public
              corporate website, including HTTPS. No method of transmission or storage is
              completely secure.
            </p>
          </div>

          <div className="legal-block">
            <h2>Children</h2>
            <p>
              This corporate website is intended for adults seeking information about{" "}
              {company.legalName} and its products. It is not directed at children, and we do
              not knowingly collect personal information from children through this website.
            </p>
          </div>

          <div className="legal-block">
            <h2>Changes</h2>
            <p>
              We may update this Privacy Policy from time to time. The “Last updated” date at
              the top of this page will change when we do. Continued use of the website after
              an update constitutes acceptance of the revised policy.
            </p>
          </div>

          <div className="legal-block">
            <h2>Contact</h2>
            <p>
              For privacy questions about this corporate website, contact {company.legalName} at{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
