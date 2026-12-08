import type { Metadata } from "next";
import QuotePage from "@/components/pages/QuotePage";

export const metadata: Metadata = {
  alternates: { canonical: "/devis" },
  title: "Demande de devis",
  description: "Parlez-nous de votre établissement pour recevoir une proposition adaptée : défibrillateur, installation, formation, maintenance.",
};

export default function Page() {
  return <QuotePage />;
}
