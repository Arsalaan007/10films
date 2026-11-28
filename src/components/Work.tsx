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

const catLabel = (cs: Category[]) =>
  cs.map((c) => categories.find((x) => x.id === c)?.label ?? "").join(" / ");

// Desktop "bento" rows, as on maasboel.com: every tile stays 16:9.
//   pair  — two equal tiles
//   trioL — two small tiles stacked on the left, one large on the right
//   trioR — one large on the left, two small stacked on the right
const PATTERN = ["pair", "trioL", "pair", "trioR"] as const;
type RowKind = (typeof PATTERN)[number];
const MQ = "(min-width: 1025px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(MQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useDesktop = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(MQ).matches, () => false);

function toRows<T>(items: T[]) {
  const rows: { kind: RowKind; cells: { item: T; index: number }[] }[] = [];
  let i = 0;
  let p = 0;
  while (i < items.length) {
    let kind: RowKind = PATTERN[p % PATTERN.length];
    const need = kind === "pair" ? 2 : 3;
    const left = items.length - i;
    if (left < need) kind = "pair"; // 1–2 leftovers become a pair row
    const take = Math.min(kind === "pair" ? 2 : 3, left);
    rows.push({ kind, cells: items.slice(i, i + take).map((item, k) => ({ item, index: i + k })) });
    i += take;
    p++;
  }
  return rows;
}

function Card({
  film,
  index,
  onOpen,
  tile = false,
  className = "",
}: {
  film: FilmWithMedia;
  index: number;
  onOpen: () => void;
  tile?: boolean;
  className?: string;
}) {
  const playable = !!(film.vimeo || film.local.v480 || film.local.v720);
  return (
    <button
      type="button"
      className={`card ${tile ? "card--tile" : ""} ${className} ${!playable ? "card--empty" : ""}`}
      onClick={onOpen}
      disabled={!playable}
      data-reveal
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      <div className="card__media">
        <AutoVideo vimeo={film.vimeo} local={film.local} />
        <span className="card__play" aria-hidden>
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
        {tile && (
          <span className="card__overlay" aria-hidden>
            <span className="card__overlayTitle">{film.title}</span>
            <span className="card__overlayCat">{catLabel(film.categories)}</span>
          </span>
        )}
      </div>
      <div className={tile ? "card__meta sr-only" : "card__meta"}>
        <span className="card__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="card__title">{film.title}</span>
        <span className="card__cat">{catLabel(film.categories)}</span>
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
    () => (filter === "all" ? films : films.filter((f) => f.categories.includes(filter))),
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
        <div className="bento" key={`b-${filter}`}>
          {toRows(list).map((row, r) => (
            <div className={`bento__row bento__row--${row.kind}`} key={r}>
              {row.cells.map(({ item: f, index: i }, k) => (
                <Card
                  key={`${f.title}-${i}`}
                  film={f}
                  index={i}
                  tile
                  className={
                    row.kind === "pair"
                      ? ""
                      : (row.kind === "trioL" ? k === 2 : k === 0)
                        ? "card--big"
                        : "card--small"
                  }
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
              <span className="lightbox__cat">{catLabel(current.categories)}</span>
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
