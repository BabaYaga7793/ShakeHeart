import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/defibrillateurs", ...products.map((p) => `/defibrillateurs/${p.slug}`), "/location", "/solutions", "/reglementation", "/a-propos", "/devis", "/conditions-generales-de-location", "/mentions-legales", "/confidentialite"];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p === "/location" ? 0.9 : ["/mentions-legales", "/confidentialite", "/conditions-generales-de-location"].includes(p) ? 0.3 : 0.7 }));
}
