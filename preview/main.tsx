import React, { useEffect, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { getRoute, subscribe } from "./shims/router";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import MotionRoot from "@/components/layout/MotionRoot";
import { QuoteProvider } from "@/components/quote/QuoteContext";
import { AdvisorProvider } from "@/components/contact/Advisor";
import RentalShop from "@/components/rental/RentalShop";
import Template from "@/app/template";
import Home from "@/app/page";
import Defibs from "@/app/defibrillateurs/page";
import ProductPage from "@/components/products/ProductPage";
import SolutionsView from "@/components/pages/SolutionsView";
import RegulationView from "@/components/pages/RegulationView";
import AboutView from "@/components/pages/AboutView";
import Legal from "@/app/mentions-legales/page";
import Privacy from "@/app/confidentialite/page";
import Cgl from "@/app/conditions-generales-de-location/page";
import QuotePage from "@/components/pages/QuotePage";

const pages: Record<string, () => React.ReactElement> = {
  "/": () => <Home />,
  "/defibrillateurs": () => <Defibs />,
  "/defibrillateurs/beneheart-c1a": () => <ProductPage slug="beneheart-c1a" otherSlug="beneheart-c2" />,
  "/defibrillateurs/beneheart-c2": () => <ProductPage slug="beneheart-c2" otherSlug="beneheart-c1a" />,
  "/solutions": () => <SolutionsView />,
  "/reglementation": () => <RegulationView />,
  "/a-propos": () => <AboutView />,
  "/mentions-legales": () => <Legal />,
  "/confidentialite": () => <Privacy />,
  "/conditions-generales-de-location": () => <Cgl />,
  "/devis": () => <QuotePage />,
  "/location": () => <RentalShop />,
};
const titles: Record<string, string> = { "/": "SHAKE Heart — Défibrillateurs", "/defibrillateurs": "Défibrillateurs — SHAKE Heart", "/solutions": "Nos solutions — SHAKE Heart", "/reglementation": "Réglementation — SHAKE Heart", "/a-propos": "À propos — SHAKE Heart", "/devis": "Demande de devis — SHAKE Heart", "/location": "Location en ligne — SHAKE Heart", "/mentions-legales": "Mentions légales — SHAKE Heart", "/confidentialite": "Confidentialité — SHAKE Heart", "/conditions-generales-de-location": "Conditions générales de location — SHAKE Heart" };

function App() {
  const route = useSyncExternalStore(subscribe, getRoute, getRoute);
  useEffect(() => {
    document.title = titles[route.path] ?? "SHAKE Heart";
    const go = () => {
      const el = route.anchor ? document.getElementById(route.anchor) : null;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo(0, 0);
    };
    const t = setTimeout(go, route.anchor ? 120 : 0);
    return () => clearTimeout(t);
  }, [route]);
  const Page = pages[route.path] ?? pages["/"];
  return (
    <MotionRoot>
      <AdvisorProvider>
      <QuoteProvider>
        <Header />
        <main id="contenu"><Template key={route.path}><Page /></Template></main>
        <Footer />
        <MobileBar />
      </QuoteProvider>
      </AdvisorProvider>
    </MotionRoot>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
