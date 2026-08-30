import Link from "next/link";
import { BrandLogo } from "@/components/logo";
import { company, navigation, products } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="Modern Day Sports LLC home">
            <BrandLogo size="footer" />
          </Link>
          <p className="muted footer-description">{company.footerBlurb}</p>
          <p className="footer-note">
            Modern Day Sports LLC is the company behind the products shown on this site.
          </p>
        </div>
        <div>
          <p className="footer-heading">Company</p>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <p className="footer-heading">Products</p>
          {products.map((product) => (
            <a
              key={product.slug}
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {product.name}
            </a>
          ))}
        </div>
        <div>
          <p className="footer-heading">Legal</p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 {company.legalName}. All rights reserved.</span>
        <span>{company.legalName}</span>
      </div>
    </footer>
  );
}
