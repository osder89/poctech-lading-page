import type { MetadataRoute } from "next";
import { seoConfig } from "@/data/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seoConfig.siteName,
    short_name: seoConfig.siteName,
    description: seoConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f7a900",
    icons: [
      {
        src: "/brand/poctech-mark-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/poctech-mark-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
