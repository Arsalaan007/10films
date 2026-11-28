"use client";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { categories, type Category, type Film } from "@/data/films";
import { PREVIEW } from "@/data/site";
import type { LocalMedia } from "@/lib/media";
import AutoVideo, { pickLocal, vimeoQ } from "./AutoVideo";
import { QualityToggle, useQuality } from "./Quality";
import Logo from "./Logo";
import Arrow from "./Arrow";

export type FilmWithMedia = Film & { local: LocalMedia };

const catLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? "";

// Desktop masonry: tiles cycle through these shapes (width / height) so columns stagger.
const SHAPES = [16 / 9, 4 / 5, 1, 16 / 9, 3 / 4, 16 / 10, 5 / 4, 4 / 5, 16 / 9];
const COLS = 3;
const MQ = "(min-width: 1025px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(MQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useDesktop = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(MQ).matches, () => false);

/** Place each film in the currently shortest column, so the reading order stays left-to-right. */
function toColumns<T>(items: T[]) {
  const cols: { item: T; index: number; shape: number }[][] = Array.from({ length: COLS }, () => []);
  const heights = new Array(COLS).fill(0);
  items.forEach((item, index) => {
    const shape = SHAPES[index % SHAPES.length];
    const c = heights.indexOf(Math.min(...heights));
    cols[c].push({ item, index, shape });
    heights[c] += 1 / shape + 0.22; // tile height + caption, in column-width units
  });
  return cols;
}

function Card({
  film,
  index,
  onOpen,
  shape,
}: {
  film: FilmWithMedia;
  index: number;
  onOpen: () => void;
  shape?: number;
}) {
  const playable = !!(film.vimeo || film.local.v480 || film.local.v720);
  return (
    <button
      type="button"
      className={`card ${!playable ? "card--empty" : ""}`}
      onClick={onOpen}
      disabled={!playable}
      data-reveal
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <div className="card__media" style={shape ? { aspectRatio: String(shape) } : undefined}>
        <AutoVideo vimeo={film.vimeo} local={film.local} />
        <span className="card__play" aria-hidden>
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
      </div>
      <div className="card__meta">
        <span className="card__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="card__title">{film.title}</span>
        <span className="card__cat">{catLabel(film.category)}</span>
      </div>
    </button>
  );
}

export default function Work({ films }: { films: FilmWithMedia[] }) {
  const { quality } = useQuality();
  const [filter, setFilter] = useState<Category | "all">("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const desktop = useDesktop();

  const list = useMemo(
    () => (filter === "all" ? films : films.filter((f) => f.category === filter)),
    [filter, films]
  );
  const playable = useMemo(
    () => list.filter((f) => f.vimeo || f.local.v480 || f.local.v720),
    [list]
  );
  const current = openIdx !== null ? playable[openIdx] : null;
  const currentSrc = current ? pickLocal(current.local, quality) : undefined;

  const close = useCallback(() => setOpenIdx(null), []);
  const step = useCallback(
    (d: number) =>
      setOpenIdx((i) => (i === null ? i : (i + d + playable.length) % playable.length)),
    [playable.length]
  );

  useEffect(() => {
    if (openIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIdx, close, step]);

  return (
    <section id="work" className="work">
      <div className="sectionHead" data-reveal>
        <h2 className="sectionHead__title">
          Work <sup>{list.length}</sup>
        </h2>
        <div className="workTools">
          <div className="filters" role="tablist" aria-label="Filter films">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                className={`filters__btn ${filter === c.id ? "is-active" : ""}`}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <QualityToggle />
        </div>
      </div>

      {desktop ? (
        <div className="masonry" key={`m-${filter}`}>
          {toColumns(list).map((col, c) => (
            <div className="masonry__col" key={c}>
              {col.map(({ item: f, index: i, shape }) => (
                <Card
                  key={`${f.title}-${i}`}
                  film={f}
                  index={i}
                  shape={shape}
                  onOpen={() => setOpenIdx(playable.indexOf(f))}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid" key={filter}>
          {list.map((f, i) => (
            <Card
              key={`${f.title}-${i}`}
              film={f}
              index={i}
              onOpen={() => setOpenIdx(playable.indexOf(f))}
            />
          ))}
        </div>
      )}

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <div className="lightbox__top" onClick={(e) => e.stopPropagation()}>
            <div>
              <span className="lightbox__cat">{catLabel(current.category)}</span>
              <h3 className="lightbox__title">{current.title}</h3>
            </div>
            <div className="lightbox__actions">
              <QualityToggle />
              <button className="lightbox__close" onClick={close} aria-label="Close">
                Close <span>×</span>
              </button>
            </div>
          </div>
          <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
            {currentSrc ? (
              <video
                key={currentSrc}
                src={currentSrc}
                poster={current.local.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
              />
            ) : PREVIEW || !current.vimeo ? (
              <div className="lightbox__preview">
                <Logo mark className="av__ghost" />
                <p>The film plays here on the live site.</p>
              </div>
            ) : (
              <iframe
                key={`${current.vimeo}-${quality}`}
                src={`https://player.vimeo.com/video/${current.vimeo}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=fc5b00&quality=${vimeoQ(quality)}`}
                title={current.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          <div className="lightbox__nav" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)}><Arrow dir="left" /> Prev</button>
            <span>
              {(openIdx ?? 0) + 1} / {playable.length}
            </span>
            <button onClick={() => step(1)}>Next <Arrow dir="right" /></button>
          </div>
        </div>
      )}
    </section>
  );
}
