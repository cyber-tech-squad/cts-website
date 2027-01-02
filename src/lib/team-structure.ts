import type { TeamNode } from "@/lib/content";

export type OrgPerson = {
  id: string;
  name: string;
  initials: string;
  role: string;
  description: string;
  photo: string;
  niveau: string;
  filiere: string;
  skills: string[];
  linkedin: string;
  github: string;
};

export type OrgTreeNode = {
  id: string;
  kind: "person" | "group";
  name: string;
  order: number;
  person: OrgPerson | null;
  children: OrgTreeNode[];
};

function initialsOf(firstName: string, lastName: string): string {
  const words = firstName.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return `${words[0]?.[0] ?? ""}${lastName.trim()[0] ?? ""}`.toUpperCase();
}

function personFromNode(node: Extract<TeamNode, { nodeType: "person" }>): OrgPerson {
  return {
    id: node.slug,
    name: node.name,
    initials: initialsOf(node.firstName, node.lastName),
    role: node.role,
    description: node.description,
    photo: node.photo ?? "",
    niveau: node.niveau ?? "",
    filiere: node.filiere ?? "",
    skills: node.skills ?? [],
    linkedin: node.linkedin ?? "",
    github: node.github ?? "",
  };
}

export function buildOrgTree(nodes: TeamNode[]): OrgTreeNode[] {
  if (nodes.length === 0) return [];

  const byId = new Map<string, OrgTreeNode>();
  for (const node of nodes) {
    if (byId.has(node.slug)) throw new Error(`Identifiant d’organigramme dupliqué : ${node.slug}.`);
    byId.set(node.slug, {
      id: node.slug,
      kind: node.nodeType,
      name: node.name,
      order: node.order ?? 99,
      person: node.nodeType === "person" ? personFromNode(node) : null,
      children: [],
    });
  }

  const roots: OrgTreeNode[] = [];
  for (const node of nodes) {
    const treeNode = byId.get(node.slug)!;
    if (!node.parent) {
      roots.push(treeNode);
      continue;
    }

    const parent = byId.get(node.parent);
    if (!parent) {
      throw new Error(`Le parent « ${node.parent} » de « ${node.slug} » est introuvable.`);
    }
    parent.children.push(treeNode);
  }

  if (roots.length !== 1) {
    throw new Error(`L’organigramme doit avoir une seule racine; ${roots.length} trouvée(s).`);
  }

  const visited = new Set<string>();
  const visit = (node: OrgTreeNode) => {
    if (visited.has(node.id))
      throw new Error(`Cycle détecté dans l’organigramme à « ${node.id} ».`);
    visited.add(node.id);
    node.children.forEach(visit);
  };
  visit(roots[0]);
  if (visited.size !== nodes.length) {
    throw new Error("L’organigramme contient une boucle ou des nœuds non reliés à sa racine.");
  }

  const sortChildren = (node: OrgTreeNode) => {
    node.children.sort(
      (left, right) => left.order - right.order || left.name.localeCompare(right.name),
    );
    node.children.forEach(sortChildren);
  };
  sortChildren(roots[0]);

  return roots;
}
