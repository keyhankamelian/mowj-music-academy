import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Purchase and form confirmations: not useful in search results.
      disallow: ["/thank-you", "/lessons/booked", "/gift/"],
    },
    sitemap: "https://www.mowjmusicacademy.com/sitemap.xml",
  };
}
