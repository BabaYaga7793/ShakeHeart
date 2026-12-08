import type { Metadata } from "next";
import RentalShop from "@/components/rental/RentalShop";

export const metadata: Metadata = {
  alternates: { canonical: "/location" },
  title: "Location de défibrillateur en ligne, tout compris",
  description: "Louez un défibrillateur Mindray BeneHeart en ligne : installation, maintenance et consommables compris dans un abonnement mensuel.",
};

export default function Page() {
  return <RentalShop />;
}
