// Mini routeur par hash pour la prévisualisation statique (hors Next.js).
type L = () => void;
const ls = new Set<L>();
export const pageRoutes: Record<string, string> = {
  "/defibrillateurs": "page-defibrillateurs",
  "/defibrillateurs/beneheart-c1a": "page-beneheart-c1a",
  "/defibrillateurs/beneheart-c2": "page-beneheart-c2",
  "/solutions": "page-solutions",
  "/reglementation": "page-reglementation",
  "/a-propos": "page-a-propos",
  "/mentions-legales": "page-mentions-legales",
  "/confidentialite": "page-confidentialite",
  "/conditions-generales-de-location": "page-cgl",
  "/devis": "page-devis",
  "/location": "page-location",
};
const byHash = Object.fromEntries(Object.entries(pageRoutes).map(([k, v]) => [v, k]));

export function parse(hash: string): { path: string; anchor?: string } {
  const h = hash.replace(/^#/, "");
  if (!h || h === "accueil") return { path: "/" };
  const [name, anchor] = h.split("--");
  if (byHash[name]) return { path: byHash[name], anchor };
  return { path: "/", anchor: h };
}
let current = parse(typeof location !== "undefined" ? location.hash : "");
export const getPath = () => current.path;
export const getRoute = () => current;
export const subscribe = (l: L) => { ls.add(l); return () => { ls.delete(l); }; };
if (typeof window !== "undefined") {
  window.addEventListener("hashchange", () => { current = parse(location.hash); ls.forEach((l) => l()); });
}

/** Convertit un href Next.js en hash de prévisualisation. */
export function toHash(href: string): string {
  if (/^(https?:|mailto:|tel:)/.test(href)) return href;
  if (href.startsWith("#")) {
    const a = href.slice(1);
    const p = current.path;
    return p === "/" ? `#${a}` : `#${pageRoutes[p]}--${a}`;
  }
  const [pathq, anchor] = href.split("#");
  const path = pathq.split("?")[0];
  const clean = path.replace(/\/$/, "") || "/";
  if (clean === "/") return anchor ? `#${anchor}` : "#accueil";
  const name = pageRoutes[clean];
  if (!name) return "#accueil";
  return anchor ? `#${name}--${anchor}` : `#${name}`;
}
