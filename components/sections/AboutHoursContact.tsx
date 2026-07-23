import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/constants/site";

const HOURS = [
  { day: "Hënë", time: "7:00 AM - 12:00 PM" },
  { day: "Martë", time: "7:00 AM - 12:00 PM" },
  { day: "Mërkurë", time: "7:00 AM - 12:00 PM" },
  { day: "Enjte", time: "7:00 AM - 12:00 PM" },
  { day: "Premte", time: "7:00 AM - 12:00 PM" },
  { day: "Shtunë", time: "7:00 AM - 12:00 PM" },
  { day: "Dielë", time: "7:00 AM - 12:00 PM" },
] as const;

export function AboutHoursContact() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:text-xs">
              Vendi ku koha ndalon
            </p>
            <Heading as="h2" size="md" className="mb-8 font-normal sm:mb-10">
              Orari i Punës
            </Heading>

            <ul className="flex flex-col">
              {HOURS.map((item) => (
                <li
                  key={item.day}
                  className="flex items-center justify-between gap-4 border-b border-white/10 py-4 text-sm text-white sm:text-base"
                >
                  <span>{item.day}</span>
                  <span className="text-white/80">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:text-xs">
              Na kontaktoni
            </p>
            <Heading as="h2" size="md" className="mb-8 font-normal sm:mb-10">
              Na Gjeni Këtu
            </Heading>

            <div className="mb-10 space-y-5 text-sm sm:text-base">
              <p>
                <span className="mr-2 uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Adresa
                </span>
                <span className="text-white">{SITE.address}</span>
              </p>
              <p>
                <span className="mr-2 uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Telefoni
                </span>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="text-white transition-opacity hover:opacity-80"
                >
                  {SITE.phone}
                </a>
              </p>
              <p>
                <span className="mr-2 uppercase tracking-[0.18em] text-[var(--secondary)]">
                  E-mail
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all text-white transition-opacity hover:opacity-80"
                >
                  {SITE.email}
                </a>
              </p>
            </div>

            <div className="rounded-md border border-white/10 p-6 sm:p-8">
              <h3 className="mb-3 text-xl text-white sm:text-2xl">
                Dëshironi një tryezë të rezervuar?
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-white/70 sm:text-base">
                Siguroni vendin tuaj për një mbrëmje të paharrueshme
                gastronomike.
              </p>
              <Button variant="primary" href="/rezervo">
                Rezervo Tani
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
