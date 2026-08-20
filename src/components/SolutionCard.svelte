<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    wasCorrect,
    title,
    subtitle,
    trivia,
    image,
    isLastRound,
    onNext,
  }: {
    wasCorrect: boolean;
    title: string;
    subtitle?: string;
    trivia: string;
    image?: Snippet;
    isLastRound: boolean;
    onNext: () => void;
  } = $props();
</script>

<div class="solution-card card" class:correct={wasCorrect} class:wrong={!wasCorrect}>
  <div class="verdict">
    {#if wasCorrect}
      <span class="stamp correct-badge">Verified</span>
    {:else}
      <span class="stamp wrong-badge">Disputed</span>
    {/if}
  </div>
  <div class="trivia-row">
    {#if image}
      <div class="image-slot">{@render image()}</div>
    {/if}
    <div class="trivia-text">
      <h3>{title}</h3>
      {#if subtitle}<p class="subtitle">{subtitle}</p>{/if}
      <p class="trivia">{trivia}</p>
    </div>
  </div>
  <button class="next-btn" onclick={onNext}>{isLastRound ? "See results" : "Next question →"}</button>
</div>

<style>
  .solution-card {
    animation: card-in 0.35s cubic-bezier(0.2, 0.8, 0.3, 1.1);
    margin-top: 1.25rem;
  }
  .solution-card.correct {
    border-color: var(--correct);
    box-shadow: 0 0 0 3px rgba(63, 107, 58, 0.25), 0 6px 18px var(--shadow);
  }
  .solution-card.wrong {
    border-color: var(--wrong);
  }
  @keyframes card-in {
    from { opacity: 0; transform: translateY(14px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .verdict {
    margin-bottom: 0.75rem;
  }
  .stamp {
    display: inline-block;
    font-family: var(--font-caption);
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 0.4rem 1.1rem;
    border: 2.5px solid currentColor;
    border-radius: 4px;
    font-size: 1rem;
    transform: rotate(-4deg);
    position: relative;
  }
  .stamp::before {
    content: "";
    position: absolute;
    inset: 3px;
    border: 1px solid currentColor;
    border-radius: 2px;
    opacity: 0.6;
  }
  .correct-badge {
    color: var(--correct);
    animation: stamp-down 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2);
  }
  .wrong-badge {
    color: var(--wrong);
  }
  @keyframes stamp-down {
    0% { transform: rotate(-4deg) scale(2.2); opacity: 0; }
    60% { transform: rotate(-4deg) scale(0.92); opacity: 1; }
    100% { transform: rotate(-4deg) scale(1); }
  }
  .trivia-row {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
  }
  .trivia-text h3 {
    margin-bottom: 0.15rem;
  }
  .subtitle {
    margin: 0 0 0.5rem;
    font-style: italic;
    color: var(--sepia-dark);
  }
  .trivia {
    margin: 0;
    line-height: 1.5;
  }
  .next-btn {
    margin-top: 1.25rem;
  }
</style>
