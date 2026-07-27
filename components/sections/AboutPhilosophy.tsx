import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function AboutPhilosophy() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)] lg:py-[120px]">
      <Container>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
          <div className="flex flex-col items-start">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-5 sm:text-xs lg:text-[13px] lg:tracking-[0.3em]">
              Kuzhina Jonë &amp; Filozofia
            </p>
            <Heading
              as="h2"
              size="md"
              className="mb-6 max-w-xl font-normal leading-snug lg:mb-8 lg:max-w-none lg:text-[36px]"
            >
              Traditë familjare,
              <br />
              shije që na bashkojnë
            </Heading>
            <div className="mb-8 max-w-lg space-y-5 text-sm leading-relaxed text-white/80 sm:mb-10 sm:text-base lg:max-w-none lg:text-base lg:leading-7">
              <p>
                Motrat Binjake është një biznes familjar i krijuar nga dashuria
                për gatimet tradicionale dhe mikpritjen shqiptare. Synimi ynë
                është të krijojmë një vend ku çdo mysafir ndihet i mirëpritur
                dhe pjesë e familjes sonë.
              </p>
              <p>
                Recetat autentike, përbërësit e freskët dhe përkushtimi në çdo
                detaj janë zemra e kuzhinës sonë. Në një ambient të ngrohtë e
                familjar, ju mirëpresim të shijoni ushqimin e mirë dhe të krijoni
                kujtime të bukura me njerëzit tuaj.
              </p>
              <p>
                Stafi ynë miqësor është gjithmonë i lumtur të ndihmojë me çdo
                pyetje ose kërkesë të veçantë. Shpresojmë t&apos;ju shohim së
                shpejti në restaurantin tonë për një eksperiencë të shijes së
                paharrueshme.
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--secondary)] transition-opacity hover:opacity-80 sm:text-xs"
            >
              Eksploro Menunë
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="w-full">
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src="/tradite.svg"
                alt="Specialitete tradicionale të Motrat Binjake"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white">
              <span className="h-px w-8 shrink-0 bg-[var(--secondary)]" />
              Traditë dhe pasion në çdo pjatë
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
