const WP = "https://www.10films.tv/wp-content/uploads";

// Prefix for files in /public when the site is served from a sub-path (GitHub Pages).
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const site = {
  name: "Ten Films",
  tagline: "A Mumbai film production house making advertising that moves.",
  // Background behind the glass menu. Swap for a real Ten Films behind-the-scenes still (same filename).
  menuImage: `${BASE}/menu-bg.jpg`,
  // Hero film: SBI (fills the frame, no letterbox bars). Gallery order is separate and unchanged.
  heroVimeo: "1210178383",
  address: [
    "1102, Ratnagar, 4 Bungalow Signal",
    "JP Road, Above Art Station",
    "Andheri West, Mumbai 400053",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ratnagar+4+Bungalow+Signal+JP+Road+Andheri+West+Mumbai+400053",
  // Google Maps embed (no API key needed)
  mapEmbed:
    "https://maps.google.com/maps?q=Ratnagar%2C%204%20Bungalow%20Signal%2C%20JP%20Road%2C%20Andheri%20West%2C%20Mumbai%20400053&z=16&output=embed",
  // Fill these in when the client confirms them — they only render if set.
  email: "",
  phone: "",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/10films.tv" },
    { label: "Vimeo", href: "https://vimeo.com/user37868597" },
    { label: "Facebook", href: "https://www.facebook.com/10filmstv" },
  ],
};

export const awards = [
  {
    name: "Cannes Lions",
    logo: `${WP}/2022/07/Cannes-Lions-logo-logotype1-1024x768-1-300x225.jpg`,
    entries: ["Bajaj V — The Invincible", "Haiyya — Stick It Art", "Gillette — Shave Sutra"],
  },
  {
    name: "Kyoorius Awards",
    logo: `${WP}/2022/06/64935_kyoorius-awards.png-300x225.jpg`,
    entries: [
      "SF Batteries — Flood",
      "Disney+ Hotstar Kids — Filmcraft: Direction, Editing, Music & Sound Design",
      "Disney+ Hotstar Kids — Broadcast Promo",
    ],
  },
];

export const partners = [
  { name: "Samsung", logo: `${WP}/2022/06/Samsung_logo_blue-300x98.png` },
  { name: "Dell", logo: `${WP}/2022/06/Dell_Logo.svg_-150x150.png` },
  { name: "Kingfisher", logo: `${WP}/2022/06/Kingfisher-1024x724.jpg` },
  { name: "Jeep", logo: `${WP}/2022/06/Jeep_logo.svg_-1024x413.png` },
  { name: "Volkswagen", logo: `${WP}/2022/06/Volkswagen_logo_2019-300x300.png` },
  { name: "Maruti Suzuki Arena", logo: `${WP}/2022/07/maruti-suzuki-arena-vector-logo.jpg` },
  { name: "Hero", logo: `${WP}/2022/06/Hero-logo-1024x576.png` },
  { name: "Kia", logo: `${WP}/2022/06/ogi-kia-300x158.jpg` },
  { name: "Netflix", logo: `${WP}/2022/06/Netflix-Logo.wine_-1024x683.png` },
  { name: "JBL", logo: `${WP}/2022/06/JBL-logo-2-1024x576.png` },
  { name: "Vivo", logo: `${WP}/2022/06/Vivo-Logo-1024x576.png` },
  { name: "Oppo", logo: `${WP}/2022/06/Oppo-logo-300x144.png` },
  { name: "Citroën", logo: `${WP}/2022/06/2560px-Citroen_2016_logo.svg_-1024x729.png` },
  { name: "MediBuddy", logo: `${WP}/2022/06/MediBuddy_Logo-1024x537.jpg` },
  { name: "Jockey", logo: `${WP}/2022/06/Jockey-Logo-1024x576.png` },
  { name: "Sony LIV", logo: `${WP}/2022/07/104899-SonyLIVNewLogo-300x163.jpg` },
  { name: "Coca-Cola", logo: `${WP}/2022/07/Coca-Cola_logo.svg.jpg` },
  { name: "Parryware", logo: `${WP}/2022/06/MAN2020122202-1024x452.png` },
  { name: "Disney+ Hotstar", logo: `${WP}/2022/06/c6fFaJ2NrD7u2g8TP2u2iY-1024x576.jpg` },
  { name: "Godrej", logo: `${WP}/2022/06/icon3-1024x512.png` },
  { name: "Tata CLiQ Luxury", logo: `${WP}/2022/06/12016577609758-1024x1024.png` },
];

export const vimeoThumb = (id: string) => `https://vumbnail.com/${id}.jpg`;
export const vimeoBg = (id: string) =>
  `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&dnt=1`;
export const vimeoPlayer = (id: string) =>
  `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=fc5b00`;

// Preview builds (NEXT_PUBLIC_PREVIEW=1) skip Vimeo embeds and remote images,
// for sandboxed previews that block third-party content.
export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
