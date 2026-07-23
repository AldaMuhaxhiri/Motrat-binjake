import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const FEATURES = [
  {
    image: "/ambient.svg",
    imageAlt: "Ambienti modern i restorantit Motrat Binjake",
    label: "Ambient Modern",
    title: "Gatime Tradicionale",
    description:
      "Honoring centuries-old recipes with ingredients sourced from our private local estates.",
    imageClassName: "aspect-[3/4]",
    offsetClassName: "",
  },
  {
    image: "/kuzhina.svg",
    imageAlt: "Chef duke gatuar me flakë në kuzhinë",
    label: "Staf i Specializuar",
    title: "Ambient Modern",
    description:
      "Where architectural silence meets the warmth of historical Albanian roots.",
    imageClassName: "aspect-[4/5]",
    offsetClassName: "md:mt-24",
  },
] as const;

export function About() {
  return (
    <Section
      id="rreth-nesh"
      spacing="lg"
      className="bg-[var(--primary)]"
    >
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:text-xs">
            Restaurant Tradicional • Prishtinë
          </p>
          <Heading as="h2" size="lg" className="mb-5 italic font-normal">
            Shije Tradicionale, Mikpritje Shqiptare
          </Heading>
          <p className="mx-auto max-w-2xl text-base italic leading-relaxed text-white/75 sm:text-lg">
            Përjetoni gatimet tradicionale, të përgatitura me kujdes dhe të
            shërbyera në një ambient të ngrohtë e familjar.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {FEATURES.map((feature) => (
            <article
              key={feature.label}
              className={cn("flex flex-col gap-5", feature.offsetClassName)}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  feature.imageClassName,
                )}
              >
                <Image
                  src={feature.image}
                  alt={feature.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
                  — {feature.label}
                </p>
                <Heading as="h3" size="sm" className="font-normal">
                  {feature.title}
                </Heading>
                <p className="max-w-sm text-sm leading-relaxed text-white/65">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
