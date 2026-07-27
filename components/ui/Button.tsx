import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "outlineLight" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-transparent bg-[var(--secondary)] text-[var(--primary)] hover:brightness-110 focus-visible:ring-[var(--secondary)]",
  outline:
    "border border-[var(--secondary)] bg-transparent text-[var(--secondary)] hover:bg-[var(--secondary)] hover:text-white focus-visible:ring-[var(--secondary)]",
  outlineLight:
    "border border-white bg-transparent text-white hover:bg-white hover:text-[var(--primary)] focus-visible:ring-white",
  ghost:
    "border border-transparent bg-transparent text-white hover:bg-white/10 focus-visible:ring-white/30",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-10 px-5 text-xs lg:h-11 lg:px-6",
  lg: "h-11 px-7 text-sm lg:h-12 lg:px-8",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-none font-medium uppercase tracking-[0.22em] transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
