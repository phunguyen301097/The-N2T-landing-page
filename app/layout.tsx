import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site, siteUrl } from "@/content/site";
import "./globals.css";

const body = Inter({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body", display: "swap" });

const ogImage = { url: "/images/og-de-than-thu.jpg", width: 1200, height: 630, alt: "Dê trắng thần thú năm Đinh Mùi 2027 trên núi non, mây sóng và lụa đỏ" };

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
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: [ogImage.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#8e1416" };

// Chạy trước khi trang hiện: bật màn mở đầu ở lần ghé đầu tiên, hoặc khi địa chỉ có ?intro.
const introScript = `try{var d=document.documentElement,q=location.search.indexOf('intro')>-1;if(q||(!localStorage.getItem('n2t-intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches))d.classList.add('intro-on')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={body.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
