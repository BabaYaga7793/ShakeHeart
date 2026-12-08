import { useSyncExternalStore } from "react";
import { getPath, subscribe } from "./router";
export const usePathname = () => useSyncExternalStore(subscribe, getPath, getPath);
export function notFound(): never { throw new Error("not found"); }
