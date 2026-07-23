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
  { label: "Menu", href: "/#menu" },
  { label: "Rezervo tani", href: "/rezervo" },
  { label: "Rreth nesh", href: "/rreth-nesh" },
  { label: "Contact", href: "/kontakt" },
] as const;

export const FOOTER_LINKS = [
  { label: "The Menu", href: "/#menu" },
  { label: "Private Events", href: "/rezervo" },
  { label: "Contact", href: "/kontakt" },
] as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
] as const;
