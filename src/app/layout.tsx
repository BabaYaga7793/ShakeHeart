import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import { QuoteProvider } from "@/components/quote/QuoteContext";
import { AdvisorProvider } from "@/components/contact/Advisor";
import MotionRoot from "@/components/layout/MotionRoot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SHAKE Heart — Défibrillateurs : vente, location, installation, formation, maintenance", template: "%s — SHAKE Heart" },
  description:
    "Vente, location, installation, formation et maintenance de défibrillateurs Mindray BeneHeart. Une solution complète pour la sécurité de votre établissement.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "SHAKE Heart", images: ["/img/scene-banner-product.webp"] },
  icons: { icon: "/img/logo-mark.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#07334F", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  logo: `${site.url}/img/logo-shakeheart.png`,
  slogan: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionRoot>
          <AdvisorProvider>
            <QuoteProvider>
              <Header />
              <main id="contenu">{children}</main>
              <Footer />
              <MobileBar />
            </QuoteProvider>
          </AdvisorProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
