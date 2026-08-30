import type { Metadata } from "next";
import Image from "next/image";
import { products, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Modern Day Sports develops and operates focused technology products for the sports ecosystem, including UniteHQ and Modern Day Coach.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | Modern Day Sports",
    url: `${siteUrl}/products`,
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Products</p>
          <h1>Technology for the sports ecosystem.</h1>
          <p className="lead">
            Modern Day Sports develops and operates focused products serving different areas of
            sports. Each product has its own website, audience, and job to do.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderTop: 0, paddingTop: 12 }}>
        <div className="container product-detail">
          {products.map((product) => (
            <article className="product-detail-card" key={product.slug}>
              <div>
                <p className="product-status">{product.status}</p>
                <p className="eyebrow">{product.category}</p>
                <h2 style={{ margin: "8px 0 14px", fontSize: "var(--text-heading)" }}>
                  {product.name}
                </h2>
                <p className="muted" style={{ margin: 0, lineHeight: 1.65, maxWidth: "58ch" }}>
                  {product.description}
                </p>
                <p className="eyebrow" style={{ marginTop: 22, marginBottom: 8 }}>
                  Who it serves
                </p>
                <ul className="serve-list">
                  {product.serves.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="product-aside">
                <Image
                  src={product.logo.src}
                  alt={product.logo.alt}
                  width={product.logo.width}
                  height={product.logo.height}
                  className={`product-logo product-logo-${product.slug}`}
                />
                <p className="muted" style={{ margin: 0, fontSize: "var(--text-small)" }}>
                  Website
                </p>
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-email"
                  style={{ margin: 0 }}
                >
                  {product.href.replace("https://", "")}
                </a>
                <a
                  className="button"
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {product.cta}
                </a>
              </div>
            </article>
          ))}

          <div className="future-band">
            <p className="product-status product-status-quiet">In development</p>
            <h2>Future products</h2>
            <p>
              Additional sports technology products are in development. They will be listed here
              when they are ready to share.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
