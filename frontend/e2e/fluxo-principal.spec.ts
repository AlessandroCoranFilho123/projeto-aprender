import { expect, test, type Page } from '@playwright/test';

// As 5 questões da habilidade nat-add-single-digit (content/mathematics/
// fundamentos/questions/questoes.yml). A ordem é aleatória na sessão, então
// respondemos pelo enunciado, não pela posição.
const ANSWERS: Array<{ match: string; answer: (page: Page) => Promise<void> }> =
  [
    { match: '4+3', answer: clickOption('7') },
    { match: '5+5', answer: clickOption('true') },
    { match: '6+2', answer: fillNumeric('8') },
    { match: '9+1', answer: clickOption('10') },
    { match: '7+8', answer: fillNumeric('15') },
  ];

function clickOption(text: string) {
  return async (page: Page) => {
    if (text === 'true') {
      await page.getByRole('button', { name: /Verdadeiro/ }).click();
      return;
    }
    await page.locator('.opt', { hasText: text }).click();
  };
}

function fillNumeric(value: string) {
  return async (page: Page) => {
    await page.locator('#numeric-answer').fill(value);
  };
}

// Seleciona uma <option> cujo texto casa com `matcher`, sem depender do texto exato.
async function selectByText(page: Page, label: string, matcher: RegExp) {
  const select = page.getByLabel(label);
  const value = await select
    .locator('option', { hasText: matcher })
    .first()
    .getAttribute('value');
  if (value === null) {
    throw new Error(`Nenhuma opção de "${label}" casa com ${matcher}`);
  }
  await select.selectOption(value);
}

async function answerCurrentQuestion(page: Page) {
  const raw = await page.locator('.stmt').innerText();
  const flat = raw.replace(/\s/g, '');
  const found = ANSWERS.find(({ match }) => flat.includes(match));
  if (!found) {
    throw new Error(`Questão não reconhecida pelo teste: ${raw}`);
  }
  await found.answer(page);
}

async function answerAllQuestions(page: Page) {
  for (let i = 0; i < 10; i += 1) {
    const finished = page.getByRole('heading', { name: 'Sessão concluída' });
    if (await finished.isVisible().catch(() => false)) return;
    await page.locator('.stmt').waitFor();
    await answerCurrentQuestion(page);
    await page.getByRole('button', { name: 'Responder' }).click();
    await expect(page.locator('.fb.ok, .fb.bad')).toBeVisible();
    await expect(page.locator('.fb.ok')).toBeVisible();
    const next = page.getByRole('button', {
      name: /Próxima questão|Finalizar sessão/,
    });
    await next.click();
  }
  await expect(
    page.getByRole('heading', { name: 'Sessão concluída' })
  ).toBeVisible();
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
    await expect(page.getByText('5', { exact: true }).first()).toBeVisible();
  });

  test('filtro de dificuldade limita a sessão à questão média', async ({
    page,
  }) => {
    await page.goto('/praticar');
    await selectByText(page, 'Tema', /Fundamentos/);
    await selectByText(page, 'Habilidade', /Adição de um dígito/);
    await selectByText(page, 'Dificuldade', /Média/);
    await page.getByRole('button', { name: 'Iniciar sessão' }).click();

    // Única questão média desta habilidade: "Qual é o resultado de 7 + 8?"
    await expect(page.getByText('Questão 1 de 1')).toBeVisible();
    await page.locator('#numeric-answer').fill('15');
    await page.getByRole('button', { name: 'Responder' }).click();
    await expect(page.locator('.fb.ok')).toBeVisible();
    await page.getByRole('button', { name: /Finalizar sessão/ }).click();
    await expect(
      page.getByRole('heading', { name: 'Sessão concluída' })
    ).toBeVisible();
  });
});
