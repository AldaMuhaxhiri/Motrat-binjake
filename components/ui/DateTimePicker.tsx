"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";

const MONTHS = [
  "Janar",
  "Shkurt",
  "Mars",
  "Prill",
  "Maj",
  "Qershor",
  "Korrik",
  "Gusht",
  "Shtator",
  "Tetor",
  "Nëntor",
  "Dhjetor",
] as const;

const WEEKDAYS = ["Hë", "Ma", "Më", "En", "Pr", "Sh", "Di"] as const;

type PickerView = "calendar" | "months" | "years";

type DateTimePickerProps = {
  label: string;
  name: string;
  required?: boolean;
  className?: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function currentTimeString(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDisplay(date: Date, time: string) {
  const today = startOfDay(new Date());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const selected = startOfDay(date);

  if (isSameDay(selected, today)) return `Sot, ${time}`;
  if (isSameDay(selected, tomorrow)) return `Nesër, ${time}`;

  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${time}`;
}

function getMonthCells(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const mondayIndex = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = [];

  for (let i = 0; i < mondayIndex; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4"
      fill="none"
    >
      <path
        d={direction === "left" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DateTimePicker({
  label,
  name,
  required = false,
  className,
}: DateTimePickerProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<PickerView>("calendar");

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [visibleYear, setVisibleYear] = useState(() => today.getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(() => today.getMonth());
  const [time, setTime] = useState(() => currentTimeString());

  const monthCells = useMemo(
    () => getMonthCells(visibleYear, visibleMonth),
    [visibleYear, visibleMonth],
  );
  const yearOptions = useMemo(() => {
    const start = today.getFullYear();
    return Array.from({ length: 3 }, (_, index) => start + index);
  }, [today]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setView("calendar");
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    setView("calendar");
  }

  function openPicker() {
    setOpen(true);
    setView("calendar");
    setVisibleYear(selectedDate.getFullYear());
    setVisibleMonth(selectedDate.getMonth());
  }

  function shiftMonth(delta: number) {
    const next = new Date(visibleYear, visibleMonth + delta, 1);
    setVisibleYear(next.getFullYear());
    setVisibleMonth(next.getMonth());
  }

  function selectDay(date: Date) {
    if (startOfDay(date) < today) return;
    setSelectedDate(date);
  }

  const isoValue = `${selectedDate.getFullYear()}-${pad(selectedDate.getMonth() + 1)}-${pad(selectedDate.getDate())}T${time}`;
  const display = formatDisplay(selectedDate, time || "--:--");

  const modal =
    open && mounted
      ? createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Mbyll"
              className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              onClick={close}
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="relative z-10 w-full max-w-sm rounded-2xl border border-white/15 bg-[var(--primary)] p-5 shadow-2xl shadow-black/60"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <p
                    id={titleId}
                    className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]"
                  >
                    Data dhe Ora
                  </p>
                  <p className="mt-1 text-lg text-white">{display}</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Mbyll"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="none"
                  >
                    <path
                      d="M4 4l8 8M12 4l-8 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {view === "calendar" ? (
                <>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      aria-label="Muaji i kaluar"
                      onClick={() => shiftMonth(-1)}
                      className="flex h-9 w-9 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Chevron direction="left" />
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setView("months")}
                        className="rounded-md px-2 py-1 text-sm text-white transition-colors hover:bg-white/10"
                      >
                        {MONTHS[visibleMonth]}
                      </button>
                      <button
                        type="button"
                        onClick={() => setView("years")}
                        className="rounded-md px-2 py-1 text-sm font-medium text-[var(--secondary)] transition-colors hover:bg-white/10"
                      >
                        {visibleYear}
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label="Muaji i ardhshëm"
                      onClick={() => shiftMonth(1)}
                      className="flex h-9 w-9 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Chevron direction="right" />
                    </button>
                  </div>

                  <div className="mb-2 grid grid-cols-7 gap-1">
                    {WEEKDAYS.map((day) => (
                      <span
                        key={day}
                        className="py-1 text-center text-[10px] uppercase tracking-[0.14em] text-white/40"
                      >
                        {day}
                      </span>
                    ))}
                  </div>

                  <div className="mb-4 grid grid-cols-7 gap-1">
                    {monthCells.map((date, index) => {
                      if (!date) {
                        return <span key={`empty-${index}`} className="h-10" />;
                      }

                      const disabled = startOfDay(date) < today;
                      const selected = isSameDay(date, selectedDate);
                      const isToday = isSameDay(date, today);

                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          disabled={disabled}
                          onClick={() => selectDay(date)}
                          className={cn(
                            "flex h-10 items-center justify-center rounded-md text-sm transition-colors",
                            disabled && "cursor-not-allowed text-white/20",
                            !disabled &&
                              !selected &&
                              "text-white/80 hover:bg-white/10",
                            isToday &&
                              !selected &&
                              "ring-1 ring-[var(--secondary)]/50",
                            selected &&
                              "bg-[var(--secondary)] font-medium text-[var(--primary)]",
                          )}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--secondary)]">
                        Ora
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDate(today);
                          setVisibleYear(today.getFullYear());
                          setVisibleMonth(today.getMonth());
                          setTime(currentTimeString());
                        }}
                        className="text-[10px] uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-white"
                      >
                        Sot
                      </button>
                    </div>

                    <input
                      type="time"
                      value={time}
                      onChange={(event) => setTime(event.target.value)}
                      className="h-12 w-full rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition-colors [color-scheme:dark] focus:border-[var(--secondary)]/60"
                    />

                    <button
                      type="button"
                      onClick={close}
                      disabled={!time}
                      className="mt-4 flex h-12 w-full items-center justify-center rounded-md bg-[var(--secondary)] text-xs font-medium uppercase tracking-[0.22em] text-[var(--primary)] transition-opacity hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Konfirmo
                    </button>
                  </div>
                </>
              ) : null}

              {view === "months" ? (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-white">Zgjidh muajin</p>
                    <button
                      type="button"
                      onClick={() => setView("calendar")}
                      className="text-[11px] uppercase tracking-[0.18em] text-white/50 hover:text-white"
                    >
                      Mbrapa
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {MONTHS.map((month, index) => {
                      const selected = index === visibleMonth;
                      return (
                        <button
                          key={month}
                          type="button"
                          onClick={() => {
                            setVisibleMonth(index);
                            setView("calendar");
                          }}
                          className={cn(
                            "rounded-md px-2 py-3 text-sm transition-colors",
                            selected
                              ? "bg-[var(--secondary)] text-[var(--primary)]"
                              : "bg-white/5 text-white/80 hover:bg-white/10",
                          )}
                        >
                          {month.slice(0, 3)}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}

              {view === "years" ? (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-white">Zgjidh vitin</p>
                    <button
                      type="button"
                      onClick={() => setView("calendar")}
                      className="text-[11px] uppercase tracking-[0.18em] text-white/50 hover:text-white"
                    >
                      Mbrapa
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {yearOptions.map((year) => {
                      const selected = year === visibleYear;
                      return (
                        <button
                          key={year}
                          type="button"
                          onClick={() => {
                            setVisibleYear(year);
                            setView("calendar");
                          }}
                          className={cn(
                            "rounded-md px-2 py-3 text-sm transition-colors",
                            selected
                              ? "bg-[var(--secondary)] text-[var(--primary)]"
                              : "bg-white/5 text-white/80 hover:bg-white/10",
                          )}
                        >
                          {year}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : null}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--secondary)]">
        {label}
      </span>

      <input type="hidden" name={name} value={isoValue} required={required} />

      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openPicker}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-md border px-4 text-left text-sm text-white outline-none transition-colors",
          open
            ? "border-[var(--secondary)]/60"
            : "border-white/15 hover:border-white/25",
        )}
      >
        <span>{display}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-4 w-4 shrink-0 text-white"
          fill="none"
        >
          <path
            d="M6 2v2M14 2v2M3.5 7h13M5 4h10a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 15 18H5a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 5 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {modal}
    </div>
  );
}
