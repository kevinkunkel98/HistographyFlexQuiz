// Normalizes and fuzzy-matches typed answers against a list of accepted
// spellings, so players aren't punished for diacritics, casing, or a
// harmless typo.

const COMBINING_DIACRITICS = /[̀-ͯ]/g;

export function normalize(input: string): string {
  return input
    .normalize("NFD")
    .replace(COMBINING_DIACRITICS, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const prev = new Array(n + 1);
  const curr = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

/** Typo tolerance scales with answer length: short answers must be exact. */
function typoBudget(length: number): number {
  if (length <= 4) return 0;
  if (length <= 8) return 1;
  return 2;
}

export function isCorrectAnswer(typed: string, accepted: string[]): boolean {
  const normalizedTyped = normalize(typed);
  if (!normalizedTyped) return false;
  for (const answer of accepted) {
    const normalizedAnswer = normalize(answer);
    if (normalizedTyped === normalizedAnswer) return true;
    const budget = typoBudget(normalizedAnswer.length);
    if (budget > 0 && levenshtein(normalizedTyped, normalizedAnswer) <= budget) {
      return true;
    }
  }
  return false;
}
