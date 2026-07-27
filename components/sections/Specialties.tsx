import Link from "next/link";

import { SpecialtiesCarousel } from "@/components/sections/SpecialtiesCarousel";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

const SPECIALTIES = [
  {
    image: "/specialty-skara.png",
    name: "Pjata e Skarës",
    price: "€ 14.00",
  },
  {
    image: "/specialty-pasta.png",
    name: "Pasta Tradicionale",
    price: "€ 11.00",
  },
  {
    image: "/specialty-tave-kosi.svg",
    name: "Tavë Kosi Elbasani",
    price: "€ 12.50",
  },
  {
    image: "/specialty-meze.svg",
    name: "Meze e Zgjedhur",
    price: "€ 9.00",
  },
  {
    image: "/specialty-fli.svg",
    name: "Fli me Saç",
    price: "€ 15.00",
  },
  {
    image: "/specialty-specialitet.png",
    name: "Specialitet i Shtëpisë",
    price: "€ 13.00",
  },
] as const;

export function Specialties() {
  return (
    <Section id="menu" spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between lg:mb-20 xl:mb-40">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] xl:text-base xl:tracking-[0.4em]">
            Te preferuarat 
            </p>
            <Heading as="h2" size="md" className="italic font-normal xl:text-base">
            Specialitetet            </Heading>
          </div>

          <Link
            href="/menu"
            className="w-fit border-b border-[var(--secondary)] pb-1 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] transition-opacity hover:opacity-80"
          >
            Shiko Menu të Plotë
          </Link>
        </div>
      </Container>

      <SpecialtiesCarousel items={SPECIALTIES} />
    </Section>
  );
}
