/**
 * JADEITE main process.
 *
 * Usage is open → enter → close, so the app is not a resident: it holds no
 * background window, checks for nothing, and locks the moment it loses focus
 * of the owner's attention for long enough (see idle.ts).
 */

import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { app, BrowserWindow, Menu, type MenuItemConstructorOptions } from 'electron'

import { defaultDark } from '../shared/theme/palettes/default.js'
import { readAppConfig } from './config/app-config.js'
import { hardenSession, hardenWebContents } from './security/session.js'
import { forwardLockEvents, registerIpcHandlers } from './security/ipc.js'
import { startIdleWatch, stopIdleWatch } from './idle.js'
import { startPriceRefresh } from './prices/schedule.js'
import { completeInterruptedInstall } from './vault/backup/install.js'
import * as vault from './vault/vault.js'

const here = dirname(fileURLToPath(import.meta.url))

/**
 * Cold start is measured from when the process actually began, not from when
 * this module happened to load — Electron's own startup is part of the budget
 * the owner cares about (§3.4). `performance.now()` here is the elapsed time
 * since process start, so subtracting it from the wall clock recovers the
 * moment the process was created.
 */
const processStartedAt = Date.now() - performance.now()
const sinceLaunch = (): number => Math.round(Date.now() - processStartedAt)

let mainWindow: BrowserWindow | null = null

/** Stops the §14 auto-refresh watcher; null until the app is ready. */
let stopPriceRefresh: (() => void) | null = null

app.setName('jadeite')

// Windows groups taskbar buttons, and matches a pinned shortcut to a running
// window, by AppUserModelID and nothing else. Electron defaults it to something
// derived from the executable, NSIS stamps the shortcut with `appId` from
// electron-builder.yml, and when the two disagree the result is the same
// complaint every Electron app on Windows eventually files: pinning the
// application produces a second, dead icon beside the live one.
//
// So this string must equal `appId` in electron-builder.yml, exactly. It is the
// Windows counterpart of the `StartupWMClass` coupling package.json documents
// for Linux, and `scripts/audit-strings.mjs` holds both to it.
//
// Set unconditionally: the call is a no-op off Windows, and a platform guard
// around a one-line assignment would only invite someone to wonder which
// platforms it was meant to skip.
app.setAppUserModelId('dev.sudomegas.jadeite')

// A packaged build must never run with an inspector attachable — that is what
// `electron-builder.yml`'s `electronFuses` disables at the binary level. This is
// the second layer, ahead of the fuses rather than instead of them: a flag on
// argv is refused before a single window (and the DEK it will come to hold in
// memory) exists, rather than trusted to a fuse that a future packaging change
// could regress unnoticed. Left unchecked in a dev run, where `--inspect` is how
// the process is debugged in the first place.
const FORBIDDEN_ARGV = /^--(?:inspect|inspect-brk|inspect-port|remote-debugging-port|remote-debugging-pipe)(?:=|$)/
if (app.isPackaged && process.argv.some((arg) => FORBIDDEN_ARGV.test(arg))) {
  app.exit(1)
}

// One vault, one process. A second instance would open the same database file
// behind the first one's back.
//
// `app.exit()` rather than `app.quit()`: `quit()` only *requests* a graceful
// shutdown — it returns immediately and leaves every line below still running,
// so the losing instance would finish setting up `whenReady`, register IPC
// handlers and reach `createWindow()` before the async quit it asked for ever
// lands, which is exactly the "behind the first one's back" this lock exists to
// prevent. `exit()` terminates synchronously, here, so nothing after this block
// executes in a losing instance.
if (!app.requestSingleInstanceLock()) {
  app.exit(0)
}

