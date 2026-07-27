"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { NAV_LINKS, SITE } from "@/constants/site";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrolledState = () => setIsScrolled(window.scrollY > 8);

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,backdrop-filter] duration-300 ${
        isMenuOpen ? "bg-[#0c1c25]" : isScrolled ? "backdrop-blur-sm" : ""
      }`}
    >
      <Container className="relative z-20 flex h-16 items-center justify-between gap-4 sm:h-20 lg:h-24">
        <Link
          href="/"
          className="relative z-10 shrink-0 transition-opacity hover:opacity-80"
          aria-label={SITE.name}
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="relative block h-14 w-28 overflow-hidden sm:h-14 sm:w-36 lg:h-20 lg:w-44">
            <Image
              src="/logobardh.svg"
              alt={SITE.name}
              width={1314}
              height={114}
              priority
              className="absolute left-1/2 top-1/2 w-[150px] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[170px] lg:w-[205px]"
            />
          </span>
        </Link>

        <button
          type="button"
          className="relative z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--secondary)] hover:text-[var(--secondary)] lg:hidden"
          aria-label={isMenuOpen ? "Mbyll menunë" : "Hap menunë"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">
            {isMenuOpen ? "Mbyll menunë" : "Hap menunë"}
          </span>
          {isMenuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
            >
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-end gap-10 text-[12px] uppercase tracking-[0.22em] text-white/85 lg:flex xl:gap-12 xl:tracking-[0.3em]"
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

      <nav
        id="mobile-navigation"
        aria-label="Mobile primary"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-10 flex min-h-dvh overflow-y-auto bg-[#0c1c25] px-6 pb-12 pt-24 transition-all duration-300 sm:px-8 sm:pb-16 sm:pt-28 lg:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100 pointer-events-auto"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="my-auto mx-auto flex w-full max-w-md flex-col border-y border-white/10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-white/10 py-6 text-center text-[12px] uppercase tracking-[0.28em] text-white transition-colors hover:text-[var(--secondary)]"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
