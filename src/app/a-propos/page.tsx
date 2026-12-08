import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";

export const metadata: Metadata = {
  alternates: { canonical: "/a-propos" },
  title: "À propos",
  description: "SHAKE Heart, spécialiste du matériel cardiaque depuis 2019 : vente, location, installation, formation et maintenance de défibrillateurs.",
};

export default function Page() {
  return <AboutView />;
}
