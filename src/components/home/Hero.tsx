import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

const clubPhotos = [
  {
    src: "/images/club/atelier-pratique.jpeg",
    alt: "Étudiantes et étudiants réunis pendant un atelier du Cyber Tech Squad à l’UADB.",
  },
  {
    src: "/images/club/session-etudiante.jpeg",
    alt: "Une salle de cours remplie pendant une session du club.",
  },
  {
    src: "/images/club/equipe-en-atelier.jpeg",
    alt: "Les participants suivent un atelier pratique consacré aux réseaux.",
  },
  {
    src: "/images/club/atelier-uadb.jpeg",
    alt: "Une séance de sensibilisation dans un amphithéâtre de l’UADB.",
  },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 lg:py-24">
      <div className="flex flex-col items-start">
        <div className="mb-5 flex items-center gap-3 text-sm font-medium text-[var(--muted)]">
          <Image
            src="/images/logo-uadb.jpeg"
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-full border border-[var(--line)] bg-white object-contain p-0.5"
          />
          Université Alioune Diop de Bambey
        </div>
        <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          La cybersécurité s’apprend <span className="text-[var(--accent-strong)]">ensemble.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
          Cyber Tech Squad réunit les étudiants de l’UADB pour apprendre, pratiquer et partager
          autour de la cybersécurité et du numérique.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/adhesion" className="button">
            Rejoindre le club <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="#activites" className="button button-outline">
            Découvrir les activités
          </Link>
        </div>
        <Link
          href="/apropos"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent-strong)]"
        >
          En savoir plus sur le club <ArrowDown aria-hidden className="size-4" />
        </Link>
      </div>

      <div
        className="grid grid-cols-2 gap-3 sm:gap-4"
        role="group"
        aria-label="Photos des activités du club"
      >
        {clubPhotos.map((photo, index) => (
          <figure
            key={photo.src}
            className="relative m-0 aspect-[1.05] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 639px) 45vw, (max-width: 1023px) 42vw, 26vw"
              className="object-cover"
              style={{ objectPosition: "center 48%" }}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
