"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {
      // Autoplay can be blocked until the next user gesture.
    });
  }, []);

  return (
    <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-[var(--primary)]">
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-home.png"
        aria-hidden="true"
      >
        <source src="/herovideo.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0 z-[1] bg-[#00000091]"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-col items-start gap-5 py-28 sm:gap-6 lg:py-32 xl:gap-8 xl:py-36">
        {/* <p className="t-eyebrow uppercase tracking-[0.35em] text-[var(--secondary)]">
          Estate 1994
        </p> */}

        <h1 className="max-w-3xl font-serif text-4xl italic leading-[1.1] text-white sm:text-5xl md:text-6xl lg:max-w-3xl lg:text-7xl xl:max-w-4xl xl:text-[84px] xl:leading-[72px] xl:tracking-[-0.02em]">
          Shija e traditës, ngrohtësia e familjes
        </h1>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8 xl:gap-8">
          <Button variant="outline" href="/rreth-nesh">
            Rreth Nesh
          </Button>

          {/* <div className="flex items-center gap-3 text-white/80">
            <span
              className="h-px w-8 bg-[var(--secondary)] sm:w-10 xl:w-12"
              aria-hidden="true"
            />
            <span className="t-eyebrow uppercase tracking-[0.28em]">
              Scroll to explore
            </span>
          </div> */}
        </div>
      </Container>
    </section>
  );
}
