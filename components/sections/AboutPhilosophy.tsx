import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function AboutPhilosophy() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 xl:gap-20">
          <div className="flex flex-col items-start">
            <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-5 sm:text-xs">
              Kuzhina Jonë &amp; Filozofia
            </p>
            <Heading
              as="h2"
              size="md"
              className="mb-6 max-w-xl font-normal leading-snug lg:mb-8"
            >
              Një ndërthurje e përkryer mes historisë dhe elegancës bashkëkohore.
            </Heading>
            <div className="mb-8 max-w-lg space-y-4 text-sm leading-relaxed text-white/75 sm:mb-10 sm:text-base">
              <p>
                Ne ju ofrojmë kuzhinë autentike me shije tradicionale në një
                ambient modern, si dhe një kënd të brendshëm lojërash.
                Kuzhinierët tanë profesional përdorin përbërësit më të mirë për
                të krijuar një shumëllojshmëri të gjerë pjatash tradicionale.
              </p>
              <p>
                Stafi ynë miqësor është gjithmonë i lumtur të ndihmojë me çdo
                pyetje ose kërkesë të veçantë. Shpresojmë t&apos;ju shohim së
                shpejti në restaurantin tonë për një eksperiencë të shijes së
                paharrueshme.
              </p>
            </div>
            <Link
              href="/#menu"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] transition-opacity hover:opacity-80 sm:text-xs"
            >
              Eksploro Menunë
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="w-full">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg">
              <Image
                src="/tradite.svg"
                alt="Specialitete tradicionale të Motrat Binjake"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[var(--secondary)]">
              <span className="h-px w-8 shrink-0 bg-[var(--secondary)]" />
              Traditë dhe pasion në çdo pjatë
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
