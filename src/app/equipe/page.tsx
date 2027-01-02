import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro, PageShell } from "@/components/PageShell";
import { TeamGrid } from "@/components/TeamGrid";
import { getPartners, getTeam } from "@/lib/content";
import { buildOrgTree } from "@/lib/team-structure";
import type { OrgTreeNode } from "@/lib/team-structure";

export const metadata: Metadata = {
  title: "Équipe",
  description: "Découvre les membres du bureau et l’organisation du Cyber Tech Squad.",
};

export default async function TeamPage() {
  let tree: OrgTreeNode[] = [];
  let hasTeamContentError = false;
  try {
    tree = buildOrgTree(await getTeam());
  } catch (error) {
    console.error("Impossible de charger l’organigramme du club.", error);
    hasTeamContentError = true;
  }
  const partners = await getPartners();
  const coordinatorName = tree[0]?.person?.name;

  return (
    <PageShell>
      <PageIntro
        title="Les étudiants qui font vivre le club."
        lead={
          coordinatorName
            ? `Le club est coordonné par ${coordinatorName}. Découvre les membres, les pôles et leurs domaines d’action.`
            : "Découvre les membres du bureau et l’organisation du Cyber Tech Squad."
        }
      />

      <TeamGrid nodes={tree} hasContentError={hasTeamContentError} />

      <div className="cts-duo">
        <section className="cts-green frame-card" aria-labelledby="frame-title">
          <span className="cts-eyebrow">Encadrement</span>
          <Image
            className="frame-logo"
            src="/logo-uadb.png"
            alt="Logo de l'Université Alioune Diop de Bambey"
            width={346}
            height={244}
          />
          <h2 id="frame-title">Au sein de l&apos;UADB</h2>
          <p>
            Le Cyber Tech Squad est le club de cybersécurité de l&apos;Université Alioune Diop de
            Bambey. Il réunit des étudiants autour de l&apos;apprentissage, de la pratique et de
            l&apos;innovation numérique.
          </p>
        </section>

        <section className="partners-card" aria-labelledby="partners-title">
          <span className="cts-eyebrow">Partenaires</span>
          <h2 id="partners-title">Clubs partenaires</h2>
          {partners.length > 0 ? (
            <ul className="partners-logos">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <Image
                    className="partners-logo"
                    src={partner.logo}
                    alt={partner.alt}
                    width={240}
                    height={240}
                  />
                  <span>{partner.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="team-empty">Les partenaires seront annoncés ici prochainement.</p>
          )}
        </section>
      </div>
    </PageShell>
  );
}
