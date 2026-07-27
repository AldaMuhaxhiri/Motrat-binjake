import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/constants/site";

const CONTACT_CARDS = [
  {
    label: "Adresa",
    content: SITE.address,
  },
  {
    label: "Telefoni",
    content: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
  },
  {
    label: "E-mail",
    content: SITE.email,
    href: `mailto:${SITE.email}`,
  },
] as const;

export function ContactSection() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:text-xs">
            Na kontaktoni
          </p>
          <Heading as="h2" size="lg" className="font-normal">
            Për çdo pyetje apo organizim të veçantë
          </Heading>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3 md:gap-5 lg:gap-8">
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.label}
              className="min-w-0 rounded-md border border-white/10 px-6 py-7 sm:px-7 sm:py-8 lg:px-10 lg:py-10"
            >
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
                {card.label}
              </p>
              {"href" in card && card.href ? (
                <a
                  href={card.href}
                  className="break-words text-sm leading-relaxed text-white transition-opacity hover:opacity-80 sm:text-base lg:text-lg"
                >
                  {card.content}
                </a>
              ) : (
                <p className="text-sm leading-relaxed text-white sm:text-base lg:text-lg">
                  {card.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
