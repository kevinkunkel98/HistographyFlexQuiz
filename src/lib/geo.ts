// Must mirror the equirectangular projection baked into
// src/data/generated/world-land.json by scripts/prepare-geo.mjs, or dots
// won't line up with the coastlines.
export const WORLD_MAP_WIDTH = 1000;
export const WORLD_MAP_HEIGHT = 500;

export function latLonToXY(lat: number, lon: number): { x: number; y: number } {
  const x = WORLD_MAP_WIDTH / 2 + (WORLD_MAP_WIDTH * lon) / 360;
  const y = WORLD_MAP_HEIGHT / 2 - (WORLD_MAP_WIDTH * lat) / 360;
  return { x, y };
}

export interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Narrowest the map is allowed to zoom in — keeps some coastline visible even for a same-city birth/death. */
export const MIN_VIEW_WIDTH = 90;
export const MAX_VIEW_WIDTH = WORLD_MAP_WIDTH;
export const ASPECT = WORLD_MAP_HEIGHT / WORLD_MAP_WIDTH;
const FIT_PADDING = 1.9;

/** Default framing: both points comfortably in view, world map otherwise. */
export function fitViewBox(p1: { x: number; y: number }, p2: { x: number; y: number }): ViewBox {
  const spanX = Math.abs(p2.x - p1.x) * FIT_PADDING;
  const spanY = (Math.abs(p2.y - p1.y) * FIT_PADDING) / ASPECT;
  const w = clampViewWidth(Math.max(spanX, spanY, MIN_VIEW_WIDTH));
  const h = w * ASPECT;
  const cx = (p1.x + p2.x) / 2;
  const cy = (p1.y + p2.y) / 2;
  return clampViewBox({ x: cx - w / 2, y: cy - h / 2, w, h });
}

export function clampViewWidth(w: number): number {
  return Math.min(MAX_VIEW_WIDTH, Math.max(MIN_VIEW_WIDTH, w));
}

export function clampViewBox(vb: ViewBox): ViewBox {
  const w = clampViewWidth(vb.w);
  const h = w * ASPECT;
  const x = Math.min(WORLD_MAP_WIDTH - w, Math.max(0, vb.x));
  const y = Math.min(WORLD_MAP_HEIGHT - h, Math.max(0, vb.y));
  return { x, y, w, h };
}
