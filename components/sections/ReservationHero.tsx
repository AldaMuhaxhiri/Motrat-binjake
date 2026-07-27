import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DateTimePicker } from "@/components/ui/DateTimePicker";
import { Dropdown } from "@/components/ui/Dropdown";
import { Input } from "@/components/ui/Input";
import { Section } from "@/components/ui/Section";

const GUEST_OPTIONS = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => ({
    value: String(count),
    label: `${count} ${count === 1 ? "Person" : "Persona"}`,
  })),
  { value: "10+", label: "10+ Persona" },
];

export function ReservationHero() {
  return (
    <Section className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-32 lg:pb-20 xl:pt-36">
      <Container className="text-center">
        {/* Hero title — full container width */}
        <div className="mb-16 sm:mb-20 lg:mb-16 xl:mb-20">
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5 sm:text-xs md:text-sm">
            Tavolina juaj ju pret
          </p>
          <h1 className="font-serif text-balance text-4xl italic font-normal text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-7xl">
            Rezervo Tani
          </h1>
          <div
            className="mx-auto mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6 sm:w-14 md:mt-8"
            aria-hidden="true"
          />
        </div>

        {/* Instruction copy — full container width, capped line length on huge screens */}
        <div className="mx-auto mb-10 max-w-4xl sm:mb-12 lg:mb-12">
          <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-5 sm:text-xs">
            Rezervime të thjeshta dhe të shpejta
          </p>
          <h2 className="text-balance text-2xl font-normal leading-snug text-white sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-5xl">
            Plotësoni të dhënat e më poshtme dhe rezervoni vendin tuaj.
          </h2>
          <div
            className="mx-auto mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6"
            aria-hidden="true"
          />
        </div>

        {/* Form — grows with viewport, stays proportional to navbar */}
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

          <p className="mt-5 text-center text-xs leading-relaxed text-white/70 sm:mt-6 sm:text-sm">
            * Ju lutemi vini re: Rezervimi juaj do të konfirmohet gjithashtu
            nëpërmjet e-mailit ose telefonit brenda pak minutave.
          </p>
        </div>
      </Container>
    </Section>
  );
}
