// Utilitários compartilhados do gerador de questões do Fundamentos.
// Todo gabarito é calculado aqui — nunca digitado à mão.
// Determinístico: mesma semente => mesmo arquivo gerado.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const rng = mulberry32(20261215);

export const randint = (min, max) => Math.floor(rng() * (max - min + 1)) + min;
export const pick = (list) => list[Math.floor(rng() * list.length)];

export function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const yamlString = (value) =>
  String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');

const base = (id, difficulty, skill, statement, rest) => ({
  id,
  type: rest.type,
  difficulty,
  skills: [skill],
  statement,
  ...rest,
});

export const numeric = (id, difficulty, skill, statement, value, explanation) => {
  if (value !== null && typeof value === 'object') {
    throw new TypeError(
      `Questão ${id}: numeric espera um valor escalar; use numericValue para gabaritos tipados (decimal/fraction)`
    );
  }
  return base(id, difficulty, skill, statement, {
    type: 'numeric',
    answer: { type: 'exact_integer', value },
    explanation,
  });
};

/** numeric com gabarito arbitrário: use integer()/decimal()/fraction(). */
export const numericValue = (
  id,
  difficulty,
  skill,
  statement,
  answer,
  explanation
) =>
  base(id, difficulty, skill, statement, {
    type: 'numeric',
    answer,
    explanation,
  });

/** Gabarito inteiro. */
export const integer = (value) => ({ type: 'exact_integer', value });

/**
 * Gabarito decimal serializado como string com vírgula ("2,5"). O backend
 * trata "1.000" (ponto + grupo de 3 dígitos) como milhar pt-BR, nunca como
 * decimal — por isso decimais só saem com vírgula. Arredonda a 3 casas.
 */
export const decimal = (value) => ({
  type: 'exact_value',
  value: String(Math.round(value * 1000) / 1000).replace('.', ','),
});

/** Gabarito fração ("3/4"); a correção aceita não simplificada. */
export const fraction = (n, d) => ({ type: 'exact_value', value: `${n}/${d}` });

export const trueFalse = (id, difficulty, skill, statement, value, explanation) =>
  base(id, difficulty, skill, statement, {
    type: 'true_false',
    answer: value,
    explanation,
  });

/**
 * TF com gabarito CALCULADO: a resposta é derivada dos operandos (mesmos
 * valores usados no enunciado), nunca digitada — elimina a classe de bug em
 * que a frase e o gabarito divergem (ex.: "0,7 e 7 são iguais" é false,
 * não true). Para valores decimais, operandos em milésimos (inteiros).
 */
export const tfEq = (id, difficulty, skill, statement, a, b, explanation) =>
  trueFalse(id, difficulty, skill, statement, a === b, explanation);

export const tfGt = (id, difficulty, skill, statement, a, b, explanation) =>
  trueFalse(id, difficulty, skill, statement, a > b, explanation);

function rationalKey(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(Math.abs(num), den) || 1;
  return `@${num / g}/${den / g}`;
}

/**
 * Chave canônica do valor de uma alternativa: frações (incluindo
 * \frac{a}{b}), decimais (vírgula ou ponto brasileira) e inteiros com
 * separador de milhar pt-BR (7.000 = 7000 ≠ 7) comparam por valor racional
 * (0.5 = 1/2 = 2/4). Texto não numérico compara em caixa minúscula.
 */
