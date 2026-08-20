<script lang="ts">
  // Purely decorative particle burst shown briefly over the input on a
  // correct answer. Re-triggered by remounting via {#key burstId} in QuizEngine.
  const PARTICLES = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    return {
      dx: Math.cos(angle) * (40 + Math.random() * 30),
      dy: Math.sin(angle) * (40 + Math.random() * 30),
      delay: Math.random() * 0.08,
      symbol: ["✦", "★", "✧"][i % 3],
    };
  });
</script>

<div class="burst" aria-hidden="true">
  {#each PARTICLES as p}
    <span
      class="particle"
      style="--dx: {p.dx}px; --dy: {p.dy}px; animation-delay: {p.delay}s"
    >{p.symbol}</span>
  {/each}
</div>

<style>
  .burst {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: visible;
  }
  .particle {
    position: absolute;
    left: 50%;
    top: 50%;
    color: var(--gold-bright);
    font-size: 1.1rem;
    transform: translate(-50%, -50%);
    animation: fly-out 0.7s ease-out forwards;
  }
  @keyframes fly-out {
    0% {
      transform: translate(-50%, -50%) scale(0.4);
      opacity: 1;
    }
    100% {
      transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1);
      opacity: 0;
    }
  }
</style>
