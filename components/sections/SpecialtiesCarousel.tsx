"use client";

import Image from "next/image";

type SpecialtyItem = {
  image: string;
  name: string;
  price: string;
};

type SpecialtiesCarouselProps = {
  items: readonly SpecialtyItem[];
};

export function SpecialtiesCarousel({ items }: SpecialtiesCarouselProps) {
  const loopItems = [...items, ...items];

  return (
    <div
      className="group relative w-full overflow-hidden"
      aria-label="Specialitete sezonale"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--primary)] to-transparent sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--primary)] to-transparent sm:w-16" aria-hidden="true" />

      <div className="flex w-max animate-specialties-scroll gap-6 group-hover:[animation-play-state:paused] sm:gap-8 lg:gap-10 xl:gap-24">
        {loopItems.map((item, index) => (
          <article
            key={`${item.name}-${index}`}
            className="w-[min(72vw,18rem)] shrink-0 sm:w-[20rem] lg:w-[22rem] xl:w-[25rem]"
          >
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 72vw, 25rem"
                draggable={false}
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
