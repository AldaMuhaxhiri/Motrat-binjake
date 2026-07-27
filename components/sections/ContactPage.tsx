import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Textarea } from "@/components/ui/Textarea";
import { SITE } from "@/constants/site";

const CONTACT_DETAILS = [
  {
    label: "Adresa",
    content: SITE.address,
    href: SITE.mapsUrl,
    external: true,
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

export function ContactPage() {
  return (
    <Section reveal={false} className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-36 lg:pb-24 xl:pt-40">
      <Container>
        <Reveal>
        <div className="mb-14 text-center sm:mb-16 lg:mb-20">
          <p className="t-eyebrow mb-4 uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5">
            Na kontaktoni çdo kohë
          </p>
          <h1 className="t-title font-serif italic font-normal text-white">
            Kontakti
          </h1>
          <div
            className="mx-auto mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6 sm:w-14"
            aria-hidden="true"
          />
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10 xl:max-w-6xl xl:gap-12">
          <div className="flex flex-col p-6 sm:p-8 lg:justify-center lg:p-10">

      

            <div className="t-body space-y-5">
              {CONTACT_DETAILS.map((detail) => (
                <div key={detail.label}>
                  <p className="t-eyebrow mb-1 uppercase tracking-[0.24em] text-[var(--secondary)]">
                    {detail.label}
                  </p>
                  <a
                    href={detail.href}
                    {...("external" in detail && detail.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-white transition-opacity hover:opacity-80"
                  >
                    {detail.label === "E-mail"
                      ? detail.content.replace("@", "@\u200B")
                      : detail.content}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col rounded-xl border border-white/10 p-6 sm:p-8 lg:p-10">
            <p className="t-eyebrow mb-3 uppercase tracking-[0.28em] text-[var(--secondary)]">
              Na shkruani
            </p>
            <Heading as="h2" size="md" className="mb-6 font-normal sm:mb-8">
              Dërgoni Mesazh
            </Heading>

            <form
              className="flex flex-1 flex-col gap-5"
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
                className="mt-auto h-14 w-full"
              >
                Dërgo
              </Button>
            </form>
          </div>
        </div>
        </Reveal>
      </Container>
    </Section>
  );
}
