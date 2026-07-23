import type { Metadata } from "next";

import { ContactMap } from "@/components/sections/ContactMap";
import { ContactPage } from "@/components/sections/ContactPage";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Kontakti",
  description: `Na kontaktoni — ${SITE.name}.`,
};

export default function KontaktRoute() {
  return (
    <>
      <ContactPage />
      <ContactMap />
    </>
  );
}
