import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.10films.tv"),
  title: "Ten Films — Film Production House, Mumbai",
  description:
    "Ten Films is a Mumbai production house making commercials for Samsung, Netflix, Hero, Vivo, MG, G-Shock and more. Cannes Lions and Kyoorius awarded.",
  openGraph: {
    title: "Ten Films",
    description: "Film production house, Mumbai.",
    url: "https://www.10films.tv",
    siteName: "Ten Films",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* warm up connections so videos start sooner */}
        <link rel="preconnect" href="https://player.vimeo.com" />
        <link rel="preconnect" href="https://i.vimeocdn.com" />
        <link rel="preconnect" href="https://f.vimeocdn.com" />
        <link rel="preconnect" href="https://vod-adaptive-ak.vimeocdn.com" />
        <link rel="dns-prefetch" href="https://vumbnail.com" />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
