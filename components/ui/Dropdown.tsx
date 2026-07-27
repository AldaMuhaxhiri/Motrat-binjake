"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/cn";

export type DropdownOption = {
  value: string;
  label: string;
};

type DropdownProps = {
  label?: string;
  name?: string;
  options: readonly DropdownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
};

export function Dropdown({
  label,
  name,
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = "Zgjidhni...",
  required = false,
  className,
}: DropdownProps) {
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const isControlled = controlledValue !== undefined;
  const [open, setOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? "");
  const value = isControlled ? controlledValue : uncontrolledValue;
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = options.findIndex(
      (option) => option.value === (controlledValue ?? defaultValue),
    );
    return index >= 0 ? index : 0;
  });

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  function selectOption(option: DropdownOption, index: number) {
    if (!isControlled) setUncontrolledValue(option.value);
    onChange?.(option.value);
    setActiveIndex(index);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((index) => (index + 1) % options.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((index) => (index - 1 + options.length) % options.length);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const option = options[activeIndex];
      if (option) selectOption(option, activeIndex);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative flex flex-col gap-2", className)}>
      {label ? (
        <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)] sm:text-xs lg:text-sm">
          {label}
        </span>
      ) : null}

      {name ? (
        <input type="hidden" name={name} value={value} required={required} />
      ) : null}

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-md border bg-transparent px-4 text-left text-sm outline-none transition-colors lg:h-14 lg:px-5 lg:text-base",
          open
            ? "border-[var(--secondary)]/60"
            : "border-white/15 hover:border-white/25",
          selected ? "text-white" : "text-white/35",
        )}
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={cn(
            "h-2.5 w-2.5 shrink-0 text-[var(--secondary)] transition-transform",
            open && "rotate-180",
          )}
          fill="none"
        >
          <path
            d="M1 1.5L6 6.5L11 1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute top-[calc(100%+0.35rem)] z-30 max-h-56 w-full overflow-auto rounded-md border border-white/15 bg-[var(--primary)] py-1 shadow-lg shadow-black/40"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectOption(option, index)}
                  className={cn(
                    "flex w-full px-4 py-2.5 text-left text-sm transition-colors lg:px-5 lg:py-3 lg:text-base",
                    isActive || isSelected
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
