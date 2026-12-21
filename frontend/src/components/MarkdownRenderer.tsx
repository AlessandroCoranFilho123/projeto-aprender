import React, { useMemo } from 'react';
import katex from 'katex';
// KaTeX so entra no bundle das rotas que renderizam conteudo rico, nao no layout raiz.
import 'katex/dist/katex.min.css';

type TableAlign = 'left' | 'right' | 'center' | null;

type Block =
  | { type: 'heading'; level: number; content: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'paragraph'; content: string }
  | { type: 'quote'; content: string }
  | { type: 'code'; content: string }
  | { type: 'math'; content: string }
  | { type: 'table'; header: string[]; align: TableAlign[]; rows: string[][] }
  | { type: 'hr' };

/**
 * Markdown simplificado do projeto: títulos, listas, tabelas de tubos, citação,
 * código, negrito, `code` inline e LaTeX ($...$ e $$...$$) via KaTeX.
 */
function MarkdownRenderer({
  markdown,
  className,
}: {
  markdown: string;
  className?: string;
}) {
  const rendered = useMemo(
    () =>
      parseBlocks(markdown).map((block, index) => renderBlock(block, index)),
    [markdown]
  );

  return (
    <div className={`md${className ? ` ${className}` : ''}`}>{rendered}</div>
  );
}

export default React.memo(MarkdownRenderer);

/** Versão inline para opções de múltipla escolha e chips. */
export const RichText = React.memo(function RichText({
  text,
}: {
  text: string;
}) {
  const content = useMemo(() => renderInline(text), [text]);
  return <span>{content}</span>;
});

function splitTableRow(line: string): string[] {
  let content = line.trim();
  if (content.startsWith('|')) content = content.slice(1);
  if (content.endsWith('|') && !content.endsWith('\\|')) {
    content = content.slice(0, -1);
  }
  const cells: string[] = [];
  let cell = '';
  for (let i = 0; i < content.length; i += 1) {
    const char = content[i];
    if (char === '\\' && content[i + 1] === '|') {
      cell += '|';
      i += 1;
      continue;
    }
    if (char === '|') {
      cells.push(cell.trim());
      cell = '';
      continue;
    }
    cell += char;
  }
  cells.push(cell.trim());
  return cells;
}

function parseTableAlignments(line: string): TableAlign[] | null {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return null;
  const cells = splitTableRow(trimmed);
  if (cells.length === 0) return null;
  const alignments: TableAlign[] = [];
  for (const cell of cells) {
    const match = cell.match(/^(:?)(-{3,})(:?)$/);
    if (!match) return null;
    alignments.push(
      match[1] && match[3]
        ? 'center'
        : match[1]
          ? 'left'
          : match[3]
            ? 'right'
            : null
    );
  }
  return alignments;
}

function isTableStart(lines: string[], index: number): boolean {
  const header = lines[index]?.trim() ?? '';
  if (!header.startsWith('|')) return false;
  const align = lines[index + 1]
    ? parseTableAlignments(lines[index + 1])
    : null;
  if (!align) return false;
  return splitTableRow(header).length === align.length;
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    // Bloco de código
    if (trimmed.startsWith('```')) {
      const content: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        content.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', content: content.join('\n') });
      continue;
    }

    // LaTeX em bloco: $$ ... $$
    if (trimmed.startsWith('$$')) {
      const rest = trimmed.slice(2);
      if (rest.endsWith('$$') && rest.length > 2) {
        blocks.push({ type: 'math', content: rest.slice(0, -2).trim() });
        index += 1;
        continue;
      }

      const content: string[] = [];
      if (rest) content.push(rest);
      index += 1;
      while (index < lines.length) {
        const current = lines[index];
        const end = current.indexOf('$$');
        if (end >= 0) {
          content.push(current.slice(0, end));
          index += 1;
          break;
        }
        content.push(current);
        index += 1;
      }
      blocks.push({ type: 'math', content: content.join('\n').trim() });
      continue;
    }

    // Tabela de tubos (GFM)
    if (isTableStart(lines, index)) {
      const header = splitTableRow(lines[index]);
      const align = parseTableAlignments(lines[index + 1]) ?? [];
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        const cells = splitTableRow(lines[index]);
        rows.push(
          Array.from({ length: header.length }, (_, i) => cells[i] ?? '')
        );
        index += 1;
      }
      blocks.push({ type: 'table', header, align, rows });
      continue;
    }

    // Título
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1].length,
        content: heading[2],
      });
      index += 1;
      continue;
    }

    // Linha horizontal
    if (/^(---|\*\*\*|___)$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      index += 1;
      continue;
    }

    // Citação
    if (trimmed.startsWith('>')) {
      const content: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('>')) {
        content.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push({ type: 'quote', content: content.join('\n') });
      continue;
    }

    // Lista não ordenada
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*+]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*+]\s+/, ''));
        index += 1;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Lista ordenada
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*\d+[.)]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+[.)]\s+/, ''));
        index += 1;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Parágrafo
    const paragraph: string[] = [];
    while (index < lines.length) {
      const current = lines[index];
      const currentTrimmed = current.trim();
      if (
        !currentTrimmed ||
        currentTrimmed.startsWith('```') ||
        currentTrimmed.startsWith('$$') ||
        currentTrimmed.startsWith('>') ||
        isTableStart(lines, index) ||
        /^(#{1,6})\s+/.test(currentTrimmed) ||
        /^\s*[-*+]\s+/.test(current) ||
        /^\s*\d+[.)]\s+/.test(current) ||
        /^(---|\*\*\*|___)$/.test(currentTrimmed)
      ) {
        break;
      }
      paragraph.push(current);
      index += 1;
    }
    blocks.push({ type: 'paragraph', content: paragraph.join('\n') });
  }

  return blocks;
}

