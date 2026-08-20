<script lang="ts">
  import worldLand from "../data/generated/world-land.json";
  import {
    latLonToXY,
    fitViewBox,
    clampViewBox,
    clampViewWidth,
    ASPECT,
    WORLD_MAP_WIDTH,
    WORLD_MAP_HEIGHT,
    type ViewBox,
  } from "../lib/geo";

  let {
    birth,
    death,
  }: {
    birth: { lat: number; lon: number; date: string; place: string };
    death: { lat: number; lon: number; date: string; place: string };
  } = $props();

  const b = $derived(latLonToXY(birth.lat, birth.lon));
  const d = $derived(latLonToXY(death.lat, death.lon));
  const defaultViewBox = $derived(fitViewBox(b, d));

  let viewBox = $state<ViewBox>(fitViewBox(b, d));
  $effect(() => {
    viewBox = defaultViewBox;
  });

  let svgEl: SVGSVGElement | undefined = $state();
  let dragging = $state(false);
  let dragStart = { x: 0, y: 0 };
  let viewBoxAtDragStart: ViewBox = { x: 0, y: 0, w: 0, h: 0 };

  function zoomAt(factor: number, pivotFracX = 0.5, pivotFracY = 0.5) {
    const pointX = viewBox.x + pivotFracX * viewBox.w;
    const pointY = viewBox.y + pivotFracY * viewBox.h;
    const w = clampViewWidth(viewBox.w * factor);
    const h = w * ASPECT;
    viewBox = clampViewBox({ x: pointX - pivotFracX * w, y: pointY - pivotFracY * h, w, h });
  }

  function onWheel(e: WheelEvent) {
    e.preventDefault();
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    zoomAt(e.deltaY < 0 ? 0.82 : 1 / 0.82, fx, fy);
  }

  function onPointerDown(e: PointerEvent) {
    dragging = true;
    dragStart = { x: e.clientX, y: e.clientY };
    viewBoxAtDragStart = { ...viewBox };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent) {
    if (!dragging || !svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = viewBoxAtDragStart.w / rect.width;
    const scaleY = viewBoxAtDragStart.h / rect.height;
    const dxPix = e.clientX - dragStart.x;
    const dyPix = e.clientY - dragStart.y;
    viewBox = clampViewBox({
      x: viewBoxAtDragStart.x - dxPix * scaleX,
      y: viewBoxAtDragStart.y - dyPix * scaleY,
      w: viewBoxAtDragStart.w,
      h: viewBoxAtDragStart.h,
    });
  }

  function onPointerUp() {
    dragging = false;
  }

  function resetView() {
    viewBox = defaultViewBox;
  }

  function showWholeWorld() {
    viewBox = { x: 0, y: 0, w: WORLD_MAP_WIDTH, h: WORLD_MAP_HEIGHT };
  }

  const vbAttr = $derived(`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`);
  const pinScale = $derived(viewBox.w / WORLD_MAP_WIDTH);
</script>

<div class="map-wrap">
  <svg
    bind:this={svgEl}
    viewBox={vbAttr}
    preserveAspectRatio="xMidYMid meet"
    onwheel={onWheel}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointerleave={onPointerUp}
    class:dragging
  >
    <defs>
      <radialGradient id="ocean-tint" cx="50%" cy="50%" r="75%">
        <stop offset="0%" stop-color="#e4d3a6" />
        <stop offset="100%" stop-color="#d3bd8b" />
      </radialGradient>
      <pattern id="paper-grain" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="none" />
        <circle cx="1" cy="1" r="0.4" fill="#8a6d3b" opacity="0.15" />
      </pattern>
    </defs>
    <rect x="0" y="0" width={WORLD_MAP_WIDTH} height={WORLD_MAP_HEIGHT} fill="url(#ocean-tint)" />
    <path d={worldLand.path} fill="#b89a63" stroke="#5c4522" stroke-width={0.6 * pinScale} />
    <rect x="0" y="0" width={WORLD_MAP_WIDTH} height={WORLD_MAP_HEIGHT} fill="url(#paper-grain)" />

    <line
      x1={b.x} y1={b.y} x2={d.x} y2={d.y}
      stroke="#4a3620" stroke-width={1.4 * pinScale} stroke-dasharray="{5 * pinScale} {4 * pinScale}" opacity="0.75"
    />

    <g transform="translate({b.x},{b.y}) scale({pinScale})">
      <circle r="9" fill="#3f6b3a" stroke="#f3e6c9" stroke-width="2.4" />
      <circle r="9" fill="none" stroke="#2b1d0e" stroke-width="0.6" />
      <text y="-15" text-anchor="middle" class="pin-label">Born {birth.date}</text>
    </g>
    <g transform="translate({d.x},{d.y}) scale({pinScale})">
      <circle r="9" fill="#8c3a2b" stroke="#f3e6c9" stroke-width="2.4" />
      <circle r="9" fill="none" stroke="#2b1d0e" stroke-width="0.6" />
      <text y="22" text-anchor="middle" class="pin-label">Died {death.date}</text>
    </g>

    <g class="compass-rose" transform="translate({viewBox.x + viewBox.w * 0.9},{viewBox.y + viewBox.h * 0.14}) scale({pinScale * 0.9})" opacity="0.55">
      <circle r="16" fill="none" stroke="#4a3620" stroke-width="0.8" />
      <path d="M0,-16 L3,-3 L16,0 L3,3 L0,16 L-3,3 L-16,0 L-3,-3 Z" fill="#4a3620" />
      <text y="-20" text-anchor="middle" class="compass-n">N</text>
    </g>
  </svg>

  <div class="map-controls">
    <button type="button" class="map-btn" onclick={() => zoomAt(0.7)} aria-label="Zoom in" title="Zoom in">+</button>
    <button type="button" class="map-btn" onclick={() => zoomAt(1 / 0.7)} aria-label="Zoom out" title="Zoom out">−</button>
    <button type="button" class="map-btn wide" onclick={resetView} title="Reset to the two points">Refit</button>
    <button type="button" class="map-btn wide" onclick={showWholeWorld} title="Show the whole world">World</button>
  </div>
</div>

<style>
  .map-wrap {
    width: 100%;
    position: relative;
    border: 3px double var(--sepia-dark);
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 4px 14px var(--shadow), inset 0 0 0 6px rgba(243, 230, 201, 0.4);
    background: #d3bd8b;
  }
  svg {
    width: 100%;
    height: auto;
    display: block;
    touch-action: none;
    cursor: grab;
  }
  svg.dragging {
    cursor: grabbing;
  }
  .pin-label {
    font-family: var(--font-display);
    font-size: 11px;
    fill: var(--ink);
    paint-order: stroke;
    stroke: #f3e6c9;
    stroke-width: 3px;
  }
  .compass-n {
    font-family: var(--font-display);
    font-size: 10px;
    fill: #4a3620;
  }
  .map-controls {
    position: absolute;
    right: 0.5rem;
    bottom: 0.5rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.3rem;
  }
  .map-btn {
    font-family: var(--font-display);
    font-size: 0.9rem;
    line-height: 1;
    padding: 0.35rem 0.5rem;
    min-width: 2rem;
    background: linear-gradient(180deg, #f3e6c9, #d9c294);
    border: 1px solid var(--sepia-dark);
    color: var(--ink);
    box-shadow: 0 2px 4px var(--shadow);
  }
  .map-btn.wide {
    grid-column: span 1;
    font-size: 0.65rem;
    letter-spacing: 0.04em;
  }
</style>
