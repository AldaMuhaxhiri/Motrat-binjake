import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function KidsArea() {
  const images = [
    { src: "/kids-collage-1.jpg", alt: "Këndi i lojërave në Motrat Binjake" },
    { src: "/kids-collage-2.jpg", alt: "" },
    { src: "/kids-collage-3.jpg", alt: "" },
    { src: "/kids-collage-4.jpg", alt: "" },
    { src: "/kids-collage-5.jpg", alt: "" },
  ];

  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="flex flex-col gap-6 xl:gap-12">
          <div className="grid gap-2 sm:gap-3 xl:gap-[17px]">
            <div className="grid h-[42vw] max-h-[368px] grid-cols-[1.74fr_1fr] gap-2 sm:gap-3 xl:gap-[17px]">
              {images.slice(0, 2).map((image) => (
                <div key={image.src} className="relative overflow-hidden">
                  <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 1280px) 70vw, 650px" />
                  <div className="absolute inset-0 bg-[var(--primary)]/40" aria-hidden="true" />
                </div>
              ))}
            </div>
            <div className="grid h-[30vw] max-h-[260px] grid-cols-[.76fr_1fr_.76fr] gap-2 sm:gap-3 xl:gap-[17px]">
              {images.slice(2).map((image) => (
                <div key={image.src} className="relative overflow-hidden">
                  <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 1280px) 34vw, 400px" />
                  <div className="absolute inset-0 bg-[var(--primary)]/40" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex max-w-xl flex-col gap-3 xl:max-w-[440px] xl:px-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] xl:text-base xl:tracking-[0.3em]">
              — Femijet
            </p>
            <Heading as="h2" size="md" className="font-normal xl:text-base">
              Kendi i Lojrave
            </Heading>
            <p className="text-sm leading-relaxed text-white/65 sm:text-base xl:text-base xl:leading-[26px]">
              Një hapësirë e dedikuar për argëtimin e më të vegjëlve, që
              familjet të shijojnë kohën e tyre me qetësi.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
