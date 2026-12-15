/**
 * Appearance and language, both stored in config.json outside the vault (§4.1),
 * so the lock screen can already wear them.
 *
 * Language changes only when the owner changes it here (§13). The formatting
 * sample is live so the effect of the choice is visible before it matters to
 * real money.
 *
 * One control here is not like the others: the price-refresh interval writes
 * into the *vault*, and it is the first thing in this application that ever
 * has. Everything else on this panel either paints (palette, language) or
 * merely reports (auto-lock, frame timings). It is nonetheless kept on the same
 * page rather than given one of its own — the question "may this program call
 * out on its own, and how often" is a setting the owner should meet while
 * reading the others, not one they have to go looking for.
 */

import type { ReactElement } from 'react'
import { useTranslation } from 'react-i18next'

import { PRICE_REFRESH_CHOICES, useAppStore } from '../store/app-store.js'
import { PALETTES } from '@shared/theme/palettes/index.js'
import {
  DEFAULT_ZOOM_PERCENT,
  MAX_ZOOM_PERCENT,
  MIN_ZOOM_PERCENT,
  ZOOM_STEP_PERCENT,
  stepZoomPercent
} from '@shared/zoom.js'
import { LANGUAGES } from '../i18n/index.js'
import { formatCount, formatDate, formatGrams, formatMoney, formatNumber } from '../i18n/format.js'
import { useFrameStats } from '../store/frame-stats.js'

