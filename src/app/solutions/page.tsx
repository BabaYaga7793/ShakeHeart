import type { Metadata } from "next";
import SolutionsView from "@/components/pages/SolutionsView";

export const metadata: Metadata = {
  alternates: { canonical: "/solutions" },
  title: "Nos solutions : vente, location, installation, formation, maintenance",
  description: "SHAKE Heart vous accompagne de A à Z : vente et location de défibrillateurs, installation, sensibilisation des équipes et maintenance.",
};

export default function Page() {
  return <SolutionsView />;
}
