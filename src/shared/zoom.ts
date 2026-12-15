/**
 * UI zoom bounds and normalization — shared by config.json, main, and renderer.
 */

export const MIN_ZOOM_PERCENT = 80
export const MAX_ZOOM_PERCENT = 250
export const ZOOM_STEP_PERCENT = 5
export const DEFAULT_ZOOM_PERCENT = 100

/**
 * Clamp and snap a candidate zoom percentage to the supported 5% grid.
 * Returns null for non-numeric or non-finite inputs so callers can fall back.
 */
export function normalizeZoomPercent(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  const clamped = Math.min(MAX_ZOOM_PERCENT, Math.max(MIN_ZOOM_PERCENT, value))
  return Math.round(clamped / ZOOM_STEP_PERCENT) * ZOOM_STEP_PERCENT
}

/** Step the current zoom percentage up (+1) or down (-1) within bounds. */
export function stepZoomPercent(current: number, direction: 1 | -1): number {
  const base = normalizeZoomPercent(current) ?? DEFAULT_ZOOM_PERCENT
  return normalizeZoomPercent(base + direction * ZOOM_STEP_PERCENT) ?? DEFAULT_ZOOM_PERCENT
}