export function SettingsPanel(): ReactElement {
  const { t } = useTranslation()
  const paletteId = useAppStore((s) => s.paletteId)
  const language = useAppStore((s) => s.language)
  const zoom = useAppStore((s) => s.zoom)
  const autoLockMinutes = useAppStore((s) => s.autoLockMinutes)
  const priceRefreshMinutes = useAppStore((s) => s.priceRefreshMinutes)
  const setPalette = useAppStore((s) => s.setPalette)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const setZoom = useAppStore((s) => s.setZoom)
  const setPriceRefreshMinutes = useAppStore((s) => s.setPriceRefreshMinutes)

  return (
    <section className="settings" data-testid="settings-panel">
      <h1>{t('settings.title')}</h1>

      <h2 className="settings-heading">{t('settings.appearance')}</h2>
      <p className="lede">{t('settings.palette')}</p>
      <ul className="palette-grid" data-testid="palette-grid">
        {PALETTES.map((palette) => (
          <li key={palette.id}>
            <button
              type="button"
              className="palette-card"
              data-selected={palette.id === paletteId ? 'true' : undefined}
              data-testid={`palette-${palette.id}`}
              aria-pressed={palette.id === paletteId}
              onClick={() => void setPalette(palette.id)}
            >
              <span
                className="palette-swatches"
                // The only inline colours in the app: a palette previewing
                // itself cannot use the active palette's tokens to do it.
                style={{
                  background: palette.tokens.surface,
                  borderColor: palette.tokens.border
                }}
              >
                <i style={{ background: palette.tokens.accent }} />
                <i style={{ background: palette.tokens.text }} />
                <i style={{ background: palette.tokens.surfaceRaised }} />
                <i style={{ background: palette.tokens.success }} />
                <i style={{ background: palette.tokens.danger }} />
              </span>
              <span className="palette-name">{palette.name}</span>
              <span className="palette-mode">
                {palette.mode === 'dark'
                  ? t('settings.paletteModeDark')
                  : t('settings.paletteModeLight')}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <h2 className="settings-heading">{t('settings.zoom')}</h2>
      <p className="lede">{t('settings.zoomHint')}</p>
      <div className="zoom-control" data-testid="zoom-control">
        <button
          type="button"
          className="zoom-step"
          aria-label={t('settings.zoomOut')}
          data-testid="zoom-out"
          disabled={zoom <= MIN_ZOOM_PERCENT}
          onClick={() => void setZoom(stepZoomPercent(zoom, -1))}
        >
          −
        </button>
        <input
          id="zoom-slider"
          type="range"
          className="zoom-slider"
          aria-label={t('settings.zoom')}
          aria-valuetext={t('settings.zoomPercent', { percent: formatCount(zoom, language) })}
          min={MIN_ZOOM_PERCENT}
          max={MAX_ZOOM_PERCENT}
          step={ZOOM_STEP_PERCENT}
          value={zoom}
          data-testid="zoom-slider"
          onChange={(e) => void setZoom(Number(e.target.value))}
        />
        <button
          type="button"
          className="zoom-step"
          aria-label={t('settings.zoomIn')}
          data-testid="zoom-in"
          disabled={zoom >= MAX_ZOOM_PERCENT}
          onClick={() => void setZoom(stepZoomPercent(zoom, 1))}
        >
          +
        </button>
        <span className="zoom-value" data-testid="zoom-value">
          {t('settings.zoomPercent', { percent: formatCount(zoom, language) })}
        </span>
        <button
          type="button"
          className="zoom-reset"
          data-testid="zoom-reset"
          disabled={zoom === DEFAULT_ZOOM_PERCENT}
          onClick={() => void setZoom(DEFAULT_ZOOM_PERCENT)}
        >
          {t('settings.zoomReset')}
        </button>
      </div>

      <h2 className="settings-heading">{t('settings.language')}</h2>
      <div className="segmented" data-testid="language-switch">
        {LANGUAGES.map((code) => (
          <button
            key={code}
            type="button"
            className="segmented-item"
            data-selected={code === language ? 'true' : undefined}
            aria-pressed={code === language}
            data-testid={`language-${code}`}
            onClick={() => void setLanguage(code)}
          >
            {code === 'tr' ? t('settings.languageTurkish') : t('settings.languageEnglish')}
          </button>
        ))}
      </div>

      <h2 className="settings-heading">{t('settings.formattingPreview')}</h2>
      <div className="status-row">
        <span>₺</span>
        <span data-testid="sample-try">{formatMoney(123456, 'TRY', language)}</span>
      </div>
      <div className="status-row">
        <span>$</span>
        <span data-testid="sample-usd">{formatMoney(123456, 'USD', language)}</span>
      </div>
      <div className="status-row">
        <span>g</span>
        <span data-testid="sample-grams">{formatGrams(30_000, language)}</span>
      </div>
      <div className="status-row">
        <span>·</span>
        <span data-testid="sample-date">{formatDate('2026-05-18', language)}</span>
      </div>

      <h2 className="settings-heading">{t('settings.security')}</h2>
      <div className="status-row">
        <span>{t('settings.autoLock')}</span>
        <span data-testid="auto-lock">
          {autoLockMinutes} {t('settings.autoLockUnit')}
        </span>
      </div>

      {/*
        §14's "manual refresh is primary; optional auto-refresh interval", and
        the lede says which of those two it is. The segmented control is the
        language switch's, reached for on purpose: the choice is one of a few
        named alternatives, and this panel already teaches that shape.

        A vault holding an interval this control does not offer leaves every
        button unpressed. That is deliberate — see `loadVaultSettings` — and it
        is the state a single click leaves for good.
      */}
      <h2 className="settings-heading">{t('settings.prices')}</h2>
      <p className="lede">{t('settings.priceRefreshHint')}</p>
      <div className="segmented" data-testid="price-refresh">
        {PRICE_REFRESH_CHOICES.map((minutes) => (
          <button
            key={minutes}
            type="button"
            className="segmented-item"
            data-selected={minutes === priceRefreshMinutes ? 'true' : undefined}
            aria-pressed={minutes === priceRefreshMinutes}
            data-testid={`price-refresh-${minutes}`}
            onClick={() => void setPriceRefreshMinutes(minutes)}
          >
            {minutes === 0
              ? t('settings.priceRefreshOff')
              : t('settings.priceRefreshEvery', { minutes })}
          </button>
        ))}
      </div>

      <h2 className="settings-heading">{t('settings.performance')}</h2>
      <SwitchPerformance />
    </section>
  )
}

/**
 * What the last workspace switch actually cost.
 *
 * Realisation III's acceptance asks for a switch that is smooth on a 280 Hz
 * display and acceptable on a laptop, which is a judgement no headless test can
 * make. So the figure is put where the owner can read it on the machine in
 * question, after switching a year or two. Nothing is recorded and nothing
 * leaves — it is the cold-start line of Realisation II, with a home.
 */
function SwitchPerformance(): ReactElement {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const last = useFrameStats((s) => s.last)

  if (!last) {
    return (
      <p className="lede" data-testid="switch-frames-empty">
        {t('settings.noSwitchYet')}
      </p>
    )
  }

  const ms = (value: number): string => `${formatNumber(value, language, 1)} ms`

  return (
    <div data-testid="switch-frames">
      <div className="status-row">
        <span>{t('settings.switchDisplay')}</span>
        <span data-testid="switch-hz">
          {formatCount(last.impliedHz, language)} Hz · {formatCount(last.frames, language)}{' '}
          {t('settings.switchFrames')}
        </span>
      </div>
      <div className="status-row">
        <span>{t('settings.switchMedian')}</span>
        <span data-testid="switch-median">{ms(last.median)}</span>
      </div>
      <div className="status-row">
        <span>{t('settings.switchWorst')}</span>
        <span data-testid="switch-worst">
          {ms(last.worst)} · p95 {ms(last.p95)}
        </span>
      </div>
      <div className="status-row">
        <span>{t('settings.switchDropped')}</span>
        <span data-testid="switch-dropped">{formatCount(last.dropped, language)}</span>
      </div>
    </div>
  )
}
