import Link from "next/link";
import { BrandLogo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { navigation } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand" href="/" aria-label="Modern Day Sports LLC home">
          <BrandLogo />
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="button button-small" href="/products">
            Explore Our Products
          </Link>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
