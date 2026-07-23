import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative flex h-[80dvh] min-h-[80dvh] items-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/herovideo.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0 bg-[#00000091]"
        aria-hidden="true" 
      />

      <Container className="relative z-10 flex flex-col items-start gap-5 pt-16 sm:gap-6">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--secondary)]">
          Estate 1994
        </p>

        <h1 className="max-w-3xl text-3xl leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="italic">The Art of</span> Culinary
          <br />
          Heritage &amp; Soul
        </h1>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          <Button variant="outline" href="/rreth-nesh">
            The Experience
          </Button>

          <div className="flex items-center gap-3 text-white/80">
            <span
              className="h-px w-8 bg-[var(--secondary)] sm:w-10"
              aria-hidden="true"
            />
            <span className="text-[11px] uppercase tracking-[0.28em]">
              Scroll to explore
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
