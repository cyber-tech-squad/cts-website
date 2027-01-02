import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import "@/styles/cts-pages.css";

// Composant serveur partagé par les pages de contenu.
// Les tokens de thème et Poppins viennent du layout global.
export function PageShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <div className="cts-page">
        <main className="cts-wrap">{children}</main>
      </div>
    </>
  );
}

export function PageIntro({
  title,
  lead,
  meta,
}: Readonly<{ title: ReactNode; lead: string; meta?: ReactNode }>) {
  return (
    <header>
      <h1 className="cts-title">{title}</h1>
      {meta ? <p className="page-meta">{meta}</p> : null}
      <p className="cts-lead">{lead}</p>
    </header>
  );
}
