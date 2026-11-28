import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { QualityProvider } from "@/components/Quality";
import { About, Awards, Contact, Footer, Partners } from "@/components/Sections";
import { films } from "@/data/films";
import { site } from "@/data/site";
import { localMedia } from "@/lib/media";

export default function Home() {
  // Resolved at build time: films with encodes in /public/videos use them, the rest use Vimeo.
  const withMedia = films.map((f) => ({ ...f, local: localMedia(f.vimeo) }));

  return (
    <QualityProvider>
      <Header />
      <main>
        <Hero local={localMedia(site.heroVimeo)} />
        <Work films={withMedia} />
        <About />
        <Awards />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </QualityProvider>
  );
}
