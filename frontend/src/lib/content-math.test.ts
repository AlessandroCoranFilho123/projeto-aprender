/**
 * Guarda de conteúdo: TODO bloco de matemática ($...$ e $$...$$) dos arquivos
 * .md (lições) e .yml (questões: enunciados, alternativas e explicações) em
 * content/ deve ser aceito pelo KaTeX em modo estrito.
 *
 * Regra de ouro: o conteúdo ensinado na tela nunca pode quebrar o renderer.
 * A versão de produção do renderer usa strict:false/throwOnError:false por
 * resiliência; este teste é quem fala "não" durante o desenvolvimento/CI.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import katex from 'katex';

// vitest roda com cwd no frontend/; o catálogo fica na raiz do monorepo.
const CONTENT_DIR = path.resolve(process.cwd(), '../content');

type MathBlock = { file: string; snippet: string; display: boolean };

function listFiles(dir: string, extension: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...listFiles(full, extension));
    } else if (entry.endsWith(extension)) {
      out.push(full);
    }
  }
  return out;
}

// Espelha o renderer: "\$" é um cifrão literal (ex.: "R\$ 1.000") e nunca
// abre/fecha matemática.
const DOLLAR = '\u0001';
const maskDollars = (text: string) => text.replace(/\\\$/g, DOLLAR);
const unmaskForKaTeX = (text: string) => text.split(DOLLAR).join('\\$');

function extractMathFromSource(text: string, rel: string): MathBlock[] {
  const source = maskDollars(text);
  const blocks: MathBlock[] = [];

  // Blocos $$...$$ (podem ocupar múltiplas linhas)
  for (const match of source.matchAll(/\$\$([\s\S]+?)\$\$/g)) {
    blocks.push({
      file: rel,
      snippet: unmaskForKaTeX(match[1].trim()),
      display: true,
    });
  }

  // Inline $...$ por linha, ignorando o que estava dentro de blocos $$
  const withoutBlocks = source.replace(/\$\$[\s\S]+?\$\$/g, '');
  for (const line of withoutBlocks.split('\n')) {
    for (const match of line.matchAll(/(?<!\\)\$([^$\n]+?)\$/g)) {
      blocks.push({
        file: rel,
        snippet: unmaskForKaTeX(match[1].trim()),
        display: false,
      });
    }
  }
  return blocks;
}

function extractMath(file: string): MathBlock[] {
  return extractMathFromSource(
    readFileSync(file, 'utf8'),
    path.relative(CONTENT_DIR, file)
  );
}

// YAML de questões: os textos são strings entre aspas duplas, com \\ e \"
// escapados pelo gerador. Cada escalar é tratado como uma linha de Markdown.
function extractYamlMath(file: string): MathBlock[] {
  const scalars: string[] = [];
  const raw = readFileSync(file, 'utf8');
  for (const match of raw.matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
    scalars.push(match[1].replace(/\\(["\\])/g, '$1'));
  }
  return extractMathFromSource(
    scalars.join('\n'),
    path.relative(CONTENT_DIR, file)
  );
}

describe('conteúdo matemático (content/**/*.md e *.yml)', () => {
  const markdownFiles = listFiles(CONTENT_DIR, '.md');
  const yamlFiles = listFiles(CONTENT_DIR, '.yml');
  const blocks = [
    ...markdownFiles.flatMap(extractMath),
    ...yamlFiles.flatMap(extractYamlMath),
  ];

  it('encontra equações para verificar', () => {
    expect(markdownFiles.length).toBeGreaterThan(400);
    expect(yamlFiles.length).toBeGreaterThan(30);
    expect(blocks.length).toBeGreaterThan(500);
  });

  it('não usa ambientes que o KaTeX não suporta', () => {
    const unsupported = /\\cline|\\begin\{(?:array|matrix|pmatrix)\}\{[^}]*@/
      .source;
    const offenders = blocks.filter((b) =>
      new RegExp(unsupported).test(b.snippet)
    );
    expect(
      offenders.map((b) => `${b.file}: ${b.snippet.slice(0, 80)}`),
      '\\cline e espaçamento de coluna @{...} nao existem no KaTeX'
    ).toEqual([]);
  });

  it.each(
    blocks.map((b) => [`${b.file} :: ${b.snippet.slice(0, 60)}`, b] as const)
  )('KaTeX estrito aceita: %s', (_label, block) => {
    expect(() =>
      katex.renderToString(block.snippet, {
        throwOnError: true,
        strict: 'error',
        trust: false,
        displayMode: block.display,
      })
    ).not.toThrow();
  });
});
