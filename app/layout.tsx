import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { site, siteUrl } from "@/content/site";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seo.title, template: `%s | ${site.brand}` },
  description: site.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.brand,
    title: site.seo.title,
    description: site.seo.description,
    images: [{ url: site.banner.image, width: 1920, height: 790, alt: site.banner.alt }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: [site.banner.image] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#5c0e12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
