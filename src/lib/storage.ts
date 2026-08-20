const PREFIX = "hq_score_";

export function getBestScore(category: string): number {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(PREFIX + category);
  return raw ? Number(raw) || 0 : 0;
}

/** Returns true if this run set a new best. */
export function saveBestScore(category: string, points: number): boolean {
  if (typeof localStorage === "undefined") return false;
  const best = getBestScore(category);
  if (points > best) {
    localStorage.setItem(PREFIX + category, String(points));
    return true;
  }
  return false;
}
