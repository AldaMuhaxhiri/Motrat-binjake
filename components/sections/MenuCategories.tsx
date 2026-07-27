"use client";

import { useState, type KeyboardEvent } from "react";

import { MenuContent } from "@/components/sections/MenuContent";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  MENU_CATEGORIES,
  MENU_CONTENT,
  type MenuCategoryId,
} from "@/constants/menu";
import { cn } from "@/lib/cn";

export function MenuCategories() {
  const [active, setActive] = useState<MenuCategoryId>("startera");

  function moveFocus(fromId: MenuCategoryId, direction: 1 | -1) {
    const index = MENU_CATEGORIES.findIndex((category) => category.id === fromId);
    const nextIndex =
      (index + direction + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    const next = MENU_CATEGORIES[nextIndex];
    setActive(next.id);
    document.getElementById(`menu-tab-${next.id}`)?.focus();
  }

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    categoryId: MenuCategoryId,
  ) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(categoryId, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(categoryId, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(MENU_CATEGORIES[0].id);
      document.getElementById(`menu-tab-${MENU_CATEGORIES[0].id}`)?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const last = MENU_CATEGORIES[MENU_CATEGORIES.length - 1];
      setActive(last.id);
      document.getElementById(`menu-tab-${last.id}`)?.focus();
    }
  }

  return (
    <Section spacing="md" className="bg-[var(--primary)] pt-10 sm:pt-12">
      <Container>
        <div
          role="tablist"
          aria-label="Kategoritë e menusë"
          className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-4 lg:justify-center lg:gap-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === active;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`menu-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`menu-panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(category.id)}
                onKeyDown={(event) => onTabKeyDown(event, category.id)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em] lg:px-7 lg:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]",
                  isActive
                    ? "border-[var(--secondary)] bg-[var(--secondary)] text-white"
                    : "border-[var(--secondary)] bg-transparent text-[var(--secondary)] hover:bg-[var(--secondary)]/10",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </Container>

      <div
        role="tabpanel"
        id={`menu-panel-${active}`}
        aria-labelledby={`menu-tab-${active}`}
        className="mt-14 sm:mt-16 md:mt-20 lg:mt-12"
      >
        <MenuContent content={MENU_CONTENT[active]} />
      </div>
    </Section>
  );
}
