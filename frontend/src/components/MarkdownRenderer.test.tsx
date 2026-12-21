import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MarkdownRenderer, { RichText } from './MarkdownRenderer';

describe('MarkdownRenderer', () => {
  it('renderiza títulos, listas, citação e bloco de código', () => {
    const { container } = render(
      <MarkdownRenderer
        markdown={[
          '# Título',
          '',
          'Um parágrafo.',
          '',
          '- primeiro',
          '- segundo',
          '',
          '> citação',
          '',
          '```',
          'const x = 1;',
          '```',
        ].join('\n')}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Título' })
    ).toBeTruthy();
    expect(screen.getByText('Um parágrafo.')).toBeTruthy();
    expect(screen.getByRole('list')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('citação').closest('blockquote')).not.toBeNull();
    expect(container.querySelector('pre code')?.textContent).toBe(
      'const x = 1;'
    );
  });

  it('renderiza negrito, código inline e LaTeX com KaTeX', () => {
    const { container } = render(
      <MarkdownRenderer markdown={'Texto **forte**, `inline` e $x^2 + 1$.'} />
    );

    expect(screen.getByText('forte').tagName).toBe('STRONG');
    expect(screen.getByText('inline').tagName).toBe('CODE');
    expect(container.querySelector('.katex')).not.toBeNull();
  });

  it('renderiza bloco $$ e a versão inline usada nas alternativas', () => {
    const { container } = render(
      <MarkdownRenderer markdown={'$$\n\\frac{1}{2}\n$$'} />
    );
    expect(container.querySelector('.katex-block .katex')).not.toBeNull();

    render(<RichText text="**5** e $2+3$" />);
    expect(screen.getByText('5').tagName).toBe('STRONG');
  });

  it('renderiza tabelas de tubos com cabeçalho, alinhamento e linhas', () => {
    render(
      <MarkdownRenderer
        markdown={[
          '| × | Tabuada do 1 | Tabuada do 2 |',
          '|---:|:---:|---|',
          '| 1 | 1 × 1 = 1 | 1 × 2 = 2 |',
          '| 2 | 2 × 1 = 2 | 2 × 2 = 4 |',
        ].join('\n')}
      />
    );

    expect(screen.getByRole('table')).toBeTruthy();
    expect(
      screen.getAllByRole('columnheader').map((cell) => cell.textContent)
    ).toEqual(['×', 'Tabuada do 1', 'Tabuada do 2']);
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(
      screen.getByRole('columnheader', { name: '×' }).style.textAlign
    ).toBe('right');
    expect(
      screen.getByRole('columnheader', { name: 'Tabuada do 1' }).style.textAlign
    ).toBe('center');
  });

  it('não interpreta HTML bruto nem quebra com LaTeX inválido', () => {
    const { container } = render(
      <MarkdownRenderer markdown={'<script>alert(1)</script>\n\n$\\frac{1}$'} />
    );

    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('<script>alert(1)</script>');
    expect(container.textContent).toContain('\\frac{1}');
  });
});
