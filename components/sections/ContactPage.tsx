import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Textarea } from "@/components/ui/Textarea";
import { SITE } from "@/constants/site";

export function ContactPage() {
  return (
    <Section className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-36 lg:pb-24 xl:pt-40">
      <Container>
        <div className="mb-14 text-center sm:mb-16 lg:mb-20">
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5 sm:text-xs">
            Na kontaktoni çdo kohë
          </p>
          <h1 className="font-serif text-4xl italic font-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Kontakti
          </h1>
          <div
            className="mx-auto mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6 sm:w-14"
            aria-hidden="true"
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16 xl:gap-20">
          <div className="flex flex-col gap-12 sm:gap-14 lg:gap-10">
            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] sm:text-xs">
                Detajet Tona
              </p>
              <Heading as="h2" size="md" className="mb-6 font-normal sm:mb-8">
                Na Gjeni Këtu
              </Heading>

              <div className="space-y-5 text-sm sm:text-base lg:text-lg">
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-[0.24em] text-[var(--secondary)]">
                    Adresa
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white transition-opacity hover:opacity-80"
                  >
                    {SITE.address}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-[0.24em] text-[var(--secondary)]">
                    Telefoni
                  </p>
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="text-white transition-opacity hover:opacity-80"
                  >
                    {SITE.phone}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-[0.24em] text-[var(--secondary)]">
                    E-mail
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-white transition-opacity hover:opacity-80"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] sm:text-xs">
                Vendi ku koha ndalon
              </p>
              <Heading as="h2" size="md" className="mb-6 font-normal sm:mb-8">
                Orari i Punës
              </Heading>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 py-4 text-sm text-white sm:text-base lg:text-lg">
                <span>Hënë - Dielë</span>
                <span className="text-white/80">7:00 AM - 12:00 PM</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6 sm:p-8 lg:p-10">
            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] sm:text-xs">
              Na shkruani
            </p>
            <Heading as="h2" size="md" className="mb-6 font-normal sm:mb-8">
              Dërgoni Mesazh
            </Heading>

            <form
              className="flex flex-col gap-5"
              action="https://formsubmit.co/motratbinjake.office@gmail.com"
              method="post"
            >
              <input
                type="hidden"
                name="_subject"
                value="Mesazh i ri nga faqja e kontaktit"
              />
              <input type="hidden" name="_template" value="table" />
              <Input
                id="emri"
                name="emri"
                label="Emri"
                placeholder="Shkruani emrin tuaj të plotë..."
                required
                autoComplete="name"
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="shembull@domain.com"
                required
                autoComplete="email"
              />
              <Textarea
                id="mesazhi"
                name="mesazhi"
                label="Mesazhi"
                placeholder="Shkruani mesazhin tuaj këtu..."
                required
                rows={5}
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-2 h-14 w-full"
              >
                Dërgo
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
