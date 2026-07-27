import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DateTimePicker } from "@/components/ui/DateTimePicker";
import { Dropdown } from "@/components/ui/Dropdown";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const GUEST_OPTIONS = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => ({
    value: String(count),
    label: `${count} ${count === 1 ? "Person" : "Persona"}`,
  })),
  { value: "10+", label: "10+ Persona" },
];

export function ReservationHero() {
  return (
    <Section reveal={false} className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-32 lg:pb-20 xl:pt-36">
      <Container className="text-center">
        <Reveal>
        <div className="mx-auto mb-10 max-w-4xl sm:mb-12 lg:mb-12">
          <p className="t-eyebrow mb-4 uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-5">
            Rezervime të thjeshta dhe të shpejta
          </p>
          <h2 className="t-title text-balance font-normal leading-snug text-white">
            Plotësoni të dhënat e më poshtme dhe rezervoni vendin tuaj.
          </h2>
          <div
            className="mx-auto mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6"
            aria-hidden="true"
          />
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="mx-auto w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl">
          <form
            className="rounded-xl border border-white/10 p-5 text-left sm:p-6 md:p-8 lg:p-10"
            action="https://formsubmit.co/motratbinjake.office@gmail.com"
            method="post"
          >
            <input
              type="hidden"
              name="_subject"
              value="Rezervim i ri nga Motrat Binjake"
            />
            <input type="hidden" name="_template" value="table" />
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
              <Input
                id="emri"
                name="emri"
                label="Emri"
                placeholder="Shkruani emrin tuaj..."
                required
                autoComplete="given-name"
              />
              <Input
                id="mbiemri"
                name="mbiemri"
                label="Mbiemri"
                placeholder="Shkruani mbiemrin tuaj..."
                required
                autoComplete="family-name"
              />
              <Input
                id="telefoni"
                name="telefoni"
                type="tel"
                label="Numri Kontaktues"
                placeholder="+383 44 000 000"
                required
                autoComplete="tel"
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
              <Dropdown
                name="persona"
                label="Nr i Personave"
                options={GUEST_OPTIONS}
                defaultValue="4"
                required
              />
              <DateTimePicker name="dataOra" label="Data dhe Ora" required />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="mt-6 h-12 w-full sm:mt-8 sm:h-14 lg:h-16"
            >
              Rezervo Tani
            </Button>
          </form>

          <p className="t-body mt-5 text-center leading-relaxed text-white/70 sm:mt-6">
            * Ju lutemi vini re: Rezervimi juaj do të konfirmohet gjithashtu
            nëpërmjet e-mailit ose telefonit brenda pak minutave.
          </p>
        </div>
        </Reveal>
      </Container>
    </Section>
  );
}
