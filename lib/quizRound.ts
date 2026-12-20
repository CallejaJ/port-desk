import type { QuizQuestion } from "./content/quiz";

/** A question drawn for one round, with its options shuffled. */
export interface RoundQuestion extends QuizQuestion {
  /** Index of the question in the full bank. */
  source: number;
}

/** Fisher-Yates shuffle that returns a new array. */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Draw `size` random questions from the bank, preferring ones not in `seen`,
 * and shuffle each question's options while keeping the answer index right.
 */
export function drawRound(
  bank: readonly QuizQuestion[],
  size: number,
  seen: Set<number> = new Set(),
  rand: () => number = Math.random,
): RoundQuestion[] {
  const all = bank.map((_, i) => i);
  let fresh = all.filter((i) => !seen.has(i));
  if (fresh.length < size) {
    seen.clear();
    fresh = all;
  }
  return shuffle(fresh, rand)
    .slice(0, Math.min(size, bank.length))
    .map((source) => {
      const q = bank[source];
      const order = shuffle(q.options.map((_, i) => i), rand);
      return { ...q, source, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
    });
}
