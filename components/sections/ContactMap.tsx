import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/constants/site";

export function ContactMap() {
  return (
    <section className="w-full overflow-hidden" aria-label="Lokacioni në hartë">
      <Reveal>
        <iframe
          title={`Harta — ${SITE.name}`}
          src={SITE.mapsEmbedSrc}
          className="block h-[min(70vh,560px)] min-h-[280px] w-full border-0 contrast-[0.9] saturate-[0.7] invert-[0.92] hue-rotate-180 lg:h-[min(70vh,620px)] lg:min-h-[480px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </Reveal>
    </section>
  );
}
