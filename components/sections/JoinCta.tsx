import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export function JoinCta() {
  return (
    <Section spacing="md" className="bg-[var(--primary)]">
      <Container className="flex flex-col items-center text-center">
        <Heading as="h2" size="lg" className="mb-10 italic font-normal sm:mb-12">
          Bashkohuni me ne.
        </Heading>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 xl:gap-6">
          <Button variant="outline" href="/menu" size="lg">
            Zbulo Menunë
          </Button>
          <Button variant="outlineLight" href="/rezervo" size="lg">
            Rezervo Tavolinën
          </Button>
        </div>
      </Container>
    </Section>
  );
}
