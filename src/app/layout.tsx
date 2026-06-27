import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  organizationJsonLd,
  seoConfig,
  serviceJsonLd,
  siteUrl,
  websiteJsonLd,
} from "@/data/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoConfig.title,
    template: `%s | ${seoConfig.siteName}`,
  },
  description: seoConfig.description,
  keywords: seoConfig.keywords,
  applicationName: seoConfig.siteName,
  authors: [{ name: seoConfig.siteName, url: siteUrl }],
  creator: seoConfig.siteName,
  publisher: seoConfig.siteName,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      es: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    url: "/",
    siteName: seoConfig.siteName,
    title: seoConfig.title,
    description: seoConfig.description,
    images: [
      {
        url: seoConfig.socialImage,
        width: 1200,
        height: 630,
        alt: "PocTech - software a medida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.title,
    description: seoConfig.description,
    images: [seoConfig.socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/brand/poctech-mark.svg", type: "image/svg+xml" },
      { url: "/brand/poctech-mark-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/poctech-mark-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/poctech-mark-180.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [organizationJsonLd, websiteJsonLd, serviceJsonLd];

  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
