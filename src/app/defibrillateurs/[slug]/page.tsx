import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/products/ProductPage";
import { fromPrice, rental } from "@/lib/rental";
import { site } from "@/lib/site";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: `Défibrillateur Mindray ${p.model} : location dès ${fromPrice(p.slug)} € HT/mois`, description: p.pitch, alternates: { canonical: `/defibrillateurs/${p.slug}` }, openGraph: { images: [p.image] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const other = products.find((x) => x.slug !== p.slug)!;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Défibrillateur Mindray ${p.model}`,
    brand: { "@type": "Brand", name: "Mindray" },
    description: p.pitch,
    image: `${site.url}${p.image}`,
    offers: rental.formulas.map((f) => ({
      "@type": "Offer",
      name: `Location ${f.name}`,
      priceCurrency: "EUR",
      price: f.prices[p.slug],
      priceSpecification: { "@type": "UnitPriceSpecification", price: f.prices[p.slug], priceCurrency: "EUR", valueAddedTaxIncluded: false, referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
      availability: "https://schema.org/InStock",
      url: `${site.url}/location?modele=${p.slug}`,
      seller: { "@type": "Organization", name: site.name },
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPage slug={p.slug} otherSlug={other.slug} />
    </>
  );
}

