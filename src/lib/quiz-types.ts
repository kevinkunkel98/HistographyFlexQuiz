/** Shared contract every quiz category adapts its dataset into for QuizEngine. */
export interface QuizRound<T = unknown> {
  id: string;
  accepted: string[];
  solutionTitle: string;
  solutionSubtitle?: string;
  trivia: string;
  /** Category-specific payload the question snippet renders (coords, flag id, etc). */
  data: T;
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
