import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { ReservationHero } from "@/components/sections/ReservationHero";
import { ReservationMenuPromo } from "@/components/sections/ReservationMenuPromo";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Rezervo Tani",
  description: `Rezervoni tavolinën tuaj te ${SITE.name}.`,
};

export default function RezervoPage() {
  return (
    <>
      <ReservationHero />
      <ReservationMenuPromo />
      <ContactSection />
    </>
  );
}
