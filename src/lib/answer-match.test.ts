import { describe, it, expect } from "vitest";
import { isCorrectAnswer, normalize } from "./answer-match";

describe("normalize", () => {
  it("strips diacritics, case, and punctuation", () => {
    expect(normalize("Kyiv!")).toBe("kyiv");
    expect(normalize("Bogotá")).toBe("bogota");
    expect(normalize("  São  Paulo ")).toBe("sao paulo");
  });
});

describe("isCorrectAnswer", () => {
  const accepted = ["Kyiv", "Kiev"];

  it("accepts an exact match", () => {
    expect(isCorrectAnswer("Kyiv", accepted)).toBe(true);
  });

  it("accepts an alias", () => {
    expect(isCorrectAnswer("kiev", accepted)).toBe(true);
  });

  it("is case and diacritic insensitive", () => {
    expect(isCorrectAnswer("KYIV", accepted)).toBe(true);
    expect(isCorrectAnswer("bogota", ["Bogotá"])).toBe(true);
  });

  it("tolerates a small typo on longer answers", () => {
    expect(isCorrectAnswer("Wshington", ["Washington"])).toBe(true);
    expect(isCorrectAnswer("Buenos Aires", ["Buenos Aries"])).toBe(true); // transposition typo
  });

  it("rejects a typo beyond the tolerated edit distance", () => {
    expect(isCorrectAnswer("Constantinopel", ["Constantinople"])).toBe(true); // 1 edit, within budget
    expect(isCorrectAnswer("Constantinoplezzz", ["Constantinople"])).toBe(false);
  });

  it("does not tolerate typos on very short answers", () => {
    expect(isCorrectAnswer("Rme", ["Rome"])).toBe(false);
  });

  it("rejects unrelated input", () => {
    expect(isCorrectAnswer("Moscow", accepted)).toBe(false);
  });

  it("rejects empty input", () => {
    expect(isCorrectAnswer("", accepted)).toBe(false);
    expect(isCorrectAnswer("   ", accepted)).toBe(false);
  });
});
