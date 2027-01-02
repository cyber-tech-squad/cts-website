import { ArrowUpRight, Network } from "lucide-react";
import Image from "next/image";
import type { OrgPerson, OrgTreeNode } from "@/lib/team-structure";

function MemberCard({ person, root = false }: { person: OrgPerson; root?: boolean }) {
  return (
    <article className={`cts-team-card${root ? " cts-team-card-root" : ""}`}>
      <div className="cts-team-photo">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={`Portrait de ${person.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 28vw"
            className="object-cover"
          />
        ) : (
          <span aria-hidden className="cts-team-initials">
            {person.initials}
          </span>
        )}
      </div>
      <div className="cts-team-copy">
        <p className="cts-team-role">{person.role}</p>
        {root ? <h2>{person.name}</h2> : <h3>{person.name}</h3>}
        <p className="cts-team-description">{person.description}</p>
        {person.skills.length > 0 && (
          <ul className="cts-team-skills" aria-label={`Compétences de ${person.name}`}>
            {person.skills.slice(0, 4).map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
        {(person.linkedin || person.github) && (
          <div className="cts-team-links">
            {person.linkedin && (
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            )}
            {person.github && (
              <a href={person.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function TeamNode({ node, root = false }: { node: OrgTreeNode; root?: boolean }) {
  if (node.kind === "group") {
    return (
      <li className="cts-team-node cts-team-group-node">
        <section className="cts-team-group" aria-labelledby={`team-group-${node.id}`}>
          <header>
            <Network aria-hidden className="size-4 shrink-0 text-[var(--accent)]" />
            <h2 id={`team-group-${node.id}`}>{node.name}</h2>
          </header>
          {node.children.length > 0 ? (
            <ul className="cts-team-node-grid">
              {node.children.map((child) => (
                <TeamNode key={child.id} node={child} />
              ))}
            </ul>
          ) : (
            <p className="cts-team-empty">Les membres de ce pôle seront ajoutés par le bureau.</p>
          )}
        </section>
      </li>
    );
  }

  if (!node.person) return null;

  return (
    <li className="cts-team-node cts-team-person-node">
      <MemberCard person={node.person} root={root} />
      {node.children.length > 0 && (
        <ul className="cts-team-node-grid cts-team-children">
          {node.children.map((child) => (
            <TeamNode key={child.id} node={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function TeamGrid({
  nodes,
  hasContentError = false,
}: {
  nodes: OrgTreeNode[];
  hasContentError?: boolean;
}) {
  if (nodes.length === 0) {
    return (
      <p className="cts-team-empty" role={hasContentError ? "alert" : "status"}>
        {hasContentError
          ? "La structure de l’équipe est en cours de mise à jour. Réessaie bientôt."
          : "La composition du bureau sera publiée ici prochainement."}
      </p>
    );
  }

  return (
    <ul className="cts-team-tree" aria-label="Membres et structure du bureau">
      {nodes.map((node) => (
        <TeamNode key={node.id} node={node} root />
      ))}
    </ul>
  );
}
