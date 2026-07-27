import { Reveal } from "@/components/ui/Reveal";

export function AboutHero() {
  return (
    <section className="relative flex min-h-[70dvh] items-center justify-center overflow-hidden sm:min-h-[75dvh] lg:min-h-[600px] lg:py-24">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/rrethnesh.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[#00000093]" aria-hidden="true" />

      <Reveal className="relative z-10 flex max-w-4xl flex-col items-center px-4 pt-20 text-center lg:pt-[90px]">
        <p className="t-eyebrow mb-4 uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5 lg:tracking-[0.5em]">
          Eksperiencë Unike
        </p>
        <h1 className="t-title font-serif italic font-normal text-white lg:tracking-[-0.02em]">
          Rreth Nesh
        </h1>
        <div
          className="mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6 sm:w-14"
          aria-hidden="true"
        />
      </Reveal>
    </section>
  );
}
