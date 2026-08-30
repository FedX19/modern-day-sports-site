import type { Metadata } from "next";
import { company, contactEmail, products, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${company.legalName} for product, partnership, developer, or business inquiries.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Modern Day Sports",
    url: `${siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Get in touch.</h1>
          <p className="lead">
            For product, partnership, developer, or business inquiries, email Modern Day
            Sports. This is the public contact method for {company.legalName}.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderTop: 0, paddingTop: 12 }}>
        <div className="container contact-stack">
          <div className="contact-row">
            <span>Company</span>
            <strong>{company.legalName}</strong>
          </div>
          <div className="contact-row">
            <span>Business and product inquiries</span>
            <a className="contact-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            <div className="button-row" style={{ marginTop: 12 }}>
              <a className="button" href={`mailto:${contactEmail}`}>
                Email {contactEmail}
              </a>
            </div>
          </div>
          <div className="contact-row">
            <span>Product websites</span>
            {products.map((product) => (
              <a
                key={product.slug}
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link"
                style={{ marginTop: 4 }}
              >
                {product.name} →
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
