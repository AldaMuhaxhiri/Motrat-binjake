import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

const SPECIALTIES = [
  {
    image: "/tavekosi.svg",
    name: "Tavë Kosi Elbasani",
    price: "€ 12.50",
  },
  {
    image: "/fli.svg",
    name: "Fli me Saç",
    price: "€ 15.00",
  },
  {
    image: "/meze.svg",
    name: "Meze e Zgjedhur",
    price: "€ 9.00",
  },
] as const;

export function Specialties() {
  return (
    <Section id="menu" spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)]">
              Selected
            </p>
            <Heading as="h2" size="md" className="italic font-normal">
              Seasonal Specialties
            </Heading>
          </div>

          <Link
            href="#menu"
            className="w-fit border-b border-[var(--secondary)] pb-1 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] transition-opacity hover:opacity-80"
          >
            Explore Full Menu
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SPECIALTIES.map((item) => (
            <article key={item.name} className="flex flex-col gap-4">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="text-center">
                <h3 className="mb-1 text-sm uppercase tracking-[0.12em] text-white sm:text-base">
                  {item.name}
                </h3>
                <p className="text-sm text-[var(--secondary)]">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
