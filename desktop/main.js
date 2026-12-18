const { app, BrowserWindow, protocol, net, Menu, shell, session, ipcMain, Tray, Notification, nativeImage } = require('electron');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const CONTENT_DIRS = [path.join(app.getPath('userData'), 'content'), path.join(path.dirname(process.execPath), 'content')];
protocol.registerSchemesAsPrivileged([{ scheme: 'athar', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
if (process.platform === 'win32') app.setAppUserModelId('app.athar.desktop');

let win, tray, quitting = false, trayTold = false, alerts = [], alertTimers = [], keepWindow = true;
function scheduleMainAlerts() { alertTimers.forEach(clearTimeout); alertTimers = [];
  const now = Date.now(); alerts.filter(a => a.at > now && a.at - now < 864e5).forEach(a => alertTimers.push(setTimeout(() => {
    if (win && !win.isDestroyed() && win.isVisible()) return;          // the open window shows its own alert
    if (Notification.isSupported()) { const n = new Notification({ title: a.title, body: a.body, icon: path.join(__dirname, 'build', 'icon.png') }); n.on('click', showWin); n.show(); } }, a.at - now)));
  setTimeout(scheduleMainAlerts, 6 * 3600e3); }
ipcMain.handle('alerts:set', (e, list, adhan) => { alerts = Array.isArray(list) ? list.slice(0, 200) : []; keepWindow = !!adhan; scheduleMainAlerts(); return { ok: true }; });
function showWin() { if (!win || win.isDestroyed()) { createWindow(); return; } if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function makeTray() {
  const img = nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png')).resize({ width: 16, height: 16 });
  tray = new Tray(img); tray.setToolTip('ATHAR | أثر');
  const menu = () => Menu.buildFromTemplate([
    { label: 'Open ATHAR', click: showWin },
    { label: 'Start with Windows (in the tray)', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin,
      click: i => { app.setLoginItemSettings({ openAtLogin: i.checked, args: ['--hidden'] }); tray.setContextMenu(menu()); } },
    { type: 'separator' },
    { label: 'Quit ATHAR', click: () => { quitting = true; app.quit(); } }]);
  tray.setContextMenu(menu()); tray.on('click', showWin); tray.on('double-click', showWin);
}
function createWindow() {
  // phone-sized window: ATHAR keeps its mobile layout on Windows
  const wa = require('electron').screen.getPrimaryDisplay().workAreaSize;
  win = new BrowserWindow({
    width: 412, height: Math.min(892, wa.height - 24), minWidth: 360, minHeight: 640, center: true,
    title: 'ATHAR | أثر', backgroundColor: '#0B2A22', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false, backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' }
  });
  // closing the window keeps ATHAR in the tray so prayer reminders still arrive
  win.on('close', e => { if (quitting) return;
    // with the adhan on, the page must stay alive to play it; otherwise close it fully and let the tray send reminders (much less memory)
    if (keepWindow) { e.preventDefault(); win.hide(); }
    if (!trayTold && Notification.isSupported()) { trayTold = true; new Notification({ title: 'ATHAR | أثر', body: 'ATHAR is still running in the tray so your prayer reminders arrive. Right-click the tray icon to quit.' }).show(); } });
  Menu.setApplicationMenu(null);
  win.loadURL('athar://app/index.html');
  // open any external link in the default browser, never inside the app
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('athar://')) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11')) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
}

app.whenReady().then(() => {
  const root = path.join(__dirname, 'app');
  protocol.handle('athar', req => {
    const p = decodeURIComponent(new URL(req.url).pathname);
    const f = path.normalize(path.join(root, p));
    if (!f.startsWith(root)) return new Response('Not found', { status: 404 });
    if (fs.existsSync(f)) return net.fetch(pathToFileURL(f).toString());
    // optional content (extra mushafs, tafsir/hadith library) lives outside the base install:
    // in the "content" folder next to ATHAR.exe (content pack) or in the user's data folder (downloaded)
    for (const base of CONTENT_DIRS) { const g = path.normalize(path.join(base, p)); if (g.startsWith(base) && fs.existsSync(g)) return net.fetch(pathToFileURL(g).toString()); }
    return new Response('Not found', { status: 404 });
  });
  // offline app: deny every permission except microphone-free basics
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(['clipboard-sanitized-write','notifications'].includes(perm)));
  require('./packs').init();
  createWindow(); makeTray();
  if (process.argv.includes('--hidden')) win.once('ready-to-show', () => win.hide());
  app.on('second-instance', showWin);
});
app.on('before-quit', () => { quitting = true; stopSpeech(); });
app.on('window-all-closed', () => { if (quitting) app.quit(); /* otherwise stay in the tray */ });

/* ---- Offline speech recognition (Windows System.Speech via PowerShell) ---- */
let sp = null;
function send(ev) { if (win && !win.isDestroyed()) win.webContents.send('speech:event', ev); }
function stopSpeech() { if (sp) { try { sp.kill(); } catch (e) {} sp = null; send({ type: 'state', state: 'idle' }); } }
ipcMain.handle('speech:start', (e, lang) => {
  if (process.platform !== 'win32') return { ok: false, code: 'unsupported_platform' };
  stopSpeech();
  const script = fs.readFileSync(path.join(__dirname, 'speech.ps1'), 'utf8').replace('__LANG__', /^[a-z]{2}-[A-Z]{2}$/.test(lang) ? lang : 'en-US');
  const enc = Buffer.from(script, 'utf16le').toString('base64');
  try { sp = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', enc], { windowsHide: true }); }
  catch (err) { return { ok: false, code: 'spawn_failed' }; }
  let buf = '';
  sp.stdout.setEncoding('utf8');
  sp.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!line) continue; try { send(JSON.parse(line)); } catch (e) {} } });
  sp.on('exit', () => { if (sp) { sp = null; send({ type: 'state', state: 'idle' }); } });
  sp.on('error', () => { sp = null; send({ type: 'error', code: 'spawn_failed' }); });
  return { ok: true };
});
ipcMain.handle('speech:stop', () => { stopSpeech(); return { ok: true }; });

