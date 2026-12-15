import { describe, expect, it } from 'vitest'

import {
  DEFAULT_ZOOM_PERCENT,
  MAX_ZOOM_PERCENT,
  MIN_ZOOM_PERCENT,
  normalizeZoomPercent,
  stepZoomPercent
} from '../../src/shared/zoom.js'

describe('zoom normalization and stepping', () => {
  it('accepts valid steps and snaps unaligned finite numbers', () => {
    expect(normalizeZoomPercent(100)).toBe(100)
    expect(normalizeZoomPercent(120)).toBe(120)
    expect(normalizeZoomPercent(112)).toBe(110)
    expect(normalizeZoomPercent(113)).toBe(115)
  })

  it('clamps out-of-range values to supported bounds', () => {
    expect(normalizeZoomPercent(50)).toBe(MIN_ZOOM_PERCENT)
    expect(normalizeZoomPercent(300)).toBe(MAX_ZOOM_PERCENT)
  })

  it('returns null for non-numeric or non-finite inputs', () => {
    expect(normalizeZoomPercent(null)).toBeNull()
    expect(normalizeZoomPercent('120')).toBeNull()
    expect(normalizeZoomPercent(Number.NaN)).toBeNull()
    expect(normalizeZoomPercent(Number.POSITIVE_INFINITY)).toBeNull()
  })

  it('steps up and down within bounds', () => {
    expect(stepZoomPercent(100, 1)).toBe(105)
    expect(stepZoomPercent(100, -1)).toBe(95)
    expect(stepZoomPercent(MAX_ZOOM_PERCENT, 1)).toBe(MAX_ZOOM_PERCENT)
    expect(stepZoomPercent(MIN_ZOOM_PERCENT, -1)).toBe(MIN_ZOOM_PERCENT)
    expect(stepZoomPercent(Number.NaN, 1)).toBe(DEFAULT_ZOOM_PERCENT + 5)
  })
})
