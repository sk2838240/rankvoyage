import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  // Handle **bold**, *italic*, `code`, and [label](url)
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#0B2240]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded-lg bg-blue-50 px-1.5 py-0.5 font-mono text-[0.88em] text-blue-700 border border-blue-100"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith('/');
      if (isInternal) {
        return (
          <Link
            key={idx}
            to={href}
            className="font-medium text-[#1D63ED] underline decoration-blue-300 underline-offset-4 hover:text-blue-800 hover:decoration-blue-600 transition"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#1D63ED] underline decoration-sky-300 underline-offset-4 hover:text-blue-800 transition"
        >
          <span>{label}</span>
          <ExternalLink className="w-3.5 h-3.5 inline shrink-0" />
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Ensure every heading line is followed by a blank line so "### Heading\nParagraph"
  // parses as a heading block plus a paragraph block (instead of one giant heading).
  const normalized = (content || '').replace(
    /^(#{2,3}[ \t].+?)[ \t]*\r?\n(?!\r?\n)/gm,
    '$1\n\n'
  );
  const blocks = normalized.split(/\n\n+/);

  return (
    <div className="space-y-6 text-[16.5px] leading-[1.82] text-slate-600">
      {blocks.map((rawBlock, i) => {
        const block = rawBlock.trim();
        if (!block) return null;

        if (block.startsWith('## ')) {
          const headingText = block.replace(/^##\s+/, '');
          const anchorId = headingText
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          return (
            <h2
              key={i}
              id={anchorId}
              className="scroll-mt-28 pt-5 text-2xl sm:text-[27px] font-bold text-[#0B2240] tracking-tight leading-snug"
            >
              {renderInline(headingText)}
            </h2>
          );
        }

        if (block.startsWith('### ')) {
          const headingText = block.replace(/^###\s+/, '');
          const anchorId = headingText
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          return (
            <h3
              key={i}
              id={anchorId}
              className="scroll-mt-28 pt-2 text-xl font-bold text-[#13325B] tracking-tight"
            >
              {renderInline(headingText)}
            </h3>
          );
        }

        if (block.startsWith('> ')) {
          const quoteText = block.replace(/^>\s+/gm, '');
          return (
            <blockquote
              key={i}
              className="rounded-3xl bg-gradient-to-r from-blue-50/90 to-sky-50/70 border-l-4 border-[#1D63ED] p-6 text-[#0B2240] font-medium italic shadow-sm"
            >
              {renderInline(quoteText)}
            </blockquote>
          );
        }

        const lines = block.split('\n');
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={i} className="space-y-3 pl-1">
              {lines.map((line, li) => (
                <li key={li} className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 rounded-full bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] shrink-0" />
                  <span>{renderInline(line.trim().replace(/^-\s+/, ''))}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={i} className="space-y-3.5 pl-1">
              {lines.map((line, li) => (
                <li key={li} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#1D63ED]">
                    {li + 1}
                  </span>
                  <span>{renderInline(line.trim().replace(/^\d+\.\s+/, ''))}</span>
                </li>
              ))}
            </ol>
          );
        }

        return <p key={i}>{renderInline(block)}</p>;
      })}
    </div>
  );
};
