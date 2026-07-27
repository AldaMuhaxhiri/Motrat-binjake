import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const FEATURES = [
  {
    image: "/test2.png",
    imageAlt: "Ambienti modern i restorantit Motrat Binjake",
    label: "Ambient Modern",
    title: "Gatime Tradicionale",
    description:
      "Një ambient i ngrohtë dhe mikpritës, i krijuar për dreka familjare, darka me miq dhe momente të veçanta.",
    imageClassName: "aspect-[440/645]",
    offsetClassName: "",
  },
  {
    image: "/test.png",
    imageAlt: "Chef duke gatuar me flakë në kuzhinë",
    label: "Staf i Specializuar",
    title: "Përkushtim në çdo detaj",
    description:
      "Stafi ynë profesional kujdeset që çdo vizitë të shoqërohet me shërbim të përzemërt, korrekt dhe një përvojë të këndshme.",
    imageClassName: "aspect-[440/645]",
    offsetClassName: "",
  },
] as const;

export function About() {
  return (
    <Section id="rreth-nesh" spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20 lg:mb-20">
          <p className="t-eyebrow mb-5 uppercase tracking-[0.3em] text-[var(--secondary)]">
            Restaurant Tradicional • Prishtinë
          </p>
          <p className="t-body mx-auto max-w-2xl italic leading-relaxed text-white/75 xl:max-w-3xl xl:font-[var(--font-playfair)]">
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
                {/* <p className="t-eyebrow uppercase tracking-[0.28em] text-[var(--secondary)]">
                  — {feature.label}
                </p> */}
                <Heading as="h3" size="sm" className="font-normal">
                  {feature.title}
                </Heading>
                <p className="t-body max-w-md leading-relaxed text-white/65 lg:max-w-lg">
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
