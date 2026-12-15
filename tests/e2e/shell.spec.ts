/**
 * Realisation II acceptance, driven through the real application.
 */

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { expect, test } from '@playwright/test'

import { PALETTES } from '../../src/shared/theme/palettes/index.js'
import {
  TEST_PASSWORD,
  createVaultAndEnter,
  launchFresh,
  unlockAndEnter,
  type Session
} from './fixtures.js'

let session: Session

test.afterEach(async () => {
  await session?.close()
})

/** The value of a custom property as the document actually resolved it. */
async function tokenValue(s: Session, name: string): Promise<string> {
  return (
    await s.page.evaluate(
      (prop) => getComputedStyle(document.documentElement).getPropertyValue(prop).trim(),
      name
    )
  ).toLowerCase()
}

test('every one of the ten palettes renders the shell', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)
  await session.page.getByTestId('nav-settings').click()
  await expect(session.page.getByTestId('settings-panel')).toBeVisible()

  expect(PALETTES).toHaveLength(10)

  for (const palette of PALETTES) {
    await session.page.getByTestId(`palette-${palette.id}`).click()

    // The document reports the palette it is actually wearing.
    expect(await session.page.evaluate(() => document.documentElement.dataset['palette'])).toBe(
      palette.id
    )
    expect(await session.page.evaluate(() => document.documentElement.dataset['mode'])).toBe(
      palette.mode
    )

    // Every token resolved, and to this palette's values.
    expect(await tokenValue(session, '--surface')).toBe(palette.tokens.surface.toLowerCase())
    expect(await tokenValue(session, '--text')).toBe(palette.tokens.text.toLowerCase())
    expect(await tokenValue(session, '--accent')).toBe(palette.tokens.accent.toLowerCase())

    // And the shell is still legible rather than merely present.
    const painted = await session.page.evaluate(() => {
      const body = getComputedStyle(document.body)
      return { background: body.backgroundColor, colour: body.color }
    })
    expect(painted.background).not.toBe('rgba(0, 0, 0, 0)')
    expect(painted.colour).not.toBe('')
    await expect(session.page.getByTestId('settings-panel')).toBeVisible()
  }
})

test('the lock screen wears the chosen palette, not a fallback', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  await session.page.getByTestId('nav-settings').click()
  await session.page.getByTestId('palette-nord').click()
  expect(await tokenValue(session, '--surface')).toBe('#2e3440')

  await session.page.getByTestId('nav-lock').click()
  await expect(session.page.getByTestId('submit')).toBeVisible()

  // Appearance lives in config.json, outside the vault, so locking does not
  // take it away — this is the reason that file exists.
  expect(await session.page.evaluate(() => document.documentElement.dataset['palette'])).toBe(
    'nord'
  )
  expect(await tokenValue(session, '--surface')).toBe('#2e3440')

  await unlockAndEnter(session)
  expect(await tokenValue(session, '--surface')).toBe('#2e3440')
})

test('a relaunched app shows the chosen palette before any password is typed', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)
  await session.page.getByTestId('nav-settings').click()
  await session.page.getByTestId('palette-catppuccin-mocha').click()
  await session.page.getByTestId('language-en').click()

  session = await session.relaunch()
  await expect(session.page.getByTestId('submit')).toBeVisible()

  // Still locked, and already correct in both respects.
  expect(await tokenValue(session, '--surface')).toBe('#1e1e2e')
  await expect(session.page.getByTestId('submit')).toHaveText('Unlock')
  expect(await session.page.evaluate(() => document.documentElement.lang)).toBe('en')

  await unlockAndEnter(session)
  expect(await tokenValue(session, '--surface')).toBe('#1e1e2e')
})

test('config.json holds appearance and nothing else', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)
  await session.page.getByTestId('nav-settings').click()
  await session.page.getByTestId('palette-nord').click()
  await session.app.close()

  const config = JSON.parse(readFileSync(session.configPath, 'utf8'))
  expect(Object.keys(config).sort()).toEqual(['format', 'language', 'palette', 'zoom'])
  expect(config.palette).toBe('nord')
  expect(config.zoom).toBe(100)

  // It lives outside the data directory, so §4.1 still holds there.
  expect(readdirSync(session.vaultDir).sort()).toEqual(['jadeite.db', 'jadeite.keys'])
})

test('a hand-edited config falls back rather than propagating nonsense', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)
  await session.app.close()

  // The directory has to be made rather than assumed. `config.json` is written
  // only when a setting changes, and this test deliberately changes none. On
  // Linux it existed anyway, because `XDG_CONFIG_HOME` is also where Electron
  // puts `userData`, so Chromium had created the directory on its way past. On
  // Windows `userData` is `%APPDATA%\jadeite`, nowhere near the temporary config
  // home this session was given, so nothing had made it and the write below
  // failed with ENOENT — a test resting on a coincidence of the Linux layout.
  mkdirSync(dirname(session.configPath), { recursive: true })
  writeFileSync(
    session.configPath,
    JSON.stringify({ format: 1, palette: 'not-a-palette', language: 'klingon' })
  )

  session = await session.relaunch()
  await expect(session.page.getByTestId('submit')).toBeVisible()
  expect(await session.page.evaluate(() => document.documentElement.dataset['palette'])).toBe(
    'default-dark'
  )
  expect(await session.page.evaluate(() => document.documentElement.lang)).toBe('tr')
})

