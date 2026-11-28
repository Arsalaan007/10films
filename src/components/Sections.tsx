import Logo from "./Logo";
import LogoImg from "./LogoImg";
import Arrow from "./Arrow";
import { awards, partners, site, PREVIEW } from "@/data/site";
import { films } from "@/data/films";

export function About() {
  return (
    <section className="about">
      <p className="about__lead" data-reveal>
        Ten Films is a production house in Mumbai. We make commercials, brand films and
        celebrity campaigns for <span>Samsung</span>, <span>Netflix</span>, <span>Hero</span>,{" "}
        <span>Vivo</span>, <span>MG</span>, <span>G-Shock</span> and the brands behind them.
      </p>
      <dl className="about__stats" data-reveal>
        <div>
          <dt>Films on the reel</dt>
          <dd>{films.length}</dd>
        </div>
        <div>
          <dt>Partner brands</dt>
          <dd>{partners.length}</dd>
        </div>
        <div>
          <dt>Award shows</dt>
          <dd>{String(awards.length).padStart(2, "0")}</dd>
        </div>
      </dl>
    </section>
  );
}

export function Awards() {
  const total = awards.reduce((n, a) => n + a.entries.length, 0);
  return (
    <section id="awards" className="awards">
      <div className="sectionHead" data-reveal>
        <h2 className="sectionHead__title">
          Awards <sup>{String(total).padStart(2, "0")}</sup>
        </h2>
        <p className="sectionHead__note">Recognition for the work</p>
      </div>
      <ol className="awardRows">
        {awards.map((a) => (
          <li key={a.name} className="awardRow" data-reveal>
            <div className="awardRow__logo">
              <LogoImg src={a.logo} name={a.name} />
            </div>
            <div className="awardRow__head">
              <h3 className="awardRow__name">{a.name}</h3>
              <span className="awardRow__count">
                {a.entries.length} {a.entries.length === 1 ? "honour" : "honours"}
              </span>
            </div>
            <ul className="awardRow__entries">
              {a.entries.map((e) => {
                const [brand, ...rest] = e.split(" — ");
                return (
                  <li key={e}>
                    <span className="awardRow__brand">{brand}</span>
                    {rest.length > 0 && <span className="awardRow__work">{rest.join(" — ")}</span>}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Partners() {
  return (
    <section id="partners" className="partners">
      <div className="sectionHead" data-reveal>
        <h2 className="sectionHead__title">Partners</h2>
        <p className="sectionHead__note">Brands we&rsquo;ve made films with</p>
      </div>
      <div className="logoGrid">
        {partners.map((p, i) => (
          <div className="logoTile" key={i} data-reveal>
            <LogoImg src={p.logo} name={p.name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__head" data-reveal>
        <p className="hero__eyebrow">Contact</p>
        <h2 className="contact__title">
          Let&rsquo;s make <em>the next one.</em>
        </h2>
      </div>
      <div className="contact__mapEmbed" data-reveal>
        {PREVIEW ? (
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mapPlaceholder">
            <span>Google Map of the studio loads here on the live site</span>
            <span className="contact__map">Open in Maps <Arrow /></span>
          </a>
        ) : (
          <iframe
            src={site.mapEmbed}
            title="Ten Films studio on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
      </div>
      <div className="contact__cols" data-reveal>
        <div>
          <h3>Studio</h3>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact__addr">
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <span className="contact__map">Open in Maps <Arrow /></span>
          </a>
        </div>
        {(site.email || site.phone) && (
          <div>
            <h3>Reach us</h3>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
          </div>
        )}
        <div>
          <h3>Follow</h3>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label} <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Logo mark className="footer__mark" />
      <div className="footer__row">
        <span>© {new Date().getFullYear()} Ten Films. All rights reserved.</span>
        <a href="http://www.akwebdevelopers.com" target="_blank" rel="noopener noreferrer">
          Site by akwebdevelopers.com
        </a>
        <a href="#top">Back to top <Arrow dir="up" /></a>
      </div>
    </footer>
  );
}
