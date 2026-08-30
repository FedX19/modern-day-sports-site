import { company, products, siteUrl } from "@/content/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    url: siteUrl,
    description: company.description,
    email: company.contactEmail,
    logo: `${siteUrl}/brand/mds-logo.png`,
    sameAs: products.map((product) => product.href),
    brand: products.map((product) => ({
      "@type": "Brand",
      name: product.name,
      url: product.href,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
