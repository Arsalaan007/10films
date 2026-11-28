"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { PREVIEW } from "@/data/site";

// Brand logo with a text fallback if the image can't load.
export default function LogoImg({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(PREVIEW);
  if (failed) return <span className="logoFallback">{name}</span>;
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      ref={(el) => {
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
      }}
    />
  );
}
