import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function ReservationMenuPromo() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="grid items-stretch gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col items-start">
            <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-5 sm:text-xs">
              Përjetoni shijen autentike
            </p>
            <Heading
              as="h2"
              size="md"
              className="mb-6 max-w-xl font-normal leading-snug lg:mb-8 xl:max-w-2xl"
            >
              Menuja jonë ofron një varietet të specialiteteve tradicionale dhe
              të tjera, të përgatitura me përbërës të freskët.
            </Heading>
            <p className="mb-8 max-w-lg text-sm leading-relaxed text-white/70 sm:mb-10 sm:text-base lg:mb-12 lg:max-w-xl lg:text-lg">
              Çdo pjatë në restaurantin tonë tregon një histori të veçantë
              trashëgimie, e përgatitur me pasion dhe me standardet më të larta
              të cilësisë nga shefat tanë të shquar.
            </p>
            <Button variant="outline" href="/menu">
              Shiko Menunë
            </Button>
          </div>

          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-lg md:max-w-lg lg:mx-0 lg:max-w-none lg:aspect-auto">
            <Image
              src="/rezervo.svg"
              alt="Tavolinë e shtruar me specialitete në Motrat Binjake"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
