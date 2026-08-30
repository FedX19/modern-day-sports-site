import type { Metadata } from "next";
import Link from "next/link";
import { company, products, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Modern Day Sports LLC develops and operates sports technology products, including UniteHQ and Modern Day Coach.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Modern Day Sports",
    url: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{company.legalName}</p>
          <h1>We build technology for sports.</h1>
          <p className="lead">
            {company.legalName} develops and operates technology products focused on improving
            how people participate in, manage, teach, and experience sports.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderTop: 0, paddingTop: 12 }}>
        <div className="container about-grid">
          <article className="about-card">
            <p className="eyebrow">What we do</p>
            <h2>Build and operate sports technology.</h2>
            <p>
              The company creates focused software products for sports organizations, coaches,
              athletes, and families, then continues to operate and improve those products over
              time.
            </p>
          </article>
          <article className="about-card">
            <p className="eyebrow">How we build</p>
            <h2>Real workflows. Simple systems. Ongoing improvement.</h2>
            <p>
              Work starts with the environment as it actually exists. The goal is the simplest
              useful system, then steady improvement based on how people use it.
            </p>
          </article>
          <article className="about-card">
            <p className="eyebrow">Our products</p>
            <h2>A portfolio, not a single app.</h2>
            <p>
              UniteHQ and Modern Day Coach are current products in the Modern Day Sports
              portfolio. Additional products are in development.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">The portfolio</p>
            <h2>Products associated with {company.legalName}.</h2>
          </div>
          <div className="principle-grid">
            {products.map((product) => (
              <article className="principle-card" key={product.slug}>
                <p className="eyebrow">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <a
                  className="card-link"
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {product.cta} →
                </a>
              </article>
            ))}
            <article className="principle-card">
              <p className="eyebrow">In development</p>
              <h3>{`What's next`}</h3>
              <p>
                Modern Day Sports continues to develop focused technology products for the
                sports ecosystem.
              </p>
            </article>
          </div>
          <div className="button-row">
            <Link className="button" href="/products">
              View products
            </Link>
            <Link className="button button-secondary" href="/contact">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
