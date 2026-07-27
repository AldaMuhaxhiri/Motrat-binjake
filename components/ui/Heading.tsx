import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
  as?: HeadingLevel;
  size?: "sm" | "md" | "lg" | "xl";
};

const sizeClasses = {
  sm: "t-card-title font-semibold tracking-tight",
  md: "t-title font-semibold tracking-tight",
  lg: "t-title font-semibold tracking-tight",
  xl: "t-title font-semibold tracking-tight",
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
