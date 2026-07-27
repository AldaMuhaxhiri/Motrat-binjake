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
    <Section
      spacing="lg"
      className="border-y border-white/[0.05] bg-[var(--primary)] lg:py-[100px]"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-[120px]">
          <div>
            <p className="t-eyebrow mb-4 font-semibold uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-8 lg:tracking-[0.3em]">
              Vendi ku koha ndalon
            </p>
            <Heading as="h2" size="md" className="mb-8 font-normal sm:mb-10">
              Orari i Punës
            </Heading>

            <ul className="t-body flex max-w-md flex-col text-white">
              {HOURS.map((item, index) => (
                <li
                  key={item.day}
                  className={`flex items-center justify-between gap-6 py-3.5 whitespace-nowrap sm:py-4 ${
                    index !== 0 ? "border-t border-white/[0.08]" : ""
                  }`}
                >
                  <span>{item.day}</span>
                  <time>{item.time}</time>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-eyebrow mb-4 font-semibold uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-8 lg:tracking-[0.3em]">
              Na kontaktoni
            </p>
            <Heading as="h2" size="md" className="mb-8 font-normal sm:mb-10">
              Na Gjeni Këtu
            </Heading>

            <div className="t-body mb-10 grid gap-x-5 gap-y-5 lg:grid-cols-1 lg:gap-y-4">
              <p className="contents">
                <span className="t-eyebrow uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Adresa
                </span>
                <span className="text-white">{SITE.address}</span>
              </p>
              <p className="contents">
                <span className="t-eyebrow uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Telefoni
                </span>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="text-white transition-opacity hover:opacity-80"
                >
                  {SITE.phone}
                </a>
              </p>
              <p className="contents">
                <span className="t-eyebrow uppercase tracking-[0.18em] text-[var(--secondary)]">
                  E-mail
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-white transition-opacity hover:opacity-80"
                >
                  {SITE.email.replace("@", "@\u200B")}
                </a>
              </p>
            </div>

            {/* <div className="max-w-md rounded border border-[rgba(181,113,88,0.2)] p-6 sm:p-8 lg:max-w-lg lg:p-6">
              <h3 className="t-card-title mb-3 font-serif text-white">
                Dëshironi një tryezë të rezervuar?
              </h3>
              <p className="t-body mb-6 leading-relaxed text-white/70">
                Siguroni vendin tuaj për një mbrëmje të paharrueshme
                gastronomike.
              </p>
              <Button variant="primary" href="/rezervo" className="h-10 px-6 text-[var(--primary)]">
                Rezervo Tani
              </Button>
            </div> */}
          </div>
        </div>
      </Container>
    </Section>
  );
}
