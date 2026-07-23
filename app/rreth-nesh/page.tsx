import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/AboutHero";
import { AboutHoursContact } from "@/components/sections/AboutHoursContact";
import { AboutPhilosophy } from "@/components/sections/AboutPhilosophy";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Rreth Nesh",
  description: `Mësoni më shumë për ${SITE.name} — eksperiencë unike gastronomike.`,
};

export default function RrethNeshPage() {
  return (
    <>
      <AboutHero />
      <AboutPhilosophy />
      <AboutHoursContact />
    </>
  );
}