export function optionValueKey(text) {
  let t = String(text)
    .replace(/\\\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\%/g, '%')
    .replace(/%/g, '')
    .replace(/R\s*/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
  t = t.replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2');
  t = t.replace(/[{}]/g, '');
  const frac = t.match(/^(-?\d+)\/(\d+)$/);
  if (frac && Number(frac[2]) !== 0) return rationalKey(Number(frac[1]), Number(frac[2]));
  // Separador de milhar pt-BR: parte inteira com 1+ dígitos sem zero à
  // esquerda e grupos de exatamente 3 dígitos (7.000, 1.000.000).
  if (/^(-?[1-9]\d*)([.,]\d{3})+$/.test(t)) {
    return rationalKey(Number(t.replace(/[.,]/g, '')), 1);
  }
  const dec = t.match(/^(-?\d+)?[.,](\d+)$/);
  if (dec) {
    const sign = t.startsWith('-') ? -1 : 1;
    const intDigits = dec[1] ? dec[1].replace('-', '') : '0';
    return rationalKey(sign * Number(intDigits + dec[2]), 10 ** dec[2].length);
  }
  if (/^-?\d+$/.test(t)) return rationalKey(Number(t), 1);
  return t;
}

/** 4 alternativas; as distrações vêm com common_error quando fizer sentido. */
export function multipleChoice(id, difficulty, skill, statement, correctText, distractors, explanation) {
  if (!Array.isArray(distractors) || distractors.some((d) => !Array.isArray(d))) {
    throw new TypeError(
      `Questão ${id}: distratores devem ser lista de pares [texto, common_error?] — ` +
      'para 3 distratores simples sem erro comum, use mc4'
    );
  }
  // Guarda de qualidade: todo distrator precisa ter valor diferente do
  // gabarito e um do outro — inclusive frações equivalentes (4/10 = 2/5 =
  // 0.4). A violação lança em tempo de geração; a guarda não consome o RNG,
  // então a determinismo da saída é preservado.
  const seen = new Map([[optionValueKey(correctText), correctText]]);
  for (const [text] of distractors) {
    const key = optionValueKey(text);
    if (seen.has(key)) {
      throw new Error(
        `Questão ${id}: distrator "${text}" equivale a ${seen.get(key)} — ` +
        'gabarito e distratores precisam de valores distintos'
      );
    }
    seen.set(key, text);
  }
  const entries = [
    { text: correctText, common_error: null, correct: true },
    ...distractors.map(([text, err]) => ({ text, common_error: err ?? null, correct: false })),
  ];
  const letters = shuffle(['a', 'b', 'c', 'd']);
  const shuffled = shuffle(entries);
  const options = shuffled.map((opt, index) => ({
    id: letters[index],
    text: opt.text,
    ...(opt.common_error ? { common_error: opt.common_error } : {}),
  }));
  const answer = options[shuffled.findIndex((opt) => opt.correct)].id;
  return base(id, difficulty, skill, statement, {
    type: 'multiple_choice',
    options,
    answer,
    explanation,
  });
}

/** Explicação mínima e verificável derivada do enunciado e do gabarito. */
export function explainChoice(statement, correct) {
  const s = String(statement).trim();
  const c = String(correct).trim().replace(/[.;]+$/, '');
  if (s.endsWith(':')) return `${s} ${c}.`;
  if (s.endsWith('?')) return `${s} Resposta: ${c}.`;
  return `${s} A alternativa correta é: ${c}.`;
}

// Atalho: alternativa correta + 3 distrações simples (sem common_error).
// Se a explicação não for informada, deriva do enunciado + alternativa correta,
// em vez de serializar "undefined" no YAML.
export function mc4(id, difficulty, skill, statement, correct, w1, w2, w3, explanation) {
  const finalExplanation =
    explanation == null || String(explanation).trim() === '' || explanation === 'undefined'
      ? explainChoice(statement, correct)
      : explanation;
  return multipleChoice(id, difficulty, skill, statement, correct,
    [[w1, null], [w2, null], [w3, null]], finalExplanation);
}

/** Converte inteiro para exibição em R$ com vírgula. */
// ---------- frações e matemática básica ----------

export const gcd = (a, b) => {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
};

export const lcm = (a, b) => (a * b) / gcd(a, b);

export const simplify = (n, d) => {
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
};

export const fracAdd = (a, b, c, d) => simplify(a * d + c * b, b * d);
export const fracSub = (a, b, c, d) => simplify(a * d - c * b, b * d);
export const fracMul = (a, b, c, d) => simplify(a * c, b * d);
export const fracDiv = (a, b, c, d) => simplify(a * d, b * c);

export const fracText = (n, d) => (d === 1 ? String(n) : `${n}/${d}`);

/** Converte inteiro para exibição em R$ com vírgula. */
export const brl = (n) => String(n).replace('.', ',');

export function toYaml(questions) {
  const chunks = [];
  for (const question of questions) {
    if (
      typeof question.explanation !== 'string' ||
      question.explanation.trim() === '' ||
      question.explanation === 'undefined'
    ) {
      throw new Error(`Questão ${question.id}: explicação ausente ou inválida`);
    }
    const out = [`  - id: ${question.id}`];
    out.push(`    type: ${question.type}`);
    out.push(`    difficulty: ${question.difficulty}`);
    out.push(`    skills: [${question.skills.join(', ')}]`);
    out.push(`    statement: "${yamlString(question.statement)}"`);
    if (question.type === 'multiple_choice') {
      out.push('    options:');
      for (const option of question.options) {
        const err = option.common_error ? `, common_error: "${yamlString(option.common_error)}"` : '';
        out.push(`      - { id: ${option.id}, text: "${yamlString(option.text)}"${err} }`);
      }
      out.push(`    answer: ${question.answer}`);
    } else if (question.type === 'true_false') {
      out.push(`    answer: ${question.answer}`);
    } else {
      out.push('    answer:');
      out.push(`      type: ${question.answer.type}`);
      out.push(`      value: ${question.answer.value}`);
    }
    out.push(`    explanation: "${yamlString(question.explanation)}"`);
    chunks.push(out.join('\n'));
  }
  return chunks.join('\n\n');
}
