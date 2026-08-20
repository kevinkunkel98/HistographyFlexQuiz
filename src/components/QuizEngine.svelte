<script lang="ts">
  import type { Snippet } from "svelte";
  import type { QuizRound } from "../lib/quiz-types";
  import { shuffle } from "../lib/quiz-types";
  import { isCorrectAnswer } from "../lib/answer-match";
  import { applyAnswer, INITIAL_SCORE, type ScoreState } from "../lib/scoring";
  import { getBestScore, saveBestScore } from "../lib/storage";
  import { playCorrectChime, playWrongThud } from "../lib/sound";
  import AnswerInput from "./AnswerInput.svelte";
  import ScoreBoard from "./ScoreBoard.svelte";
  import SolutionCard from "./SolutionCard.svelte";
  import CorrectBurst from "./CorrectBurst.svelte";

  let {
    category,
    categoryLabel,
    rounds,
    question,
    solutionImage,
  }: {
    category: string;
    categoryLabel: string;
    rounds: QuizRound[];
    question: Snippet<[QuizRound]>;
    /** Defaults to re-rendering `question` when omitted (flags/borders reuse their art). */
    solutionImage?: Snippet<[QuizRound]>;
  } = $props();

  const ROUNDS_PER_SESSION = 10;
  function pickSession(): QuizRound[] {
    return shuffle(rounds).slice(0, Math.min(ROUNDS_PER_SESSION, rounds.length));
  }

  let activeRounds = $state(pickSession());
  let roundIndex = $state(0);
  let score = $state<ScoreState>(INITIAL_SCORE);
  let inputValue = $state("");
  let phase = $state<"question" | "solution" | "results">("question");
  let lastWasCorrect = $state(false);
  let isNewBest = $state(false);
  let burstId = $state(0);
  let best = $state(getBestScore(category));
  let inputRef: AnswerInput | undefined = $state();

  const currentRound = $derived(activeRounds[roundIndex]);
  const isLastRound = $derived(roundIndex === activeRounds.length - 1);

  function submit() {
    if (phase !== "question" || !inputValue.trim()) return;
    const correct = isCorrectAnswer(inputValue, currentRound.accepted);
    score = applyAnswer(score, correct);
    lastWasCorrect = correct;
    phase = "solution";
    if (correct) {
      playCorrectChime();
      burstId++;
    } else {
      playWrongThud();
    }
  }

  function next() {
    if (isLastRound) {
      isNewBest = saveBestScore(category, score.points);
      best = getBestScore(category);
      phase = "results";
      return;
    }
    roundIndex++;
    inputValue = "";
    phase = "question";
    queueMicrotask(() => inputRef?.focus());
  }

  function restart() {
    activeRounds = pickSession();
    roundIndex = 0;
    score = INITIAL_SCORE;
    inputValue = "";
    phase = "question";
    isNewBest = false;
    queueMicrotask(() => inputRef?.focus());
  }
</script>

<div class="quiz-engine">
  <h2>{categoryLabel}</h2>

  {#if phase !== "results"}
    <ScoreBoard
      points={score.points}
      streak={score.streak}
      correct={score.correct}
      total={score.total}
      roundNumber={roundIndex + 1}
      roundCount={activeRounds.length}
      {best}
    />

    <div class="question-area card">
      {#key currentRound.id}
        {@render question(currentRound)}
      {/key}

      <div class="input-wrap">
        {#if burstId > 0}
          {#key burstId}
            <CorrectBurst />
          {/key}
        {/if}
        <AnswerInput bind:this={inputRef} bind:value={inputValue} disabled={phase !== "question"} onSubmit={submit} />
      </div>
    </div>

    {#if phase === "solution"}
      <SolutionCard
        wasCorrect={lastWasCorrect}
        title={currentRound.solutionTitle}
        subtitle={currentRound.solutionSubtitle}
        trivia={currentRound.trivia}
        {isLastRound}
        onNext={next}
      >
        {#snippet image()}
          {#key currentRound.id}
            {#if solutionImage}
              {@render solutionImage(currentRound)}
            {:else}
              {@render question(currentRound)}
            {/if}
          {/key}
        {/snippet}
      </SolutionCard>
    {/if}
  {:else}
    <div class="results card">
      <svg class="results-seal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="6.5" />
        <circle cx="12" cy="9" r="4.6" opacity="0.6" />
        <path d="M8 14.3 L5.2 21.5 L12 18 L18.8 21.5 L16 14.3" />
      </svg>
      <h3>Round complete</h3>
      <p class="final-points">{score.points} points</p>
      <p>{score.correct} / {score.total} correct{#if isNewBest} — new best!{/if}</p>
      <p class="best-line">Personal best: {best}</p>
      <button onclick={restart}>Play again</button>
    </div>
  {/if}
</div>

<style>
  .quiz-engine {
    position: relative;
  }
  .question-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .input-wrap {
    position: relative;
    width: 100%;
    max-width: 420px;
  }
  .results {
    text-align: center;
  }
  .results-seal {
    width: 52px;
    height: 52px;
    color: var(--gold);
    margin-bottom: 0.25rem;
  }
  .final-points {
    font-family: var(--font-deco);
    font-size: 2rem;
    color: var(--gold);
    margin: 0.5rem 0;
  }
  .best-line {
    color: var(--sepia-dark);
    font-style: italic;
  }
</style>
