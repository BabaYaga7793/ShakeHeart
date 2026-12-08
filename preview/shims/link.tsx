import React from "react";
import { toHash } from "./router";
import { setRentalPreset, type ModelKey } from "@/lib/rental";
type P = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean; scroll?: boolean };
const Link = React.forwardRef<HTMLAnchorElement, P>(function Link({ href, prefetch, scroll, onClick, ...rest }, ref) {
  void prefetch; void scroll;
  const m = /[?&]modele=([\w-]+)/.exec(href);
  return <a ref={ref} href={toHash(href)} onClick={(e) => { if (m) setRentalPreset({ model: m[1] as ModelKey }); onClick?.(e); }} {...rest} />;
});
export default Link;
