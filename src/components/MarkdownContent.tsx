import type { ReactNode } from "react";

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] };

function renderInline(text: string): ReactNode[] {
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|__(.+?)__|\*(.+?)\*|`([^`]+)`/g;
  const output: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) output.push(text.slice(cursor, index));

    const [source, linkText, linkHref, boldA, boldB, emphasis, code] = match;
    if (linkText && linkHref) {
      const safeHref =
        linkHref.startsWith("/") && !linkHref.startsWith("//")
          ? linkHref
          : isSafeExternalHref(linkHref)
            ? linkHref
            : null;
      output.push(
        safeHref ? (
          <a key={index} href={safeHref}>
            {linkText}
          </a>
        ) : (
          linkText
        ),
      );
    } else if (boldA || boldB) {
      output.push(<strong key={index}>{boldA ?? boldB}</strong>);
    } else if (emphasis) {
      output.push(<em key={index}>{emphasis}</em>);
    } else if (code) {
      output.push(<code key={index}>{code}</code>);
    } else {
      output.push(source);
    }
    cursor = index + source.length;
  }

  if (cursor < text.length) output.push(text.slice(cursor));
  return output;
}

function isSafeExternalHref(href: string): boolean {
  try {
    return ["https:", "http:", "mailto:"].includes(new URL(href).protocol);
  } catch {
    return false;
  }
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.trim().split(/\r?\n/);
  const blocks: Block[] = [];

  for (let index = 0; index < lines.length;) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      index += 1;
      continue;
    }

    const listItem = line.match(/^(?:[-*]\s+|\d+[.)]\s+)(.+)$/);
    if (listItem) {
      const ordered = /^\d/.test(line);
      const items: string[] = [];
      while (index < lines.length) {
        const match = lines[index].trim().match(/^(?:[-*]\s+|\d+[.)]\s+)(.+)$/);
        if (!match || /^\d/.test(lines[index].trim()) !== ordered) break;
        items.push(match[1]);
        index += 1;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim()) {
      const next = lines[index].trim();
      if (/^#{1,4}\s+/.test(next) || /^(?:[-*]\s+|\d+[.)]\s+)/.test(next)) break;
      paragraph.push(next);
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }

  const firstHeadingLevel = blocks.find((block) => block.type === "heading")?.level;
  if (firstHeadingLevel === undefined) return blocks;

  return blocks.map((block) =>
    block.type === "heading"
      ? { ...block, level: Math.min(4, block.level - firstHeadingLevel + 1) }
      : block,
  );
}

function renderBlock(block: Block, index: number): ReactNode {
  if (block.type === "heading") {
    const Tag = `h${block.level + 1}` as "h2" | "h3" | "h4" | "h5";
    return <Tag key={index}>{renderInline(block.text)}</Tag>;
  }

  if (block.type === "list") {
    const Tag = block.ordered ? "ol" : "ul";
    return (
      <Tag key={index}>
        {block.items.map((item, itemIndex) => (
          <li key={`${index}-${itemIndex}`}>{renderInline(item)}</li>
        ))}
      </Tag>
    );
  }

  return <p key={index}>{renderInline(block.text)}</p>;
}

export function MarkdownContent({ content }: { content: string }) {
  const blocks = parseBlocks(content);
  return <div className="markdown-body">{blocks.map(renderBlock)}</div>;
}
