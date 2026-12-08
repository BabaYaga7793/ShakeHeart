// Construit une prévisualisation statique autonome (sans serveur Next.js) dans preview-dist/.
import * as esbuild from "esbuild";
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "preview-dist");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
await esbuild.build({
  entryPoints: [path.join(root, "preview/main.tsx")],
  bundle: true, minify: true, format: "iife", target: "es2020", jsx: "automatic",
  outfile: path.join(out, "app.js"),
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_PREVIEW": '"1"' },
  alias: {
    "next/link": path.join(root, "preview/shims/link.tsx"),
    "next/image": path.join(root, "preview/shims/image.tsx"),
    "next/navigation": path.join(root, "preview/shims/navigation.ts"),
    "@": path.join(root, "src"),
  },
  loader: { ".css": "empty" },
  logLevel: "warning",
  logOverride: { "unsupported-directive": "silent" },
});
execSync(`npx @tailwindcss/cli -i src/app/globals.css -o ${path.join(out, "app.css")} --minify`, { cwd: root, stdio: "inherit" });
cpSync(path.join(root, "public/img"), path.join(out, "img"), { recursive: true });
cpSync(path.join(root, "public/video"), path.join(out, "video"), { recursive: true });
writeFileSync(path.join(out, "index.html"), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SHAKE Heart — Défibrillateurs</title>
<link rel="icon" href="img/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300..800&family=Sora:wght@300..800&display=swap">
<link rel="stylesheet" href="app.css">
<style>#boot{position:fixed;inset:0;display:grid;place-items:center;background:#F8FAFC;font:600 15px system-ui;color:#07334F}</style>
</head><body><div id="root"><div id="boot">SHAKE Heart — chargement…</div></div><script src="app.js"></script></body></html>`);
console.log("preview ok");
