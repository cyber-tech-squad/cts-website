"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import type { ClubEvent } from "@/lib/content";
import { formatDate } from "@/lib/format";

const FILTERS = [
  { label: "Tout", value: "all" },
  { label: "Ateliers", value: "Atelier" },
  { label: "CTF", value: "CTF" },
  { label: "Autres", value: "other" },
] as const;
const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];
type Filter = (typeof FILTERS)[number]["value"];
type EventStatus = "passé" | "à venir";

function dayOf(date: string): string {
  return date.slice(0, 10);
}

function monthLabel(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

function shiftMonth(value: string, amount: number): string {
  const [year, month] = value.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1 + amount, 1));
  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function ActivitesProgramme({ events }: { events: ClubEvent[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showPast, setShowPast] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [today, setToday] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<string | null>(null);

  useEffect(() => {
    const current = new Date();
    setToday(current.toISOString().slice(0, 10));
    setCalendarMonth(current.toISOString().slice(0, 7));
  }, []);

  const categoryEvents = useMemo(
    () =>
      events.filter((event) => {
        if (filter === "all") return true;
        if (filter === "other") return event.kind === "Conférence" || event.kind === "Rencontre";
        return event.kind === filter;
      }),
    [events, filter],
  );
  const pastCount = today ? categoryEvents.filter((event) => dayOf(event.date) < today).length : 0;
  const visibleEvents = categoryEvents.filter(
    (event) => showPast || !today || dayOf(event.date) >= today,
  );
  const nextEvent = visibleEvents.find((event) => !today || dayOf(event.date) >= today);
  const selectedEvents = selectedDay
    ? visibleEvents.filter((event) => dayOf(event.date) === selectedDay)
    : visibleEvents;

  const calendarCells = useMemo(() => {
    if (!calendarMonth) return [];
    const [year, month] = calendarMonth.split("-").map(Number);
    const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
    const dayCount = new Date(Date.UTC(year, month, 0)).getUTCDate();
    return [
      ...Array<string | null>(offset).fill(null),
      ...Array.from(
        { length: dayCount },
        (_, index) => `${calendarMonth}-${String(index + 1).padStart(2, "0")}`,
      ),
    ];
  }, [calendarMonth]);

  if (events.length === 0) {
    return (
      <p className="cts-card p-5 text-sm text-[var(--h-muted)]">
        Le programme sera publié ici dès que les prochaines dates seront confirmées.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les activités">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className="min-h-10 rounded-full border border-[var(--h-line)] px-4 text-xs font-semibold transition-colors hover:border-[var(--h-accent)] aria-pressed:border-[var(--h-accent)] aria-pressed:bg-[color-mix(in_srgb,var(--h-accent)_12%,transparent)] aria-pressed:text-[var(--h-accent)]"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.2fr)]">
        <section className="cts-card p-3 sm:p-4" aria-label="Calendrier des activités">
          <div className="mb-3 flex items-center justify-between gap-3">
            <button
              type="button"
              aria-label="Mois précédent"
              disabled={!calendarMonth}
              onClick={() => calendarMonth && setCalendarMonth(shiftMonth(calendarMonth, -1))}
              className="grid size-9 place-items-center rounded-full text-[var(--h-muted)] hover:bg-[color-mix(in_srgb,var(--h-accent)_10%,transparent)] disabled:opacity-40"
            >
              <ChevronLeft aria-hidden className="size-4" />
            </button>
            <h3 className="text-sm font-semibold capitalize">
              {calendarMonth ? monthLabel(calendarMonth) : "Calendrier"}
            </h3>
            <button
              type="button"
              aria-label="Mois suivant"
              disabled={!calendarMonth}
              onClick={() => calendarMonth && setCalendarMonth(shiftMonth(calendarMonth, 1))}
              className="grid size-9 place-items-center rounded-full text-[var(--h-muted)] hover:bg-[color-mix(in_srgb,var(--h-accent)_10%,transparent)] disabled:opacity-40"
            >
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-[var(--h-muted)]">
            {WEEKDAYS.map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-y-1">
            {calendarCells.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} />;
              const count = visibleEvents.filter((event) => dayOf(event.date) === day).length;
              const selected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  disabled={count === 0}
                  aria-pressed={selected}
                  aria-label={`${Number(day.slice(-2))} ${monthLabel(calendarMonth ?? "2000-01")}${count ? `, ${count} événement${count > 1 ? "s" : ""}` : ""}`}
                  onClick={() => setSelectedDay(selected ? null : day)}
                  className={`mx-auto grid size-9 place-items-center rounded-full text-xs tabular-nums hover:bg-[color-mix(in_srgb,var(--h-accent)_10%,transparent)] disabled:cursor-default disabled:opacity-40 ${count ? "bg-[color-mix(in_srgb,var(--h-accent)_12%,transparent)] font-semibold text-[var(--h-accent)]" : "text-[var(--h-muted)]"} ${selected ? "bg-[var(--h-accent)] font-bold text-[var(--h-accent-ink)]" : ""}`}
                >
                  {Number(day.slice(-2))}
                </button>
              );
            })}
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-[var(--h-muted)]">
            <CalendarDays aria-hidden className="size-4 text-[var(--h-accent)]" />
            Les jours marqués ont un événement publié.
          </p>
        </section>

        <section
          className="cts-feature flex flex-col justify-between gap-4"
          aria-label="Prochain événement"
        >
          {nextEvent ? (
            <>
              <div>
                <p className="text-xs font-semibold text-[var(--h-accent)]">
                  À VENIR · {nextEvent.kind}
                </p>
                <h3 className="mt-2 font-[family-name:var(--h-font-title)] text-lg font-bold leading-snug">
                  {nextEvent.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--h-muted)]">{nextEvent.excerpt}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--h-line)] pt-3">
                <span className="text-sm text-[var(--h-muted)]">
                  {formatDate(nextEvent.date)} · {nextEvent.location}
                </span>
                <Link href="/#contact" className="cts-btn">
                  Contacter le bureau
                </Link>
              </div>
            </>
          ) : (
            <p className="text-sm text-[var(--h-muted)]">
              Aucun événement à venir dans cette catégorie.
            </p>
          )}
        </section>
      </div>

      <section aria-label="Programme des événements">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-[family-name:var(--h-font-title)] text-sm font-bold">
            {selectedDay
              ? `Événements du ${formatDate(`${selectedDay}T00:00:00.000Z`)}`
              : "Au programme"}
          </h3>
          {selectedDay ? (
            <button
              type="button"
              onClick={() => setSelectedDay(null)}
              className="text-xs font-semibold text-[var(--h-accent)]"
            >
              Tout afficher
            </button>
          ) : (
            <span className="text-xs text-[var(--h-muted)]">
              {selectedEvents.length} événement{selectedEvents.length > 1 ? "s" : ""}
            </span>
          )}
        </div>

        {selectedEvents.length ? (
          <ul className="cts-card m-0 list-none divide-y divide-[var(--h-line)] p-0">
            {selectedEvents.map((event) => {
              const status: EventStatus = today && dayOf(event.date) < today ? "passé" : "à venir";
              return (
                <li
                  key={event.slug}
                  className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--h-accent)]">
                      {event.kind} · {status}
                    </p>
                    <h4 className="mt-1 font-semibold leading-snug">{event.title}</h4>
                    <p className="mt-1 text-xs text-[var(--h-muted)]">
                      {formatDate(event.date)} · {event.location}
                    </p>
                  </div>
                  <Link
                    href="/#contact"
                    className="cts-link min-h-10 shrink-0 self-start text-sm sm:self-auto"
                  >
                    Contacter le bureau
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="cts-card p-5 text-sm text-[var(--h-muted)]">
            {selectedDay
              ? "Aucun événement à cette date."
              : "Aucun événement à venir dans cette catégorie."}
          </p>
        )}
      </section>

      {pastCount > 0 && (
        <button
          type="button"
          aria-pressed={showPast}
          onClick={() => {
            setShowPast((value) => !value);
            setSelectedDay(null);
          }}
          className="min-h-10 self-start rounded-full border border-[var(--h-line)] px-4 text-xs font-semibold hover:border-[var(--h-accent)]"
        >
          {showPast ? "Masquer les événements passés" : `Voir les événements passés (${pastCount})`}
        </button>
      )}
    </div>
  );
}
