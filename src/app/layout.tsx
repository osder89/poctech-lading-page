import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "PocTech | Software, landing pages y sistemas a medida",
  description:
    "Empresa de desarrollo de software para landing pages, sitios web, sistemas internos, apps moviles e integraciones.",
  icons: {
    icon: [
      { url: "/brand/poctech-mark.svg", type: "image/svg+xml" },
      { url: "/brand/poctech-mark-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/poctech-mark-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/poctech-mark-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
