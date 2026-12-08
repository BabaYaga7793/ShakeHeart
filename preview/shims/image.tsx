import React from "react";
type P = { src: string; alt: string; width?: number; height?: number; fill?: boolean; sizes?: string; priority?: boolean; className?: string; style?: React.CSSProperties };
export default function Image({ src, alt, width, height, fill, priority, className, style }: P) {
  const s = src.replace(/^\//, "");
  const st: React.CSSProperties = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : { ...style };
  return <img src={s} alt={alt} width={fill ? undefined : width} height={fill ? undefined : height} loading={priority ? "eager" : "lazy"} decoding="async" className={className} style={st} />;
}
