import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <p className="lead">The page you requested does not exist on this website.</p>
        <div className="button-row">
          <Link className="button" href="/">
            Back to home
          </Link>
          <Link className="button button-secondary" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
