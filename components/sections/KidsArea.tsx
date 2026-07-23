import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function KidsArea() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden sm:mb-8">
          <Image
            src="/lodrat.svg"
            alt="Kendi i lojrave për fëmijë në Motrat Binjake"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1152px"
          />
        </div>

        <div className="flex max-w-xl flex-col gap-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
            — Femijet
          </p>
          <Heading as="h2" size="md" className="font-normal">
            Kendi i Lojrave
          </Heading>
          <p className="text-sm leading-relaxed text-white/65 sm:text-base">
            Honoring centuries-old recipes with ingredients sourced from our
            private local estates.
          </p>
        </div>
      </Container>
    </Section>
  );
}
