import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageIntro, PageShell } from "@/components/PageShell";
import { getEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";
export const metadata: Metadata = { title: "Événements" };
export default async function EventsPage() {
  const events = await getEvents();
  return (
    <PageShell>
      <PageIntro
        title="Apprendre en pratiquant."
        lead="Ateliers, défis de cybersécurité (CTF) et rencontres de la communauté."
      />
      <div className="list-grid">
        {events.length ? (
          events.map((event) => (
            <article className="content-card" key={event.slug}>
              <span className="eyebrow">
                {event.kind} · {formatDate(event.date)}
              </span>
              <h2>{event.title}</h2>
              <p>{event.excerpt}</p>
              <span className="muted">{event.location}</span>
              <Link className="text-link event-link" href={`/events/${event.slug}`}>
                Détails de l’événement <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </article>
          ))
        ) : (
          <p className="empty-state">Les prochains événements seront annoncés ici.</p>
        )}
      </div>
    </PageShell>
  );
}