// Renderers are sandboxed (§3.3). This must be called before any window exists.
app.enableSandbox()

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    show: false,
    /*
     * The window and taskbar icon.
     *
     * Resolved against `app.getAppPath()` rather than against `here`, because
     * `here` is `out/main` in both dev and package and the icon is not build
     * output — it is a committed asset that `electron-builder.yml` lists in
     * `files`, which puts it at `build/icon.png` relative to the app root either
     * way. Electron reads paths inside the asar transparently, so the same
     * string works unpacked and packed.
     *
     * Linux only takes this seriously: on Windows and macOS the packaged
     * executable carries its own icon and this is ignored, which is why nothing
     * branches on the platform here.
     */
    icon: join(app.getAppPath(), 'build/icon.png'),
    // The window paints before the renderer does. Taking the colour from the
    // fallback palette rather than naming one here keeps §12.2 true of the
    // main process too: no component hard-codes a colour, including this one.
    backgroundColor: defaultDark.tokens.surface,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(here, '../preload/index.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      nodeIntegrationInSubFrames: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      experimentalFeatures: false,
      webviewTag: false,
      spellcheck: false,
      devTools: !app.isPackaged
    }
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
    // Emitted unconditionally: the budget of §3.4 is enforced from Realisation
    // II onward, and a number nobody can read is a number nobody checks.
    console.info(`[cold-start] launch to lock screen: ${sinceLaunch()} ms`)
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })

  // Apply persisted zoom factor immediately and across document loads, and
  // prevent unpersisted pinch-to-zoom from drifting away from config.json.
  const contents = mainWindow.webContents
  const applyConfiguredZoom = (): void => {
    if (!contents.isDestroyed()) {
      contents.setZoomFactor(readAppConfig().zoom / 100)
    }
  }
  applyConfiguredZoom()
  void contents.setVisualZoomLevelLimits(1, 1)
  contents.on('dom-ready', applyConfiguredZoom)
  contents.on('did-finish-load', applyConfiguredZoom)

  const devUrl = process.env['ELECTRON_RENDERER_URL']
  if (!app.isPackaged && devUrl) {
    void mainWindow.loadURL(devUrl)
  } else {
    void mainWindow.loadFile(join(here, '../renderer/index.html'))
  }
}

app.on('second-instance', () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.focus()
  }
})

function installApplicationMenu(): void {
  // Replace Electron's default menu so built-in View zoom accelerators
  // (Ctrl+= / Ctrl+- / Ctrl+0) do not mutate zoomLevel behind config.json's back.
  const template: MenuItemConstructorOptions[] = []
  if (process.platform === 'darwin') template.push({ role: 'appMenu' })
  template.push({ role: 'editMenu' })
  if (!app.isPackaged) {
    template.push({
      label: 'View',
      submenu: [{ role: 'reload' }, { role: 'forceReload' }, { role: 'toggleDevTools' }]
    })
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

app.whenReady().then(() => {
  installApplicationMenu()
  hardenSession()
  hardenWebContents()

  // Before anything asks whether a vault exists. A restore that a power cut
  // interrupted left a journal and one or two staged files behind; finishing it
  // here means `vault.status()` never sees the half-applied state, and a
  // half-applied state is the one thing §15's replacement must never produce.
  //
  // Guarded, because everything below depends on reaching the next line. This
  // callback creates the only window there is, so a throw here does not fail the
  // replay — it leaves the process alive with no window, no IPC and no way to
  // say what happened, which the owner reads as a hang. A replay that fails is
  // recoverable and the journal survives to be retried on the next start; a
  // window that never appears is neither.
  let recovery: ReturnType<typeof completeInterruptedInstall> = 'none'
  try {
    recovery = completeInterruptedInstall()
  } catch (e) {
    console.error('[restore] interrupted install could not be replayed', e)
  }
  if (recovery !== 'none') console.info(`[restore] interrupted install: ${recovery}`)

  registerIpcHandlers(() => mainWindow)
  forwardLockEvents(() => mainWindow)
  startIdleWatch()
  // §14's optional auto-refresh. Off by default, and every tick is a no-op
  // while the vault is shut — the interval it would obey lives inside it.
  stopPriceRefresh = startPriceRefresh()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  app.quit()
})

// Close the database cleanly so the WAL is checkpointed back into the file and
// the data directory is left holding exactly its two files.
app.on('before-quit', () => {
  stopIdleWatch()
  stopPriceRefresh?.()
  vault.lock('manual')
})
