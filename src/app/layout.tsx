import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import RevealObserver from "@/components/RevealObserver";
import Preloader from "@/components/Preloader";

// Where the site is live, so shared links get the right preview image.
// The GitHub Pages workflow sets this; it falls back to the 10films.tv domain.
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.10films.tv").replace(/\/$/, "");

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(SITE).origin),
  // .ico fallback for browsers that skip SVG favicons (linked explicitly so it works under /10films too)
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: "48x48" },
      { url: `${BASE}/icon.svg`, type: "image/svg+xml" },
    ],
    apple: `${BASE}/apple-icon.png`,
  },
  title: "Ten Films — Film Production House, Mumbai",
  description:
    "Ten Films is a Mumbai production house making commercials for Samsung, Netflix, Hero, Vivo, MG, G-Shock and more. Cannes Lions and Kyoorius awarded.",
  openGraph: {
    title: "Ten Films",
    description: "Film production house, Mumbai.",
    url: `${SITE}/`,
    siteName: "Ten Films",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the preloader plays (first view of the session, motion allowed). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;try{d.dataset.pl=(matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('tf-pl'))?'skip':'run'}catch(e){d.dataset.pl='skip'}})();",
          }}
        />
        {/* warm up connections so videos start sooner */}
        <link rel="preconnect" href="https://player.vimeo.com" />
        <link rel="preconnect" href="https://i.vimeocdn.com" />
        <link rel="preconnect" href="https://f.vimeocdn.com" />
        <link rel="preconnect" href="https://vod-adaptive-ak.vimeocdn.com" />
        <link rel="dns-prefetch" href="https://vumbnail.com" />
      </head>
      <body>
        <Preloader />
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
