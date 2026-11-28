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
  return (
    <section id="awards" className="awards">
      <div className="sectionHead" data-reveal>
        <h2 className="sectionHead__title">Awards</h2>
      </div>
      <ul className="awards__list">
        {awards.map((a) => (
          <li key={a.name} className="award" data-reveal>
            <div className="award__logo">
              <LogoImg src={a.logo} name={a.name} />
            </div>
            <h3 className="award__name">{a.name}</h3>
            <ul className="award__entries">
              {a.entries.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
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
