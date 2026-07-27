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
      "Një ambient i ngrohtë dhe mikpritës, i krijuar për dreka familjare, darka me miq dhe momente të veçanta.",
    imageClassName: "aspect-[440/645]",
    offsetClassName: "",
  },
  {
    image: "/kuzhina.svg",
    imageAlt: "Chef duke gatuar me flakë në kuzhinë",
    label: "Staf i Specializuar",
    title: "Përkushtim në çdo detaj",
    description:
      "Stafi ynë profesional kujdeset që çdo vizitë të shoqërohet me shërbim të përzemërt, korrekt dhe një përvojë të këndshme.",
    imageClassName: "aspect-[440/549]",
    offsetClassName: "md:mt-16 xl:mt-24",
  },
] as const;

export function About() {
  return (
    <Section id="rreth-nesh" spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20 lg:mb-20">
          <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[var(--secondary)] sm:text-[11px]">
            Restaurant Tradicional • Prishtinë
          </p>
          <p className="mx-auto max-w-2xl text-base italic leading-relaxed text-white/75 sm:text-[17px] xl:max-w-3xl xl:font-[var(--font-playfair)] xl:text-lg xl:leading-8">
            Te Motrat Binjake, çdo pjatë përgatitet me kujdes sipas recetave
            tradicionale shqiptare. Përjetoni shijen autentike të kuzhinës sonë
            në një ambient të ngrohtë dhe familjar.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-12 lg:gap-20 xl:gap-40">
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
                <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] xl:text-base xl:tracking-[0.3em]">
                  — {feature.label}
                </p>
                <Heading as="h3" size="sm" className="font-normal xl:text-base">
                  {feature.title}
                </Heading>
                <p className="max-w-md text-sm leading-relaxed text-white/65 lg:max-w-lg lg:text-base xl:text-base xl:leading-[26px]">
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
