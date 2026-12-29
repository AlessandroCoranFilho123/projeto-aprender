import { expect, test, type Page } from '@playwright/test';

// As questões da habilidade nat-add-single-digit são aritmética de um dígito
// ("a + b"). O KaTeX duplica o texto (MathML + anotação TeX) em .stmt, então
// procuramos o padrão de soma de dígitos simples, que não casa com nada mais.
async function answerCurrentQuestion(page: Page) {
  const raw = await page.locator('.stmt').innerText();
  const flat = raw.replace(/\s/g, '');
  if (process.env.E2E_DEBUG) console.log('STMT>>>', JSON.stringify(flat));
  const match = flat.match(/([0-9])\s*\+\s*([0-9])/);
  if (!match) {
    throw new Error(`Questão não reconhecida pelo teste: ${raw}`);
  }
  const sum = Number(match[1]) + Number(match[2]);

  // Verdadeiro/Falso: a frase declara uma igualdade; confere se ela vale.
  // O KaTeX duplica o número ("15" vira "1515"), então desdobramos a metade.
  const claimed = /igual\D{0,4}(\d+)/.exec(flat);
  if (claimed) {
    let digits = claimed[1];
    const half = digits.length / 2;
    if (digits.length > 1 && digits.slice(0, half) === digits.slice(half)) {
      digits = digits.slice(0, half);
    }
    const isTrue = Number(digits) === sum;
    await page
      .getByRole('button', { name: isTrue ? /Verdadeiro/ : /Falso/ })
      .click();
    return;
  }

  // Campo numérico
  const numeric = page.locator('#numeric-answer');
  if (await numeric.isVisible().catch(() => false)) {
    await numeric.fill(String(sum));
    return;
  }

  // Múltipla escolha: clica na opção cujo conteúdo numérico é a soma.
  // O KaTeX duplica o texto (MathML + anotação TeX) em .innerText, então
  // "7" vira "77". Preferimos o formato duplicado e só depois o exato.
  const options = page.locator('.opt');
  const count = await options.count();
  const target = String(sum);
  const digitTexts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    digitTexts.push((await options.nth(i).innerText()).replace(/\D/g, ''));
  }
  let index = digitTexts.findIndex((d) => d === target + target);
  if (index === -1) index = digitTexts.findIndex((d) => d === target);
  if (index !== -1) {
    await options.nth(index).click();
    return;
  }
  throw new Error(`Nenhuma alternativa com a soma ${sum} em: ${raw}`);
}

// Responde todas as questões da sessão usando o resolvedor acima.
async function answerAllQuestions(page: Page) {
  for (let i = 0; i < 12; i += 1) {
    const finished = page.getByRole('heading', { name: 'Sessão concluída' });
    if (await finished.isVisible().catch(() => false)) return;
    await page.locator('.stmt').waitFor();
    await answerCurrentQuestion(page);
    await page.getByRole('button', { name: 'Responder' }).click();
    await expect(page.locator('.fb.ok, .fb.bad')).toBeVisible();
    const next = page.getByRole('button', {
      name: /Próxima questão|Finalizar sessão/,
    });
    await next.click();
  }
  await expect(
    page.getByRole('heading', { name: 'Sessão concluída' })
  ).toBeVisible();
}

// Seleciona uma <option> cujo texto casa com `matcher`, sem depender do texto exato.
// Usa o papel combobox + nome acessível exato: getByLabel casaria por substring
// com o alternador de tema ("Ativar tema escuro" contém "tema") e, com
// `exact`, não casaria porque o <label> embrulha o <select> (o texto do label
// inclui as opções). O nome acessível do combobox é só o rótulo ("Disciplina").
async function selectByText(page: Page, label: string, matcher: RegExp) {
  const select = page.getByRole('combobox', { name: label, exact: true });
  const value = await select
    .locator('option', { hasText: matcher })
    .first()
    .getAttribute('value');
  if (value === null) {
    throw new Error(`Nenhuma opção de "${label}" casa com ${matcher}`);
  }
  await select.selectOption(value);
}

test.describe('Fluxo principal', () => {
  test('navega da trilha até a lição de uma habilidade', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Painel', exact: true })
    ).toBeVisible();

    await page.getByRole('link', { name: 'Trilha' }).first().click();
    await expect(
      page.getByRole('heading', { name: 'Trilha', exact: true })
    ).toBeVisible();

    await page.getByRole('link', { name: /Matemática/ }).click();
    await expect(
      page.getByRole('heading', { name: 'Matemática', exact: true })
    ).toBeVisible();

    await page.getByRole('link', { name: /Fundamentos/ }).click();
    const skill = page.locator('article.step', {
      hasText: 'Adição de um dígito',
    });
    await expect(skill).toBeVisible();
    await skill.getByRole('link', { name: 'Estudar teoria' }).click();
    await expect(page.getByText('Teoria e exemplos')).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Praticar com questões' })
    ).toBeVisible();
  });

  test('pratica, recebe correção e registra no histórico', async ({ page }) => {
    await page.goto('/praticar');
    await expect(
      page.getByRole('heading', { name: 'Praticar', exact: true })
    ).toBeVisible();

    await selectByText(page, 'Disciplina', /Matemática/);
    await selectByText(page, 'Tema', /Fundamentos/);
    await selectByText(page, 'Habilidade', /Adição de um dígito/);
    await page.getByRole('button', { name: 'Iniciar sessão' }).click();

    await answerAllQuestions(page);

    await expect(
      page.getByRole('heading', { name: 'Sessão concluída' })
    ).toBeVisible();
    await expect(page.getByText('100%')).toBeVisible();

    await page.getByRole('link', { name: 'Ver no histórico' }).click();
    await expect(
      page.getByRole('heading', { name: 'Histórico', exact: true })
    ).toBeVisible();
    await expect(page.getByText('questões respondidas')).toBeVisible();
    // A sessão responde as 10 questões da habilidade.
    await expect(page.getByText('10', { exact: true }).first()).toBeVisible();
  });

  test('filtro de dificuldade limita a sessão às questões médias', async ({
    page,
  }) => {
    await page.goto('/praticar');
    // Fixa a disciplina: o catálogo tem "Fundamentos" em várias disciplinas e a
    // habilidade "Adição de um dígito" só existe em Matemática.
    await selectByText(page, 'Disciplina', /Matemática/);
    await selectByText(page, 'Tema', /Fundamentos/);
    await selectByText(page, 'Habilidade', /Adição de um dígito/);
    await selectByText(page, 'Dificuldade', /Média/);
    await page.getByRole('button', { name: 'Iniciar sessão' }).click();

    // Habilidade tem exatamente 2 questões médias.
    await expect(page.getByText('Questão 1 de 2')).toBeVisible();
    await answerAllQuestions(page);
    await expect(
      page.getByRole('heading', { name: 'Sessão concluída' })
    ).toBeVisible();
  });
});
