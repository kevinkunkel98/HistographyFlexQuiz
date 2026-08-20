export interface ScoreState {
  points: number;
  streak: number;
  correct: number;
  total: number;
}

export const INITIAL_SCORE: ScoreState = { points: 0, streak: 0, correct: 0, total: 0 };

const BASE_POINTS = 10;
const STREAK_BONUS_PER_STEP = 2;
const STREAK_BONUS_THRESHOLD = 2;

/** +10 per correct answer, +2 for every consecutive correct beyond a streak of 2. */
export function applyAnswer(state: ScoreState, wasCorrect: boolean): ScoreState {
  if (!wasCorrect) {
    return { ...state, streak: 0, total: state.total + 1 };
  }
  const streak = state.streak + 1;
  const bonus = streak > STREAK_BONUS_THRESHOLD ? (streak - STREAK_BONUS_THRESHOLD) * STREAK_BONUS_PER_STEP : 0;
  return {
    points: state.points + BASE_POINTS + bonus,
    streak,
    correct: state.correct + 1,
    total: state.total + 1,
  };
}
