"use client";
import { useEffect, useState } from "react";
import AutoVideo from "./AutoVideo";
import { site } from "@/data/site";
import type { LocalMedia } from "@/lib/media";

export default function Hero({ local }: { local?: LocalMedia }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className={`hero ${ready ? "hero--ready" : ""}`}>
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Film Production House — Mumbai</p>
          <h1 className="hero__title">
            Stories for brands,
            <br />
            <em>shot like cinema.</em>
          </h1>
        </div>
      </div>
      <a href="#work" className="hero__media" aria-label="View our work">
        <AutoVideo vimeo={site.heroVimeo} local={local} eager />
      </a>
    </section>
  );
}
