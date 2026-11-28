"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { PREVIEW, vimeoThumb } from "@/data/site";
import type { LocalMedia } from "@/lib/media";
import { useQuality, type Quality } from "./Quality";
import Logo from "./Logo";

// Vimeo has no 480p rendition — 540p is the nearest it serves.
export const vimeoQ = (q: Quality) => (q === "480p" ? "540p" : "720p");

export function pickLocal(m: LocalMedia | undefined, q: Quality) {
  if (!m) return undefined;
  return q === "720p" ? m.v720 ?? m.v480 : m.v480 ?? m.v720;
}

/**
 * Muted, looping, autoplaying video that only loads and plays while on screen.
 * Self-hosted MP4 first (fastest); falls back to a Vimeo background embed.
 */
export default function AutoVideo({
  vimeo,
  local,
  eager = false,
}: {
  vimeo: string | null;
  local?: LocalMedia;
  eager?: boolean;
}) {
  const { quality } = useQuality();
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(eager);
  const [ready, setReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(PREVIEW && !local?.poster);

  const src = pickLocal(local, quality);
  const hasLocal = !!(local?.v480 || local?.v720);
  const poster = local?.poster ?? (vimeo && !PREVIEW ? vimeoThumb(vimeo) : undefined);

  // Mount/load only near the viewport; unmount Vimeo players that scroll far away.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      // a Vimeo player is torn down off-screen, so show the poster again until it reloads
      if (!e.isIntersecting && !hasLocal) setReady(false);
    }, {
      rootMargin: "150px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasLocal]);

  // Self-hosted: play when visible, pause when not (keeps the decoded buffer).
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, src]);

  const showVimeo = !src && vimeo && !PREVIEW && inView;

  return (
    <div ref={box} className={`av ${ready ? "av--ready" : ""}`}>
      {poster && !posterFailed ? (
        <img
          className="av__poster"
          src={poster}
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={() => setPosterFailed(true)}
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setPosterFailed(true);
          }}
        />
      ) : (
        <div className="av__placeholder">
          <Logo mark className="av__ghost" />
        </div>
      )}

      {src && (
        <video
          ref={vid}
          className="av__media"
          // src only once near the viewport, so off-screen films cost nothing
          src={inView || ready ? src : undefined}
          muted
          loop
          playsInline
          autoPlay
          preload={eager ? "auto" : "metadata"}
          onPlaying={() => setReady(true)}
          aria-hidden
        />
      )}

      {showVimeo && (
        <iframe
          key={`${vimeo}-${quality}`}
          className="av__media av__iframe"
          src={`https://player.vimeo.com/video/${vimeo}?background=1&autoplay=1&loop=1&muted=1&dnt=1&quality=${vimeoQ(quality)}`}
          allow="autoplay; picture-in-picture"
          loading={eager ? "eager" : "lazy"}
          title=""
          tabIndex={-1}
          aria-hidden
          // Vimeo needs a moment after load before frames show
          onLoad={() => setTimeout(() => setReady(true), 600)}
        />
      )}
    </div>
  );
}