test('language changes only by hand', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  // Turkish is primary and the default.
  await expect(session.page.getByTestId('nav-section1')).toHaveText(/Gelir & Gider/)
  expect(await session.page.evaluate(() => document.documentElement.lang)).toBe('tr')

  await session.page.getByTestId('nav-settings').click()
  await session.page.getByTestId('language-en').click()
  await expect(session.page.getByTestId('nav-section1')).toHaveText(/Income & Expenses/)
  expect(await session.page.evaluate(() => document.documentElement.lang)).toBe('en')

  await session.page.getByTestId('language-tr').click()
  await expect(session.page.getByTestId('nav-section1')).toHaveText(/Gelir & Gider/)
})

test('the OS locale is ignored — the app stays Turkish under LANG=en_US.UTF-8', async () => {
  session = await launchFresh({
    LANG: 'en_US.UTF-8',
    LC_ALL: 'en_US.UTF-8',
    LANGUAGE: 'en_US:en'
  })
  await createVaultAndEnter(session)

  await expect(session.page.getByTestId('nav-section1')).toHaveText(/Gelir & Gider/)
  expect(await session.page.evaluate(() => document.documentElement.lang)).toBe('tr')

  // And the numbers follow the app language, not the machine's.
  await session.page.getByTestId('nav-settings').click()
  await expect(session.page.getByTestId('sample-try')).toHaveText('1.234,56 ₺')
  await expect(session.page.getByTestId('sample-date')).toHaveText('18/05/2026')
})

test('a chosen English stays English under a Turkish OS locale, and persists', async () => {
  session = await launchFresh({ LANG: 'tr_TR.UTF-8', LC_ALL: 'tr_TR.UTF-8' })
  await createVaultAndEnter(session)
  await session.page.getByTestId('nav-settings').click()
  await session.page.getByTestId('language-en').click()

  session = await session.relaunch({ LANG: 'tr_TR.UTF-8', LC_ALL: 'tr_TR.UTF-8' })
  await unlockAndEnter(session, TEST_PASSWORD)
  await expect(session.page.getByTestId('nav-section1')).toHaveText(/Income & Expenses/)
})

test('the six destinations exist and the keyboard map reaches them', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  for (const [index, id] of [
    'section1',
    'section2',
    'section3',
    'section4',
    'overview',
    'altinEgrisi'
  ].entries()) {
    await session.page.keyboard.press(`Control+${index + 1}`)
    // Every destination is furnished as of Realisation VIII — Overview was the
    // last stub, and `SectionStub` now has no caller but the unreachable branch
    // that would catch a destination added without a view.
    await expect(session.page.getByTestId(id)).toBeVisible()
  }

  await session.page.keyboard.press('Control+Comma')
  await expect(session.page.getByTestId('settings-panel')).toBeVisible()

  // The rail's foot gained Yedekleme at Realisation IX. It takes a letter and
  // not a seventh digit, because the digits are the owner's money and this is
  // the machine that holds it (§15, destinations.ts).
  await session.page.keyboard.press('Control+b')
  await expect(session.page.getByTestId('backup-panel')).toBeVisible()

  // Hakkında joined the foot at v0.9b, on the same argument and by the same
  // rule: a letter, and the Turkish initial, since Turkish is primary (§13).
  await session.page.keyboard.press('Control+h')
  await expect(session.page.getByTestId('about-panel')).toBeVisible()

  await session.page.keyboard.press('Control+l')
  await expect(session.page.getByTestId('submit')).toBeVisible()
})

test('cold start reaches the lock screen inside the §3.4 budget', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  // Relaunch against an existing vault: that is the journey §3.4 budgets,
  // launch to lock screen, with no first-run ceremony in the way.
  session = await session.relaunch()
  await expect(session.page.getByTestId('submit')).toBeVisible()

  const coldStart = session.coldStartMs()
  expect(coldStart, 'the app should report its own cold start').not.toBeNull()
  console.log(`    launch to lock screen: ${coldStart} ms (budget 1500 ms)`)
  expect(coldStart!).toBeLessThanOrEqual(1500)
})

test('unlock reaches the shell inside the §3.4 budget, excluding Argon2id', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)
  await session.page.getByTestId('nav-lock').click()
  await expect(session.page.getByTestId('submit')).toBeVisible()

  await session.page.getByTestId('password').fill(TEST_PASSWORD)
  const startedAt = Date.now()
  await session.page.getByTestId('submit').click()
  await session.page.getByTestId('shell').waitFor()
  const total = Date.now() - startedAt

  // §3.4 excludes the deliberate Argon2id cost: it is password-entry time and
  // a security feature, not a performance defect.
  const kdf = session.lastUnlockKdfMs()
  expect(kdf, 'the app should report its Argon2id cost').not.toBeNull()
  const interactive = total - kdf!

  console.log(
    `    unlock to shell: ${interactive} ms excluding Argon2id ` +
      `(budget 1000 ms; Argon2id itself took ${kdf} ms of ${total} ms total)`
  )
  expect(interactive).toBeLessThanOrEqual(1000)
})

