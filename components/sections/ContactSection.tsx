import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { SITE } from "@/constants/site";

type ContactCardProps = {
  label: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
  href?: string;
};

function ContactCard({ label, icon, children, className, href }: ContactCardProps) {
  const content = (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-[var(--secondary)]/35 hover:bg-white/[0.04] sm:p-8",
        className,
      )}
    >
      <div
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-[var(--secondary)]/70 via-[var(--secondary)]/30 to-transparent sm:inset-x-8"
        aria-hidden="true"
      />

      <div className="mb-5 flex items-center gap-4 sm:mb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--secondary)]/20 bg-[var(--secondary)]/10 text-[var(--secondary)] transition-colors group-hover:border-[var(--secondary)]/40 group-hover:bg-[var(--secondary)]/15">
          {icon}
        </span>
        <p className="t-eyebrow uppercase tracking-[0.28em] text-[var(--secondary)]">
          {label}
        </p>
      </div>

      <div className="mt-auto">{children}</div>
    </article>
  );

  if (href) {
    const isExternal = href.startsWith("http");

    return (
      <a
        href={href}
        className="block h-full"
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  return content;
}

const icons = {
  location: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  phone: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M6.5 4.8c.2-1 1.1-1.6 2-1.4l1.8.4c.8.2 1.4.8 1.5 1.6l.3 2.1c.1.9-.4 1.7-1.2 2l-1.5.7a11 11 0 0 0 5.8 5.8l.7-1.5c.3-.8 1.1-1.3 2-1.2l2.1.3c.8.1 1.4.7 1.6 1.5l.4 1.8c.2.9-.4 1.8-1.4 2-1.3.3-2.7.4-4 .1a15.9 15.9 0 0 1-11.4-11.4c-.3-1.3-.2-2.7.1-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
  mail: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4.5 7.5 7.2 5.2c.6.4 1.4.4 2 0l7.3-5.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  clock: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8v4.2l2.8 1.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
} as const;

export function ContactSection() {
  return (
    <Section spacing="lg" className="bg-[var(--primary)]">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="t-eyebrow mb-5 uppercase tracking-[0.32em] text-[var(--secondary)]">
            Na kontaktoni
          </p>
          <Heading as="h2" size="lg" className="font-normal">
            Për çdo pyetje apo organizim të veçantë
          </Heading>
        </div>

        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:gap-5">
          <ContactCard
            label="Adresa"
            icon={icons.location}
            href={SITE.mapsUrl}
          >
            <p className="t-body max-w-2xl leading-relaxed text-white transition-opacity group-hover:opacity-80">
              {SITE.address}
            </p>
            <span className="t-eyebrow mt-4 inline-flex items-center gap-2 uppercase tracking-[0.22em] text-[var(--secondary)]">
              Shiko në hartë
              <span aria-hidden="true">→</span>
            </span>
          </ContactCard>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <ContactCard
              label="Telefoni"
              icon={icons.phone}
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            >
              <p className="t-body leading-relaxed text-white transition-opacity group-hover:opacity-80">
                {SITE.phone}
              </p>
            </ContactCard>

            <ContactCard
              label="E-mail"
              icon={icons.mail}
              href={`mailto:${SITE.email}`}
            >
              <p className="t-body text-[13px] leading-relaxed text-white transition-opacity group-hover:opacity-80 sm:text-[15px] lg:text-[14px] xl:text-[16px]">
                {SITE.email.replace("@", "@\u200B")}
              </p>
            </ContactCard>

            <ContactCard
              label="Orari i Punës"
              icon={icons.clock}
              className="sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
                <p className="t-body text-white">Hënë - Dielë</p>
                <p className="t-body shrink-0 text-right text-[var(--secondary)]">
                  7:00 AM - 12:00 PM
                </p>
              </div>
            </ContactCard>
          </div>
        </div>
      </Container>
    </Section>
  );
}
