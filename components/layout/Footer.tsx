import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FOOTER_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-[var(--primary)]">
      <Container className="py-14 sm:py-16 lg:py-20 xl:pt-[161px] xl:pb-20">
        <Reveal>
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 xl:grid-cols-4 xl:gap-12">
          <div className="flex flex-col items-start">
            <Link
              href="/"
              className="transition-opacity hover:opacity-80"
              aria-label={SITE.name}
            >
              <Image
                src="/logobardh.svg"
                alt={SITE.name}
                width={192}
                height={96}
                className="h-20 w-auto sm:h-24 lg:h-28 xl:hidden"
              />
              <span className="hidden text-[12px] font-serif font-light uppercase tracking-[0.2em] text-white xl:block">
                Motrat Binjake
              </span>
            </Link>
            <p className="mt-4 max-w-[16rem] text-[12px] uppercase tracking-[0.18em] text-white/70 lg:max-w-sm xl:mt-12 xl:max-w-[12.5rem] xl:tracking-[0.2em]">
              {SITE.tagline}
            </p>
          </div>

          <div className="flex flex-col items-start">
            <p className="mb-5 text-[12px] uppercase tracking-[0.28em] text-[var(--secondary)]">
              Mansion
            </p>
            <ul className="flex flex-col gap-3 text-[12px] uppercase tracking-[0.16em] text-white/40">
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

          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1 lg:items-end lg:text-right xl:col-span-2">
            <p className="mb-5 text-[12px] uppercase tracking-[0.28em] text-[var(--secondary)]">
              Location
            </p>
            <div className="flex flex-col gap-2 text-[12px] text-white/60 xl:tracking-[0.1em]">
              <p className="max-w-xs lg:ml-auto lg:max-w-sm">{SITE.address}</p>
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

      <div className="border-t border-white/[0.05]">
        <Container className="flex flex-col gap-4 py-5 text-[12px] uppercase tracking-[0.3em] text-white/20 sm:flex-row sm:items-center sm:justify-between">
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
