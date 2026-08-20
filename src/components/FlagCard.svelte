<script lang="ts">
  let { src, alt = "Flag" }: { src: string; alt?: string } = $props();
</script>

<div class="flag-card">
  <img {src} {alt} draggable="false" />
</div>

<style>
  .flag-card {
    width: min(320px, 100%);
    aspect-ratio: 3 / 2;
    border: 3px solid var(--sepia-dark);
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 4px 12px var(--shadow);
    background: #fff;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
</style>
