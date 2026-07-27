import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FOOTER_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[var(--primary)]">
      <Container className="py-10 sm:py-12 lg:py-16 xl:pt-20 xl:pb-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_2fr] xl:gap-12">
            <div>
            <div className="flex items-center">
  <Link
    href="/"
    aria-label={SITE.name}
    className="relative -translate-y-3 transition-opacity hover:opacity-80 xl:-translate-y-5"
  >
    <img
      src="/logobardh.svg"
      alt={SITE.name}
      className="h-28 w-auto sm:h-32 lg:h-40 xl:h-48"
    />
  </Link>
</div>
            </div>

            <div>
              <p className="mb-5 text-[12px] uppercase tracking-[0.28em] text-[var(--secondary)]">
                Mansion
              </p>

              <ul className="space-y-3 text-[12px] uppercase tracking-[0.16em] text-white/40">
                {FOOTER_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="transition-opacity hover:opacity-70"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:text-right">
              <p className="mb-5 text-[12px] uppercase tracking-[0.28em] text-[var(--secondary)]">
                Location
              </p>

              <div className="space-y-2 text-[12px] text-white/60 xl:tracking-[0.1em]">
                <p className="max-w-xs lg:ml-auto lg:max-w-sm">
                  {SITE.address}
                </p>

                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="transition-opacity hover:opacity-70"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <div className="border-t border-white/5">
        <Container className="flex flex-col gap-4 py-5 text-[12px] uppercase tracking-[0.3em] text-white/20 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>

          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                {label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}