test('the rail head fits the rail, at every size the mark has ever been', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  // The guard that did not exist when the mark tripled at v0.9c, and whose
  // absence would have let the whole change ship visibly broken.
  //
  // `.rail` is a fixed 232px grid track, so it never widens for its content;
  // `.rail-brand` has no `flex-wrap`, the mark is `flex: none`, and JADEITE is
  // one unbreakable word whose min-content width is its full width. Nothing
  // wraps, shrinks or ellipsises — an oversized brand simply paints across the
  // content pane, and `.rail` declares no `overflow`, so no scrollbar appears
  // to say so. The suite's only other overflow check is scoped to `.content`,
  // which is the rail's *sibling*: the spill lands on top of it without ever
  // touching its scrollWidth.
  const fit = await session.page.locator('.rail-brand').evaluate((el) => {
    const rail = el.parentElement!
    return {
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      brandRight: Math.round(el.getBoundingClientRect().right),
      railRight: Math.round(rail.getBoundingClientRect().right)
    }
  })

  expect(fit.scrollWidth, 'the brand block overflows its own box').toBeLessThanOrEqual(
    fit.clientWidth
  )
  expect(fit.brandRight, 'the brand block reaches past the rail').toBeLessThanOrEqual(
    fit.railRight
  )

  // The size itself, added at Realisation X, because until then this test's
  // name promised more than its body delivered: it asserted only that the head
  // fits, and a mark silently reverted to the 22px of v0.9b fits beautifully.
  // The whole of v0.9c is that the mark is 66px, and nothing measured it.
  // `toBeCloseTo` rather than `toBe`, and the reason is worth recording because
  // it looks like slack and is not: `boundingBox()` reports the *composited*
  // rectangle, which comes back as 66.00000762939453 on this display. That is
  // 66 plus 2⁻¹⁷ — a float artefact of the device-pixel transform, not a layout
  // that missed. Two decimal places is far tighter than any real regression:
  // the size this guards against is 22px, and even a one-pixel drift fails.
  const railMark = await session.page.locator('.rail-brand .brand-mark').boundingBox()
  expect(railMark?.width, 'the rail mark is not 66px wide').toBeCloseTo(66, 2)
  expect(railMark?.height, 'the rail mark is not 66px tall').toBeCloseTo(66, 2)

  // And on a ceremony screen, which is the other placement §12.2 names. The two
  // are separate call sites passing the size explicitly — `BrandMark`'s own
  // comment says the default "is not relied upon" — so one of them can drift
  // without the other, and only measuring both catches it.
  await session.page.getByTestId('nav-lock').click()
  await expect(session.page.getByTestId('submit')).toBeVisible()
  const lockMark = await session.page.locator('.brand-mark').first().boundingBox()
  expect(lockMark?.width, 'the lock screen mark is not 66px wide').toBeCloseTo(66, 2)
  expect(lockMark?.height, 'the lock screen mark is not 66px tall').toBeCloseTo(66, 2)
})

async function currentZoomFactor(s: Session): Promise<number> {
  return await s.app.evaluate(
    ({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]?.webContents.getZoomFactor() ?? 1
  )
}

test('zoom scales the window via slider and shortcuts, persists across lock and relaunch, and resets', async () => {
  session = await launchFresh()
  await createVaultAndEnter(session)

  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1, 2)

  await session.page.getByTestId('nav-settings').click()
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%100')
  await expect(session.page.getByTestId('zoom-reset')).toBeDisabled()

  // Slider adjustment scales the Electron webContents and updates readout.
  await session.page.getByTestId('zoom-slider').fill('120')
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%120')
  await expect(session.page.getByTestId('zoom-reset')).toBeEnabled()
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.2, 2)

  // Locking preserves the chosen zoom on the lock screen.
  await session.page.getByTestId('nav-lock').click()
  await expect(session.page.getByTestId('submit')).toBeVisible()
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.2, 2)

  // Keyboard shortcuts work on the lock screen too.
  await session.page.keyboard.press('Control+Minus')
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.15, 2)

  await session.page.keyboard.press('Control+Equal')
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.2, 2)

  // Relaunch restores the persisted zoom before unlock.
  session = await session.relaunch()
  await expect(session.page.getByTestId('submit')).toBeVisible()
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.2, 2)

  await unlockAndEnter(session)
  await session.page.getByTestId('nav-settings').click()
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%120')

  // Reset button restores 100%, and Ctrl+0 works inside the shell.
  await session.page.getByTestId('zoom-reset').click()
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%100')
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1, 2)

  await session.page.getByTestId('zoom-in').click()
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%105')
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1.05, 2)

  await session.page.keyboard.press('Control+0')
  await expect(session.page.getByTestId('zoom-value')).toHaveText('%100')
  await expect.poll(() => currentZoomFactor(session)).toBeCloseTo(1, 2)
})
