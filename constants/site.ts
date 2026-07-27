export const SITE = {
  name: "Motrat Binjake",
  description: "A clean, scalable Next.js foundation.",
  tagline: "Heritage gastronomy in the heart of Kosovo.",
  address: "Prishtinë, 10000, Magjistralja Prishtinë-Ferizaj",
  phone: "+383 44 45 45 45",
  email: "motratbinjake.office@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/TetJaX5GSaA85MjZ7",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=42.5668392,21.1306939&z=18&output=embed",
} as const;

export const NAV_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Rreth nesh", href: "/rreth-nesh" },
  { label: "Rezervo tani", href: "/rezervo" },
  { label: "Kontakti", href: "/kontakt" },
] as const;

export const FOOTER_LINKS = [
  { label: "MENU", href: "/menu" },
  { label: "RRERTH NËSH", href: "/rreth-nesh" },
  { label: "REZERVO TANI", href: "/rezervo" },
  { label: "KONTAKTI", href: "/kontakt" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/motratbinjakerestaurant",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/motratbinjakerestaurant",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@motratbinjake",
  },
] as const;
