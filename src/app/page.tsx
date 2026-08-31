import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/logo";
import { company, contactEmail, principles, products, stages } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{company.legalName}</p>
            <h1>Building the technology behind better sports experiences.</h1>
            <p>
              Modern Day Sports develops and operates technology products that help sports
              organizations, coaches, athletes, and families work better together.
            </p>
            <div className="button-row">
              <Link className="button" href="/products">
                Explore Our Products
              </Link>
              <Link className="button button-secondary" href="/about">
                About Modern Day Sports
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-grid-lines" aria-hidden="true" />
            <div className="hero-visual-inner">
              <BrandLogo size="hero" />
              <div className="hero-rule" aria-hidden="true" />
              <div className="hero-nodes">
                {products.map((product) => (
                  <a
                    key={product.slug}
                    className={`hero-node hero-node-${product.slug}`}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.name} website`}
                  >
                    <Image
                      src={product.logo.src}
                      alt={product.logo.alt}
                      width={product.logo.width}
                      height={product.logo.height}
                      className={`hero-node-logo hero-node-logo-${product.slug}`}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="what-we-build">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What we build</p>
            <h2 id="what-we-build">Technology built around the way sports actually work.</h2>
            <p>
              Sports organizations often piece together communication, player development,
              planning, information, and administration across disconnected tools. Modern Day
              Sports builds focused technology products designed around real sports workflows.
            </p>
          </div>
          <div className="principle-grid">
            {principles.map((item) => (
              <article className="principle-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="our-products">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Our products</p>
            <h2 id="our-products">A growing sports technology portfolio.</h2>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <div className="product-logo-wrap">
                  <Image
                    src={product.logo.src}
                    alt={product.logo.alt}
                    width={product.logo.width}
                    height={product.logo.height}
                    className={`product-logo product-logo-${product.slug}`}
                  />
                </div>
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
            <article className="product-card product-card-future">
              <p className="product-status product-status-quiet">In development</p>
              <h3>{`What's Next`}</h3>
              <p>
                Modern Day Sports continues to develop focused technology products for the
                sports ecosystem.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-we-think">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">How we think</p>
            <h2 id="how-we-think">Sports experience first. Technology second.</h2>
            <p>
              Modern Day Sports builds technology around actual sports problems and workflows
              rather than adding software simply for the sake of software.
            </p>
          </div>
          <div className="stage-grid">
            {stages.map((stage) => (
              <article className="stage" key={stage.number}>
                <p className="stage-number">{stage.number}</p>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="ecosystem">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Company and products</p>
            <h2 id="ecosystem">The company behind the portfolio.</h2>
            <p>
              {company.legalName} serves as the company behind its sports technology products.
              UniteHQ and Modern Day Coach are part of that portfolio.
            </p>
          </div>
          <div className="ecosystem">
            <div className="eco-parent">
              <p className="eyebrow">Parent company</p>
              <h3>{company.legalName}</h3>
              <p>Technology & products</p>
            </div>
            <div className="eco-stem" aria-hidden="true" />
            <div className="eco-branch" aria-hidden="true" />
            <div className="eco-children">
              {products.map((product) => (
                <a
                  className="eco-child"
                  key={product.slug}
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={product.logo.src}
                    alt=""
                    width={product.logo.width}
                    height={product.logo.height}
                    className={`product-logo product-logo-${product.slug}`}
                  />
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                  <span className="card-link">
                    {product.href.replace("https://", "")} →
                  </span>
                </a>
              ))}
            </div>
            <p className="eco-note">
              Modern Day Sports LLC is the company behind UniteHQ, Modern Day Coach, and
              additional sports technology products in development.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-home">
        <div className="container split">
          <div>
            <p className="eyebrow">About Modern Day Sports</p>
            <h2 className="statement" id="about-home">
              Built at the intersection of sports and technology.
            </h2>
          </div>
          <div className="rich-text">
            <p>
              {company.legalName} develops and operates technology products focused on improving
              how people participate in, manage, teach, and experience sports.
            </p>
            <p>
              The company serves as the home for a growing portfolio of sports technology
              products, including UniteHQ and Modern Day Coach.
            </p>
            <div className="button-row" style={{ marginTop: 20 }}>
              <Link className="button button-secondary" href="/about">
                More about the company
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="contact-home">
        <div className="container split">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="statement" id="contact-home">
              Get in touch.
            </h2>
            <p className="muted" style={{ maxWidth: "42ch", lineHeight: 1.65 }}>
              For product, partnership, developer, or business inquiries, contact Modern Day
              Sports.
            </p>
          </div>
          <div className="contact-panel">
            <h3>{company.legalName}</h3>
            <p className="muted" style={{ margin: 0 }}>
              Business and product inquiries
            </p>
            <a className="contact-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            <div className="button-row">
              <a className="button" href={`mailto:${contactEmail}`}>
                Email Modern Day Sports
              </a>
              <Link className="button button-secondary" href="/contact">
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
