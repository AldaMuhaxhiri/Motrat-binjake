import type { Metadata } from "next";

import { MenuCategories } from "@/components/sections/MenuCategories";
import { MenuHero } from "@/components/sections/MenuHero";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Menu",
  description: `Eksploroni menunë e ${SITE.name} — shije autentike të kuzhinës shqiptare.`,
};

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <MenuCategories />
    </>
  );
}
