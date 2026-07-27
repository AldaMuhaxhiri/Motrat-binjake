import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  id: string;
};

export function Textarea({ label, id, className, ...props }: TextareaProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="t-eyebrow uppercase tracking-[0.28em] text-[var(--secondary)]">
        {label}
      </span>
      <textarea
        id={id}
        className={cn(
          "t-body min-h-32 w-full resize-y rounded-md border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition-colors lg:min-h-40 lg:px-5 lg:py-4",
          "placeholder:text-white/35 focus:border-[var(--secondary)]/60",
          className,
        )}
        {...props}
      />
    </label>
  );
}
