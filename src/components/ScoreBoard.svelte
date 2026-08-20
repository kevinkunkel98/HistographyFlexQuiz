<script lang="ts">
  let {
    points,
    streak,
    correct,
    total,
    roundNumber,
    roundCount,
    best,
  }: {
    points: number;
    streak: number;
    correct: number;
    total: number;
    roundNumber: number;
    roundCount: number;
    best: number;
  } = $props();
</script>

<div class="scoreboard">
  <div class="progress-track">
    <div class="progress-fill" style="width: {(roundNumber / roundCount) * 100}%"></div>
  </div>
  <div class="stats">
    <span class="round">Round {roundNumber} / {roundCount}</span>
    <span class="points">
      <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14 L6 21 L12 18 L18 21 L15.5 14" />
      </svg>
      {points} pts
    </span>
    {#if streak > 2}
      <span class="streak">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M12 2.5 C9 6.5 6.5 9 6.5 13 a5.5 5.5 0 0 0 11 0 c0 -2.2 -1 -3.3 -1.7 -4.4 c0.1 1.7 -1.1 2.2 -1.6 1.1 c1.1 -3.3 -1 -5.5 -2.2 -7.2 Z" />
        </svg>
        {streak} streak
      </span>
    {/if}
    <span class="accuracy">{correct}/{total} correct</span>
    <span class="best">Best: {best}</span>
  </div>
</div>

<style>
  .scoreboard {
    margin-bottom: 1.5rem;
  }
  .progress-track {
    height: 8px;
    border-radius: 4px;
    background: var(--parchment-dark);
    border: 1px solid var(--sepia);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold), var(--gold-bright));
    transition: width 0.3s ease;
  }
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin-top: 0.6rem;
    font-family: var(--font-display);
    font-size: 0.85rem;
    color: var(--ink-soft);
  }
  .streak {
    color: var(--wrong);
    font-weight: 600;
  }
  .stat-icon {
    width: 0.95em;
    height: 0.95em;
    vertical-align: -0.12em;
    margin-right: 0.15em;
  }
  .points, .streak {
    display: inline-flex;
    align-items: center;
  }
</style>
