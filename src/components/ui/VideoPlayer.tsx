"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vidéo hébergée sur le site. Se lance (muette, en boucle) quand elle devient visible et se met en pause hors de l'écran.
 * En prévisualisation statique, le fichier est chargé en blob pour respecter la politique de sécurité de l'hébergeur.
 */
export default function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";
  const [url, setUrl] = useState<string | undefined>(preview ? undefined : src);
  const posterUrl = preview ? poster.replace(/^\//, "") : poster;

  useEffect(() => {
    if (!preview) return;
    let obj: string | undefined;
    fetch(src.replace(/^\//, ""))
      .then((r) => r.blob())
      .then((b) => { obj = URL.createObjectURL(b); setUrl(obj); })
      .catch(() => {});
    return () => { if (obj) URL.revokeObjectURL(obj); };
  }, [preview, src]);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [url]);

  return (
    <video
      ref={ref}
      src={url}
      poster={posterUrl}
      muted
      loop
      playsInline
      controls
      preload="none"
      aria-label={title}
      className="aspect-video w-full rounded-[30px] bg-navy object-cover shadow-[0_30px_80px_-40px_rgba(7,51,79,.6)]"
    />
  );
}
