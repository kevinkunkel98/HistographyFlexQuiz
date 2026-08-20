<script lang="ts">
  let { path, viewBox }: { path: string; viewBox: string } = $props();
</script>

<div class="silhouette">
  <svg {viewBox} preserveAspectRatio="xMidYMid meet">
    <path d={path} fill="var(--sepia-dark)" />
  </svg>
</div>

<style>
  .silhouette {
    width: min(280px, 100%);
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    filter: drop-shadow(0 4px 10px var(--shadow));
  }
  svg {
    width: 100%;
    height: 100%;
  }
</style>
