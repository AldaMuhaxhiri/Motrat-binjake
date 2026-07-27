import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
};

export function Input({ label, id, className, ...props }: InputProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] sm:text-xs lg:text-sm">
        {label}
      </span>
      <input
        id={id}
        className={cn(
          "h-12 w-full rounded-md border border-white/10 px-4 text-sm text-white outline-none transition-colors lg:h-14 lg:px-5 lg:text-base",
          "placeholder:text-white/35 focus:border-[var(--secondary)]/60",
          className,
        )}
        {...props}
      />
    </label>
  );
}
