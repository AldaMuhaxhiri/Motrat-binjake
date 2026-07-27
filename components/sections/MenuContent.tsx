import Image from "next/image";

import type { MenuCategoryContent, MenuGroup, MenuItem } from "@/constants/menu";
import { cn } from "@/lib/cn";

function MenuItemRow({
  item,
  showDivider,
}: {
  item: MenuItem;
  showDivider?: boolean;
}) {
  return (
    <li
      className={cn(
        "w-full pb-8 sm:pb-10 lg:pb-7",
        showDivider && "border-b border-white/10",
      )}
    >
      <div className="flex items-baseline justify-between gap-4 sm:gap-6">
        <h3 className="font-serif text-left text-[11px] font-normal uppercase tracking-[0.1em] text-white sm:text-xs md:text-sm lg:text-lg">
          {item.name}
        </h3>
        <span className="shrink-0 text-[11px] tabular-nums tracking-[0.08em] text-[var(--secondary)] sm:text-xs md:text-sm lg:text-base">
          {item.price}
        </span>
      </div>
      {item.description ? (
        <p className="mt-2 max-w-xl text-left text-sm leading-relaxed text-white/55 sm:text-[0.9375rem] lg:max-w-2xl">
          {item.description}
        </p>
      ) : null}
    </li>
  );
}

function MenuGroupBlock({
  group,
  className,
}: {
  group: MenuGroup;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6 md:max-w-3xl lg:max-w-4xl xl:max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <p className="mb-3 text-[11px] uppercase tracking-[0.32em] text-[var(--secondary)] sm:mb-4 sm:text-xs">
            {group.eyebrow}
          </p>
          <h2 className="font-serif text-3xl italic font-normal text-white sm:text-4xl md:text-5xl lg:text-6xl">
            {group.title}
          </h2>
          <div
            className="mt-5 h-px w-12 bg-white/35 sm:mt-6 sm:w-14"
            aria-hidden="true"
          />
        </div>

        <ul className="mt-12 flex flex-col sm:mt-14">
          {group.items.map((item, index) => (
            <MenuItemRow
              key={item.name}
              item={item}
              showDivider={index < group.items.length - 1}
            />
          ))}
        </ul>
      </div>

      {group.image ? (
        <div className="relative mt-16 aspect-[21/9] w-full overflow-hidden sm:mt-20 md:mt-24 md:aspect-[3/1]">
          <Image
            src={group.image.src}
            alt={group.image.alt}
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      ) : null}
    </div>
  );
}

export function MenuContent({ content }: { content: MenuCategoryContent }) {
  if (content.groups.length === 0) {
    return (
      <div className="px-4 py-16 text-center sm:px-6 sm:py-20 lg:py-24">
        <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 sm:text-xs">
          {content.heading}
        </p>
        <p className="mt-4 text-sm text-white/40">Së shpejti</p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-14 px-4 text-center text-[11px] uppercase tracking-[0.35em] text-white/70 sm:mb-16 sm:px-6 sm:text-xs md:mb-20 lg:mb-16 lg:text-sm">
        {content.heading}
      </p>

      <div className="flex flex-col gap-16 sm:gap-20 md:gap-24 lg:gap-16">
        {content.groups.map((group) => (
          <MenuGroupBlock key={group.title} group={group} />
        ))}
      </div>
    </div>
  );
}
