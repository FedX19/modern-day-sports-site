import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { SiteFooter } from "@/components/footer";
import { SiteHeader } from "@/components/header";
import { OrganizationJsonLd } from "@/components/json-ld";
import { company, siteUrl } from "@/content/site";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101214",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Modern Day Sports | Sports Technology & Software",
    template: "%s | Modern Day Sports",
  },
  description:
    "Modern Day Sports LLC develops and operates technology products for sports organizations, coaches, athletes, and families, including UniteHQ and Modern Day Coach.",
  applicationName: company.legalName,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: [{ url: "/favicon-32.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Modern Day Sports | Sports Technology & Software",
    description:
      "Modern Day Sports LLC develops and operates technology products for sports organizations, coaches, athletes, and families, including UniteHQ and Modern Day Coach.",
    url: siteUrl,
    siteName: company.legalName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Modern Day Sports logo on a dark background.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Day Sports | Sports Technology & Software",
    description:
      "Modern Day Sports LLC develops and operates technology products for sports organizations, coaches, athletes, and families, including UniteHQ and Modern Day Coach.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <OrganizationJsonLd />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
