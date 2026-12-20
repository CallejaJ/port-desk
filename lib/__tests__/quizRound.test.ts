import { QUIZ } from "../content/quiz";
import { drawRound, shuffle } from "../quizRound";

/** Small deterministic generator so the tests are repeatable. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

describe("quiz rounds", () => {
  it("shuffle keeps every item", () => {
    const items = [1, 2, 3, 4, 5, 6];
    expect(shuffle(items, seeded(1)).sort()).toEqual(items);
  });
  it("draws distinct questions and keeps the right answer after shuffling", () => {
    const round = drawRound(QUIZ, 12, new Set(), seeded(7));
    expect(round).toHaveLength(12);
    expect(new Set(round.map((q) => q.source)).size).toBe(12);
    for (const q of round) {
      const original = QUIZ[q.source];
      expect(q.options[q.answer]).toEqual(original.options[original.answer]);
      expect([...q.options].sort((a, b) => a.en.localeCompare(b.en))).toEqual([...original.options].sort((a, b) => a.en.localeCompare(b.en)));
    }
  });
  it("prefers questions not seen yet and starts over when the bank runs out", () => {
    const seen = new Set<number>();
    const rand = seeded(3);
    const rounds = Math.floor(QUIZ.length / 12);
    for (let r = 0; r < rounds; r++) {
      const round = drawRound(QUIZ, 12, seen, rand);
      for (const q of round) {
        expect(seen.has(q.source)).toBe(false);
        seen.add(q.source);
      }
    }
    expect(seen.size).toBe(rounds * 12);
    drawRound(QUIZ, 12, seen, rand);
    expect(seen.size).toBe(0);
  });
  it("moves the right answer around across draws", () => {
    const positions = new Set(drawRound(QUIZ, 40, new Set(), seeded(11)).map((q) => q.answer));
    expect(positions.size).toBeGreaterThan(1);
  });
});
