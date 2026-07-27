import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
  as?: HeadingLevel;
  size?: "sm" | "md" | "lg" | "xl";
};

const sizeClasses = {
  sm: "text-lg font-semibold tracking-tight",
  md: "text-2xl font-semibold tracking-tight sm:text-3xl lg:text-[2rem]",
  lg: "text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] xl:text-5xl",
  xl: "text-4xl font-semibold tracking-tight sm:text-5xl lg:text-5xl xl:text-6xl",
} as const;

export function Heading({
  children,
  className,
  as: Tag = "h2",
  size = "md",
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif text-balance text-white",
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
