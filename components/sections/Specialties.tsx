import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

const SPECIALTIES = [
  {
    image: "/specialty-tave-kosi.jpg",
    name: "Tavë Kosi Elbasani",
    price: "€ 12.50",
  },
  {
    image: "/specialty-meze.jpg",
    name: "Meze e Zgjedhur",
    price: "€ 9.00",
  },
  {
    image: "/specialty-fli.jpg",
    name: "Fli me Saç",
    price: "€ 15.00",
  },
] as const;

export function Specialties() {
  return (
    <Section id="menu" spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between lg:mb-20 xl:mb-40">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] xl:text-base xl:tracking-[0.4em]">
              Selected
            </p>
            <Heading as="h2" size="md" className="italic font-normal xl:text-base">
              Seasonal Specialties
            </Heading>
          </div>

          <Link
            href="/menu"
            className="w-fit border-b border-[var(--secondary)] pb-1 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] transition-opacity hover:opacity-80"
          >
            Explore Full Menu
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 xl:gap-24">
          {SPECIALTIES.map((item) => (
            <article key={item.name} className="mx-auto flex w-full max-w-[25rem] flex-col gap-4 xl:max-w-none">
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
                <h3 className="mb-1 font-serif text-sm uppercase tracking-[0.12em] text-white sm:text-base lg:text-lg xl:pt-4 xl:text-[18px]">
                  {item.name}
                </h3>
                <p className="text-sm text-[var(--secondary)] xl:text-base xl:tracking-[0.2em]">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
