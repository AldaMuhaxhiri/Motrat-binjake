import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { NAV_LINKS, SITE } from "@/constants/site";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="relative z-10 shrink-0 transition-opacity hover:opacity-80"
          aria-label={SITE.name}
        >
          <img
            src="/logo.svg"
            alt={SITE.name}
            className="h-34 w-auto"
          />
        </Link>
        <nav
          aria-label="Primary"
          className="flex min-w-0 flex-1 items-center justify-end gap-4 overflow-x-auto text-[11px] uppercase tracking-[0.22em] text-white/85 sm:gap-8 sm:text-xs"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
