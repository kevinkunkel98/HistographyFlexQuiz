<script lang="ts">
  let { src, name }: { src: string; name: string } = $props();
</script>

<div class="portrait">
  <img {src} alt="Portrait of {name}" draggable="false" />
</div>

<style>
  .portrait {
    width: 88px;
    height: 88px;
    flex-shrink: 0;
    border-radius: 50%;
    border: 3px solid var(--gold);
    box-shadow: 0 0 0 2px var(--parchment), 0 0 0 3px var(--sepia-dark), 0 3px 8px rgba(43, 29, 14, 0.4);
    overflow: hidden;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: sepia(0.35) contrast(1.05) brightness(1.02);
  }
</style>
