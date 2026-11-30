"use client";
import { useEffect } from "react";

// Fades/slides in any element marked [data-reveal] when it scrolls into view.
export default function RevealObserver() {
  useEffect(() => {
    // Preview switch for the gallery entrance style: ?anim=curtain | focus | rise | iris
    const anim = new URLSearchParams(location.search).get("anim");
    if (anim && ["curtain", "focus", "rise", "iris"].includes(anim)) {
      document.documentElement.dataset.anim = anim;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
