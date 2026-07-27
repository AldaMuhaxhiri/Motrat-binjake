import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";

export function MenuHero() {
  return (
    <section className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden sm:min-h-[85dvh] lg:min-h-[75dvh] xl:min-h-[70dvh]">
      <Image
        src="/menuhero.svg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
        aria-hidden="true"
      />

      <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pt-20 text-center sm:px-6 lg:max-w-4xl lg:px-8 lg:pt-24">
        <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[var(--secondary)] sm:mb-5 sm:text-xs md:text-sm">
          Restaurant Tradicionale
        </p>

        <h1 className="font-serif text-4xl italic font-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Mirë se Vini
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/90 sm:mt-8 sm:text-base md:text-lg md:leading-relaxed lg:max-w-3xl lg:text-xl">
          Restaurant Motrat Binjake është një restorant tradicional që ruan dhe
          përcjell shijen autentike të kuzhinës shqiptare. Çdo pjatë përgatitet
          me kujdes, me receta tradicionale dhe përbërës të freskët, për të
          garantuar cilësi të qëndrueshme.
        </p>
      </Reveal>
    </section>
  );
}
