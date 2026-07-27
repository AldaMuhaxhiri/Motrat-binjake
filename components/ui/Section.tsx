import type { HTMLAttributes, ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  /** Vertical padding scale */
  spacing?: "sm" | "md" | "lg";
  reveal?: boolean;
};

const spacingClasses = {
  sm: "py-12 sm:py-16 lg:py-20",
  md: "py-16 sm:py-20 lg:py-20 xl:py-24",
  lg: "py-20 sm:py-24 lg:py-24 xl:py-28",
} as const;

export function Section({
  children,
  className,
  spacing = "md",
  reveal = true,
  ...props
}: SectionProps) {
  return (
    <section className={cn(spacingClasses[spacing], className)} {...props}>
      {reveal ? <Reveal>{children}</Reveal> : children}
    </section>
  );
}
