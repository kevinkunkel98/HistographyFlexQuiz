import { describe, it, expect } from "vitest";
import { applyAnswer, INITIAL_SCORE } from "./scoring";

describe("applyAnswer", () => {
  it("awards base points for a correct answer", () => {
    const next = applyAnswer(INITIAL_SCORE, true);
    expect(next).toEqual({ points: 10, streak: 1, correct: 1, total: 1 });
  });

  it("adds no streak bonus for the first two correct answers", () => {
    let state = INITIAL_SCORE;
    state = applyAnswer(state, true);
    state = applyAnswer(state, true);
    expect(state.points).toBe(20);
    expect(state.streak).toBe(2);
  });

  it("adds a streak bonus from the third consecutive correct answer", () => {
    let state = INITIAL_SCORE;
    for (let i = 0; i < 3; i++) state = applyAnswer(state, true);
    expect(state.streak).toBe(3);
    expect(state.points).toBe(10 + 10 + 12); // +2 bonus once streak > 2
  });

  it("resets streak but keeps points on a wrong answer", () => {
    let state = applyAnswer(INITIAL_SCORE, true);
    state = applyAnswer(state, false);
    expect(state.streak).toBe(0);
    expect(state.points).toBe(10);
    expect(state.total).toBe(2);
    expect(state.correct).toBe(1);
  });
});
