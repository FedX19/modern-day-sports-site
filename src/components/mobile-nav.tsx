import Link from "next/link";
import { navigation } from "@/content/site";

export function MobileNav() {
  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="mobile-nav-toggle"
        popoverTarget="mobile-nav-panel"
        popoverTargetAction="toggle"
        aria-controls="mobile-nav-panel"
        aria-haspopup="dialog"
        aria-label="Open menu"
      >
        <span />
        <span />
        <span />
      </button>

      <div id="mobile-nav-panel" popover="auto" className="mobile-nav-panel" role="dialog" aria-label="Menu">
        <button
          type="button"
          className="mobile-nav-close"
          popoverTarget="mobile-nav-panel"
          popoverTargetAction="hide"
          aria-label="Close menu"
        >
          <span />
          <span />
        </button>
        <nav className="mobile-nav-links" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-nav-actions">
          <Link className="button" href="/products">
            Explore Our Products
          </Link>
        </div>
      </div>
    </div>
  );
}