function renderBlock(block: Block, key: number): React.ReactNode {
  switch (block.type) {
    case 'heading': {
      const Tag = `h${Math.min(block.level, 4)}` as 'h1' | 'h2' | 'h3' | 'h4';
      return <Tag key={key}>{renderInline(block.content)}</Tag>;
    }
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag key={key}>
          {block.items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </Tag>
      );
    }
    case 'quote':
      return <blockquote key={key}>{renderInline(block.content)}</blockquote>;
    case 'code':
      return (
        <pre key={key}>
          <code>{block.content}</code>
        </pre>
      );
    case 'math':
      return (
        <div
          key={key}
          className="katex-block"
          dangerouslySetInnerHTML={{ __html: renderMath(block.content, true) }}
        />
      );
    case 'table':
      return (
        <div key={key} className="table-wrap md-table-wrap">
          <table className="tbl md-table">
            <thead>
              <tr>
                {block.header.map((cell, index) => (
                  <th
                    key={index}
                    style={{ textAlign: block.align[index] ?? undefined }}
                  >
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      style={{
                        textAlign: block.align[cellIndex] ?? undefined,
                      }}
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'hr':
      return <hr key={key} />;
    case 'paragraph':
    default:
      return <p key={key}>{renderInline(block.content)}</p>;
  }
}

const INLINE_PATTERN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|`[^`]+`|\*\*[^*]+\*\*)/g;

// "\$" é um cifrão literal (ex.: "R\$ 1.000"): nunca abre nem fecha matemática.
// Mascaramos com um caractere de controle antes de tokenizar e desfazemos
// na hora de renderizar.
const DOLLAR = '\u0001';
const maskDollars = (text: string) => text.replace(/\\\$/g, DOLLAR);
const unmaskForKaTeX = (text: string) => text.split(DOLLAR).join('\\$');
const unmaskForText = (text: string) => text.split(DOLLAR).join('$');

function renderInline(text: string): React.ReactNode[] {
  return maskDollars(text)
    .split(INLINE_PATTERN)
    .filter((part) => part !== '')
    .map((part, index) => {
      if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
        return (
          <span
            key={index}
            dangerouslySetInnerHTML={{
              __html: renderMath(unmaskForKaTeX(part.slice(2, -2)), true),
            }}
          />
        );
      }

      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        return (
          <span
            key={index}
            dangerouslySetInnerHTML={{
              __html: renderMath(unmaskForKaTeX(part.slice(1, -1)), false),
            }}
          />
        );
      }

      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return <code key={index}>{unmaskForText(part.slice(1, -1))}</code>;
      }

      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={index}>
            {renderInline(unmaskForText(part.slice(2, -2)))}
          </strong>
        );
      }

      return <React.Fragment key={index}>{unmaskForText(part)}</React.Fragment>;
    });
}

function renderMath(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return escapeHtml(latex);
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
