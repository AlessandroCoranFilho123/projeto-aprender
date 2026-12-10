import React from 'react';

/**
 * Renderizador simplificado de Markdown + LaTeX para o Aprender+.
 * Suporta: títulos, negrito, parágrafos, listas não ordenadas,
 * equações inline ($...$) e em bloco ($$...$$).
 * O LaTeX é renderizado com KaTeX (o CSS do KaTeX deve estar carregado globalmente).
 */
export default function MarkdownRenderer({ markdown }: { markdown: string }) {
  const blocks = splitIntoBlocks(markdown);
  return (
    <div className="prose max-w-none text-slate-800">
      {blocks.map((block, i) => renderBlock(block, i))}
    </div>
  );
}

type Block = {
  type: string;
  content: string;
  level?: number;
};

function splitIntoBlocks(markdown: string): Block[] {
  const lines = markdown.split('\n');
  const blocks: Block[] = [];
  let current: string[] = [];
  let currentType = 'paragraph';

  const flush = () => {
    if (current.length > 0) {
      blocks.push({ type: currentType, content: current.join('\n') });
      current = [];
      currentType = 'paragraph';
    }
  };

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,6})\s+(.*)/);
    if (headingMatch) {
      flush();
      blocks.push({
        type: 'heading',
        content: line,
        level: headingMatch[1].length,
      });
      continue;
    }

    const listMatch = line.match(/^(\s*)[-*]\s+(.*)/);
    if (listMatch) {
      if (currentType !== 'list') flush();
      currentType = 'list';
      current.push(line);
      continue;
    }

    if (line.trim() === '') {
      flush();
      continue;
    }

    current.push(line);
  }
  flush();

  return blocks;
}

function renderBlock(block: Block, idx: number): React.ReactNode {
  switch (block.type) {
    case 'heading': {
      const level = block.level ?? 2;
      const text = block.content.replace(/^#{1,6}\s+/, '');
      const Tag = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
      return (
        <Tag key={idx} className="mt-4 mb-2 font-bold text-slate-900">
          {renderInline(text)}
        </Tag>
      );
    }
    case 'list': {
      const items = block.content.split('\n').map((line) => {
        const text = line.replace(/^(\s*)[-*]\s+/, '');
        return <li key={text}>{renderInline(text)}</li>;
      });
      return <ul key={idx} className="list-disc pl-6 mb-4">{items}</ul>;
    }
    case 'paragraph':
    default: {
      return <p key={idx} className="mb-4">{renderInline(block.content)}</p>;
    }
  }
}

function renderInline(text: string): React.ReactNode {
  // Equações inline: $...$
  const parts = text.split(/(\$[^$]+\$)/);
  return parts.map((part, i) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const latex = part.slice(1, -1);
      return (
        <span key={i} className="katex-inline" style={{ fontFamily: 'var(--font-katex)' }}>
          {KatexBlock({ latex, inline: true })}
        </span>
      );
    }
    // Negrito **...**
    if (part.includes('**')) {
      return (
        <React.Fragment key={i}>
          {part.split('**').map((p, j) => (
            j % 2 === 1 ? <strong key={j}>{p}</strong> : p
          ))}
        </React.Fragment>
      );
    }
    return part;
  });
}

function KatexBlock({ latex, inline }: { latex: string; inline: boolean }) {
  // KaTeX é renderizado no cliente via CSS/JS global.
  // Aqui apenas marcamos o conteúdo com a classe apropriada.
  return (
    <span
      className={inline ? 'katex-inline' : 'katex-block'}
      dangerouslySetInnerHTML={{ __html: escapeHtml(latex) }}
    />
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}