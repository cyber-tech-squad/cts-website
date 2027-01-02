import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  Mail,
  MessageCircle,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CLUB_INFO } from "@/lib/club-info";
import type { Partner, Product } from "@/lib/content";

type FeaturedEvent = { slug: string; kind: string; title: string; dateLabel: string };

const numberFormat = new Intl.NumberFormat("fr-FR");

const learningAreas = [
  {
    icon: ShieldCheck,
    name: "Cybersécurité",
    description: "Comprendre les risques numériques et apprendre à mieux protéger les systèmes.",
  },
  {
    icon: Code2,
    name: "Développement",
    description: "Concevoir des sites et applications en partageant des pratiques de code sûr.",
  },
  {
    icon: Network,
    name: "Réseaux",
    description: "Étudier les protocoles, les infrastructures et la circulation des données.",
  },
];

function SectionHeading({
  title,
  description,
  href,
  linkLabel,
}: {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
          {description}
        </p>
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] hover:text-[var(--accent-strong)]"
        >
          {linkLabel} <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}

function FeaturedProduct({ product }: { product: Product }) {
  return (
    <Link
      href="/shop"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 28vw"
            className="object-contain p-4"
          />
        ) : (
          <div className="grid size-full place-items-center text-sm font-semibold text-[#059669]">
            Cyber Tech Squad
          </div>
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 text-xs font-semibold text-[var(--foreground)]">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-semibold group-hover:text-[var(--accent-strong)]">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
          {product.description}
        </p>
        <p className="mt-auto pt-5 text-sm font-semibold text-[var(--accent-strong)]">
          {product.price > 0 ? `${numberFormat.format(product.price)} FCFA` : "Prix à venir"}
        </p>
      </div>
    </Link>
  );
}

export function HomeSections({
  products,
  events,
  partners,
}: {
  products: Product[];
  events: FeaturedEvent[];
  partners: Partner[];
}) {
  const whatsappGroup = CLUB_INFO.socials.find((social) =>
    social.label.toLocaleLowerCase("fr").includes("whatsapp"),
  );

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-5 pb-16 sm:space-y-24 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
      <section id="activites" className="scroll-mt-24 py-2 sm:py-4">
        <SectionHeading
          title="Apprendre en faisant"
          description="Des séances et des projets où les étudiants progressent ensemble, de la découverte à la pratique."
          href="/activites"
          linkLabel="Voir les activités"
        />
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {learningAreas.map((area) => {
            const Icon = area.icon;
            return (
              <article
                key={area.name}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)] sm:p-6"
              >
                <Icon
                  aria-hidden
                  className="size-5 text-[var(--accent-strong)]"
                  strokeWidth={1.8}
                />
                <h3 className="mt-5 font-semibold">{area.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{area.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:gap-10 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <Users aria-hidden className="size-6 text-[var(--accent-strong)]" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Un club étudiant, construit par ses membres.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
            À l’Université Alioune Diop de Bambey, la Squad partage ses connaissances, organise des
            activités et encourage une pratique responsable de la cybersécurité.
          </p>
        </div>
        <Link href="/apropos" className="button button-outline w-full sm:w-auto">
          L’histoire du club <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      <section id="evenements" className="scroll-mt-24 py-2 sm:py-4">
        <SectionHeading
          title="La vie du club"
          description="Ateliers, rencontres et défis publiés par le bureau du club."
          href="/events"
          linkLabel="Tous les événements"
        />
        {events.length > 0 ? (
          <ul className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
            {events.map((event) => (
              <li key={event.slug}>
                <Link
                  href={`/events/${event.slug}`}
                  className="flex flex-col gap-2 px-4 py-4 transition-colors hover:bg-[var(--background)] sm:flex-row sm:items-center sm:gap-5 sm:px-6"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] sm:w-36">
                    <CalendarDays aria-hidden className="size-4" /> {event.dateLabel}
                  </span>
                  <span className="min-w-0 flex-1 font-medium">{event.title}</span>
                  <span className="text-sm text-[var(--muted)]">{event.kind}</span>
                  <ArrowRight aria-hidden className="hidden size-4 text-[var(--muted)] sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-6 text-sm text-[var(--muted)]">
            Les prochains rendez-vous seront publiés ici.
          </div>
        )}
      </section>

      <section id="boutique" className="scroll-mt-24 py-2 sm:py-4">
        <SectionHeading
          title="La boutique du club"
          description="Retrouve les articles du Cyber Tech Squad et commande directement auprès du bureau."
          href="/shop"
          linkLabel="Ouvrir la boutique"
        />
        {products.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <FeaturedProduct key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-6 text-sm text-[var(--muted)]">
            Les articles seront ajoutés dans la boutique.
          </p>
        )}
      </section>

      {partners.length > 0 && (
        <section aria-labelledby="partners-title" className="py-2 sm:py-4">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 id="partners-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
                Partenaires
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Les structures qui accompagnent le club.
              </p>
            </div>
            <Link
              href="/equipe"
              className="text-sm font-semibold text-[var(--accent-strong)] hover:text-[var(--accent-strong)]"
            >
              En savoir plus <ArrowUpRight aria-hidden className="ml-1 inline size-4" />
            </Link>
          </div>
          <ul className="flex flex-wrap items-center gap-3">
            {partners.map((partner) => (
              <li
                key={partner.slug}
                className="flex min-h-20 items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3"
              >
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-white p-1">
                  <Image
                    src={partner.logo}
                    alt={partner.alt}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </span>
                <span className="max-w-48 text-sm font-medium">{partner.name}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="contact" className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[var(--accent-strong)]">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Parlons de cybersécurité.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
              Une question, une idée d’atelier ou envie de rejoindre le club ? Le bureau est à
              l’écoute.
            </p>
          </div>
          <Link href="/adhesion" className="button w-full sm:w-auto">
            Rejoindre la Squad <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <a href={`mailto:${CLUB_INFO.email}`} className="contact-tile">
            <Mail aria-hidden className="size-5 text-[var(--accent-strong)]" />
            <span>
              <strong>E-mail</strong>
              <small>{CLUB_INFO.email}</small>
            </span>
            <ArrowUpRight aria-hidden className="ml-auto size-4 text-[var(--muted)]" />
          </a>
          {whatsappGroup && (
            <a
              href={whatsappGroup.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-tile"
            >
              <MessageCircle aria-hidden className="size-5 text-[var(--accent-strong)]" />
              <span>
                <strong>WhatsApp</strong>
                <small>Rejoindre la communauté du club</small>
              </span>
              <ArrowUpRight aria-hidden className="ml-auto size-4 text-[var(--muted)]" />
            </a>
          )}
          <div className="contact-tile">
            <Users aria-hidden className="size-5 text-[var(--accent-strong)]" />
            <span>
              <strong>Nous trouver</strong>
              <small>Université Alioune Diop de Bambey, Sénégal</small>
            </span>
          </div>
        </div>
        {CLUB_INFO.socials.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {CLUB_INFO.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--muted)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent-strong)]"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
