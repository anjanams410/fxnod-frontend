import type { ReactNode } from "react";

function isSafeLink(href: string): boolean {
  return /^(https?:\/\/|mailto:|\/(?![\\/])|#)/i.test(href);
}

function renderInline(text: string): ReactNode[] {
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));

    if (match[2] && match[3]) {
      nodes.push(
        isSafeLink(match[3]) ? (
          <a key={match.index} href={match[3]}>{renderInline(match[2])}</a>
        ) : (
          match[2]
        ),
      );
    } else if (match[4]) {
      nodes.push(<code key={match.index}>{match[4]}</code>);
    } else if (match[5] || match[6]) {
      nodes.push(<strong key={match.index}>{match[5] || match[6]}</strong>);
    } else {
      nodes.push(<em key={match.index}>{match[7] || match[8]}</em>);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function isBlockStart(line: string): boolean {
  return /^#{1,6}\s|^\s*[-*+]\s|^\s*\d+[.)]\s|^>\s?|^```|^(---+|\*\*\*+|___+)\s*$/.test(line);
}

function normalizeCopy(content: string): string {
  return content
    .replace(/\bdBot subscriptions\b/gi, "Active Tools")
    .replace(/\bTicket Management\b/gi, "Support");
}

export function MarkdownBody({ content }: { content: string }) {
  const lines = normalizeCopy(content).replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      const Heading = `h${heading[1].length}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      blocks.push(<Heading key={index}>{renderInline(heading[2])}</Heading>);
      index += 1;
      continue;
    }

    if (/^(---+|\*\*\*+|___+)$/.test(line)) {
      blocks.push(<hr key={index} />);
      index += 1;
      continue;
    }

    const codeFence = /^```(\w*)/.exec(line);
    if (codeFence) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !/^```\s*$/.test(lines[index].trim())) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push(
        <pre key={index}>
          <code className={codeFence[1] ? `language-${codeFence[1]}` : undefined}>
            {codeLines.join("\n")}
          </code>
        </pre>,
      );
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push(<blockquote key={index}><p>{renderInline(quoteLines.join(" "))}</p></blockquote>);
      continue;
    }

    const listMatch = /^\s*([-*+]|\d+[.)])\s+(.+)$/.exec(lines[index]);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[1]);
      const items: ReactNode[] = [];
      while (index < lines.length) {
        const item = /^\s*([-*+]|\d+[.)])\s+(.+)$/.exec(lines[index]);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        items.push(<li key={index}>{renderInline(item[2])}</li>);
        index += 1;
      }
      blocks.push(ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>);
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    if (paragraph.length) {
      blocks.push(<p key={index}>{renderInline(paragraph.join(" "))}</p>);
    } else {
      blocks.push(<p key={index}>{renderInline(line)}</p>);
      index += 1;
    }
  }

  return <>{blocks}</>;
}
