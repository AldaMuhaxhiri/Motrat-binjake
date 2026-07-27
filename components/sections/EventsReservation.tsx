import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const EVENTS = [
  {
    image: "/event-private.jpg",
    title: "Darkat Private",
    description:
      "Krijoni kujtime të paharrueshme me miqtë tuaj në ambientet tona ekskluzive, të kuruara deri në detajin më të imët.",
  },
  {
    image: "/event-engagement.jpg",
    title: "Fejesa/Martesa",
    description:
      "Zbuloni aromën e pasur të verërave më të mira lokale dhe ndërkombëtare, të shoqëruara me meze tradicionale shqiptare.",
  },
  {
    image: "/event-live-music.jpg",
    title: "Muzikë Live Akustike",
    description:
      "Përjetoni tingujt e ngrohtë të muzikës akustike live gjatë fundjavës, ndërsa shijoni menunë tonë të pasur gastronomi.",
  },
] as const;

const fieldClassName =
  "t-body w-full border-b border-[rgba(181,113,88,0.3)] bg-transparent pb-2 font-light text-white placeholder:text-[#94acc880] outline-none transition-colors focus:border-[var(--secondary)]";

export function EventsReservation() {
  return (
    <section className="border-y border-white/[0.05] bg-[var(--primary)]">
      <Section spacing="lg">
        <Container>
          <div className="mb-12 max-w-[680px] lg:mb-20">
            <p className="t-eyebrow mb-5 font-medium uppercase tracking-[0.5em] text-[var(--secondary)]">
              Eksperienca Ekskluzive
            </p>
            <h2 className="t-title font-serif italic leading-tight text-white">
              Ngjarjet &amp; Organizimet tona
            </h2>
            <p className="t-body mt-5 font-light leading-relaxed tracking-wide text-[#e5d9c4]">
              Nga mbrëmjet intime me muzikë të zgjedhur shqiptare, te degustimi
              i verërave tona të vjetra dhe darkat private të organizuara nën
              mbikëqyrjen e shefit tonë.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-6 xl:gap-10">
            {EVENTS.map((event, index) => (
              <article
                key={event.title}
                className={index === 1 ? "md:pt-12" : undefined}
              >
                <div className="relative h-80 overflow-hidden sm:h-96 xl:h-[400px]">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[var(--primary)]/40" aria-hidden="true" />
                </div>
                <h3 className="t-card-title mt-6 font-serif italic text-white">
                  {event.title}
                </h3>
                <p className="t-body mt-2 font-light leading-relaxed text-[#e5d9c4]">
                  {event.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <div className="grid items-center gap-12 xl:grid-cols-2 xl:gap-20">
            <div>
              <p className="t-eyebrow font-medium uppercase tracking-[0.5em] text-[var(--secondary)]">
                Rezervoni Tavolinën Tuaj
              </p>
              <h2 className="t-title mt-5 font-serif italic leading-tight text-white">
                Një vend i rezervuar
                <br />
                për artin e shijes
              </h2>
              <div className="mt-8 hidden max-w-xl space-y-6 md:block">
                <p className="t-body font-light leading-relaxed text-[#e5d9c4]">
                  Na lejoni t&apos;ju përgatisim një mbrëmje madhështore ku tradita
                  shqiptare shkrihet me profesionalizmin dhe komoditetin modern.
                </p>
                <div className="space-y-2">
                  <p className="t-eyebrow font-medium uppercase tracking-[0.25em] text-[var(--secondary)]">
                    — Kontakt dhe asistencë
                  </p>
                  <p className="t-card-title font-serif italic text-white">
                    Telefon: +383 44 45 45 45
                  </p>
                  <p className="t-card-title break-words font-serif italic text-white">
                    Email: rezervimet@motratbinjake.com
                  </p>
                </div>
              </div>
            </div>

            <form
              action="https://formsubmit.co/motratbinjake.office@gmail.com"
              method="post"
              className="border border-white/[0.05] bg-[#09151c] p-6 sm:p-10 xl:p-12"
            >
              <input
                type="hidden"
                name="_subject"
                value="Rezervim i ri nga faqja kryesore"
              />
              <input type="hidden" name="_template" value="table" />
              <h3 className="t-title font-serif italic text-white">
                Detajet e Rezervimit
              </h3>
              <div className="mt-8 grid gap-7">
                <label className="grid gap-2">
                  <span className="t-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--secondary)]">
                    Emri &amp; Mbiemri
                  </span>
                  <input className={fieldClassName} name="name" placeholder="P.sh. Kastriot Berisha" />
                </label>
                <div className="grid gap-7 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="t-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--secondary)]">
                      Numri i të ftuarve
                    </span>
                    <input className={fieldClassName} name="guests" placeholder="4 Persona" />
                  </label>
                  <label className="grid gap-2">
                    <span className="t-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--secondary)]">
                      Data
                    </span>
                    <input className={fieldClassName} name="date" placeholder="Zgjidh Datën" />
                  </label>
                </div>
                <div className="grid gap-7 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="t-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--secondary)]">
                      Ora
                    </span>
                    <input className={fieldClassName} name="time" placeholder="20:00" />
                  </label>
                  <label className="grid gap-2">
                    <span className="t-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--secondary)]">
                      Zona e Preferuar
                    </span>
                    <input className={fieldClassName} name="area" placeholder="Mansion / Terrace" />
                  </label>
                </div>
              </div>
              <Button type="submit" className="mt-10 w-full py-5 text-white">
                Rezervo Tavolinën
              </Button>
            </form>
          </div>
        </Container>
      </Section>
    </section>
  );
}
