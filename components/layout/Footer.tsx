import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { FOOTER_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-[var(--primary)]">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div className="flex flex-col items-start">
            <Link
              href="/"
              className="transition-opacity hover:opacity-80"
              aria-label={SITE.name}
            >
              <img
                src="/logobardh.svg"
                alt={SITE.name}
                className="h-32 w-auto sm:h-40 lg:h-48"
              />
            </Link>
            <p className="mt-4 max-w-[16rem] text-[11px] uppercase tracking-[0.18em] text-white/70">
              {SITE.tagline}
            </p>
          </div>

          <div className="flex flex-col items-start">
            <p className="mb-5 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
              Mansion
            </p>
            <ul className="flex flex-col gap-3 text-sm uppercase tracking-[0.16em] text-white">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1 lg:items-end lg:text-right">
            <p className="mb-5 text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
              Location
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/90">
              <p className="max-w-xs lg:ml-auto">{SITE.address}</p>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="transition-opacity hover:opacity-70"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-5 text-[11px] uppercase tracking-[0.18em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Estate {SITE.name}
          </p>
          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
