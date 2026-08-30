export const siteUrl = "https://modern-day-sports.com";

/**
 * Public company-domain contact email.
 * Override with NEXT_PUBLIC_CONTACT_EMAIL.
 * The mailbox must exist before Apple organization verification.
 */
export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@modern-day-sports.com";

export const company = {
  legalName: "Modern Day Sports LLC",
  shortName: "Modern Day Sports",
  url: siteUrl,
  description:
    "Modern Day Sports LLC develops and operates technology products for sports organizations, coaches, athletes, and families.",
  tagline: "Building the technology behind better sports experiences.",
  footerBlurb: "Building and operating technology products for the sports ecosystem.",
  contactEmail,
} as const;

export const navigation = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const products = [
  {
    slug: "unitehq",
    name: "UniteHQ",
    category: "Sports Organization Technology",
    status: "Active" as const,
    description:
      "A connected platform for sports organizations, coaches, development programs, and families. UniteHQ brings the tools and information people need into one structured experience.",
    serves: [
      "Sports organizations",
      "Independent coaches",
      "Player-development programs",
      "Athletes and families",
    ],
    href: "https://app.unite-hq.com",
    cta: "Explore UniteHQ",
    logo: {
      src: "/brand/unitehq-logo.png",
      alt: "UniteHQ logo",
      width: 640,
      height: 180,
    },
  },
  {
    slug: "modern-day-coach",
    name: "Modern Day Coach",
    category: "Baseball Player Development",
    status: "Active" as const,
    description:
      "A structured baseball player-development system that gives players, parents, coaches, teams, and leagues a clearer development process.",
    serves: ["Players", "Parents", "Coaches", "Teams", "Leagues"],
    href: "https://modern-day-coach.com",
    cta: "Explore Modern Day Coach",
    logo: {
      src: "/brand/mdc-logo.png",
      alt: "Modern Day Coach logo",
      width: 500,
      height: 500,
    },
  },
] as const;

export const principles = [
  {
    title: "Built for sports",
    body: "Products begin with real workflows from teams, coaches, organizations, athletes, and families.",
  },
  {
    title: "Simple by design",
    body: "Complex systems should feel simple to the people actually using them.",
  },
  {
    title: "Built to improve",
    body: "Products should evolve as users, organizations, and sports environments change.",
  },
] as const;

export const stages = [
  {
    number: "01",
    title: "Understand the environment",
    body: "Start with the people, decisions, and workflows that already exist in the sport.",
  },
  {
    number: "02",
    title: "Build the simplest useful system",
    body: "Turn complexity into clear tools and experiences people can actually use.",
  },
  {
    number: "03",
    title: "Keep improving",
    body: "Use real-world usage and feedback to improve the product over time.",
  },
] as const;

export const metadataBase = new URL(siteUrl);
