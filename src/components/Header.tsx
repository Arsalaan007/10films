"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site } from "@/data/site";

const links = [
  { id: "work", label: "Work" },
  { id: "awards", label: "Awards" },
  { id: "partners", label: "Partners" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently on screen.
  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Menu tap: flash orange, then close and glide to the section.
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActive(id);
    setTimeout(() => {
      setOpen(false);
      document.body.style.overflow = "";
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    }, 380);
  };

  return (
    <>
      <header className={`hdr ${scrolled ? "hdr--solid" : ""} ${open ? "hdr--open" : ""}`}>
        <a href="#top" className="hdr__logo" aria-label="Ten Films — home" onClick={() => setOpen(false)}>
          <Logo className="hdr__mark" />
        </a>
        <button
          className="hdr__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`menu ${open ? "menu--open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Menu" className="menu__glass">
          {/* studio image lives only inside the glass box */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="menu__bg" src={site.menuImage} alt="" aria-hidden />
          <div className="menu__shade" />
          {links.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => go(e, l.id)}
              className={`menu__link ${active === l.id ? "is-active" : ""}`}
              aria-current={active === l.id ? "true" : undefined}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              tabIndex={open ? 0 : -1}
            >
              <span className="menu__num">0{i + 1}</span>
              <span className="menu__text" data-text={l.label}>
                {l.label}
              </span>
            </a>
          ))}
        </nav>
        <p className="menu__foot">Film Production House — Mumbai</p>
      </div>
    </>
  );
}
