export function AboutHero() {
  return (
    <section className="relative flex min-h-[70dvh] items-center justify-center overflow-hidden sm:min-h-[75dvh] lg:min-h-[80dvh]">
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

      <div
        className="absolute inset-0 bg-[#00000091]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center px-4 pt-16 text-center">
        <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5 sm:text-xs md:text-sm">
          Eksperiencë Unike
        </p>
        <h1 className="text-4xl italic font-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Rreth Nesh
        </h1>
        <div
          className="mt-5 h-px w-12 bg-[var(--secondary)] sm:mt-6 sm:w-14"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
