import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MarkdownContent } from "@/components/MarkdownContent";
import { PageIntro, PageShell } from "@/components/PageShell";
import { formatDate } from "@/lib/format";
import { getEvent, getEvents } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  return {
    title: event?.title ?? "Événement",
    description: event?.excerpt,
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  return (
    <PageShell>
      <PageIntro
        title={event.title}
        meta={
          <>
            {event.kind} · {formatDate(event.date)} · {event.location}
          </>
        }
        lead={event.excerpt}
      />
      <article className="article-page">
        <MarkdownContent content={event.body} />
      </article>
      <Link className="event-back" href="/events">
        <ArrowLeft aria-hidden className="size-4" /> Tous les événements
      </Link>
    </PageShell>
  );
}
