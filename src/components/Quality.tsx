"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Quality = "480p" | "720p";
const Ctx = createContext<{ quality: Quality; setQuality: (q: Quality) => void }>({
  quality: "480p",
  setQuality: () => {},
});

export function QualityProvider({ children }: { children: React.ReactNode }) {
  // 480p by default — smallest files, fastest start. Choice is remembered.
  const [quality, setQ] = useState<Quality>("480p");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("tf-quality");
    } catch {}
    if (saved === "720p" || saved === "480p") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a saved preference after hydration
      setQ(saved);
    }
  }, []);

  const setQuality = (q: Quality) => {
    setQ(q);
    try {
      localStorage.setItem("tf-quality", q);
    } catch {}
  };

  return <Ctx.Provider value={{ quality, setQuality }}>{children}</Ctx.Provider>;
}

export const useQuality = () => useContext(Ctx);

export function QualityToggle() {
  const { quality, setQuality } = useQuality();
  return (
    <div className="qtoggle" role="radiogroup" aria-label="Video quality">
      {(["480p", "720p"] as Quality[]).map((q) => (
        <button
          key={q}
          role="radio"
          aria-checked={quality === q}
          className={quality === q ? "is-active" : ""}
          onClick={() => setQuality(q)}
        >
          {q}
        </button>
      ))}
    </div>
  );
}
