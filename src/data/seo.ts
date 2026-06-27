import { siteConfig } from "@/data/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://poctech.vercel.app";

export const seoConfig = {
  title: "PocTech | Software a medida, landing pages y sistemas web",
  description:
    "PocTech desarrolla landing pages, sitios web, sistemas internos, apps moviles e integraciones para empresas que necesitan productos digitales claros, rapidos y escalables.",
  keywords: [
    "desarrollo de software a medida",
    "landing pages profesionales",
    "sistemas web a medida",
    "desarrollo web para empresas",
    "apps moviles",
    "automatizacion con WhatsApp",
    "integraciones y APIs",
    "PocTech",
  ],
  socialImage: "/seo/og-poctech.png",
  locale: "es_BO",
  siteName: siteConfig.name,
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/poctech-mark-512.png`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  sameAs: [siteConfig.whatsapp],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      availableLanguage: ["es"],
    },
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: seoConfig.siteName,
  url: siteUrl,
  description: seoConfig.description,
  inLanguage: "es",
};

export const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Desarrollo de software a medida",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteUrl,
  },
  areaServed: "BO",
  serviceType: [
    "Landing pages",
    "Sitios web",
    "Sistemas internos",
    "Apps moviles",
    "Integraciones",
    "Automatizaciones",
  ],
  url: siteUrl,
  description: seoConfig.description,
};
