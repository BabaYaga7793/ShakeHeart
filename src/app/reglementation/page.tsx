import type { Metadata } from "next";
import RegulationView from "@/components/pages/RegulationView";

export const metadata: Metadata = {
  alternates: { canonical: "/reglementation" },
  title: "Réglementation des défibrillateurs (DAE) dans les ERP",
  description: "Obligations d'équipement en défibrillateur selon la catégorie d'ERP, maintenance, signalétique et déclaration Géo'DAE. Sources officielles.",
};

export default function Page() {
  return <RegulationView />;
}
