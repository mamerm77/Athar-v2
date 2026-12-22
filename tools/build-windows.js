// Builds desktop Windows folder (dist/win-unpacked/ATHAR.exe) and portable zip (dist/ATHAR-Windows-Portable-2.95.0.zip).
// If makensis is installed on PATH or in Program Files, also builds dist/ATHAR-Setup-2.95.0.exe!
const fs = require('fs');
const path = require('path');
const https = require('https');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DESK = path.join(ROOT, 'desktop');
const DIST = path.join(ROOT, 'dist');
const UNPACKED = path.join(DIST, 'win-unpacked');
const PKG = JSON.parse(fs.readFileSync(path.join(DESK, 'package.json'), 'utf8'));
const VER = PKG.version || '2.95.0';
const slim = process.argv.includes('--slim');

const AdmZip = require(path.join(DESK, 'node_modules', 'adm-zip'));

function findCachedElectronZip() {
  const localAppData = process.env.LOCALAPPDATA || '';
  const cacheRoot = path.join(localAppData, 'electron', 'Cache');
  if (fs.existsSync(cacheRoot)) {
    const walk = dir => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) { const r = walk(full); if (r) return r; }
        else if (/^electron-v\d+\.\d+\.\d+-win32-x64\.zip$/i.test(e.name)) return full;
      }
      return null;
    };
    const hit = walk(cacheRoot);
    if (hit) return hit;
  }
  return null;
}

function downloadFile(url, dest) {
  return new Promise((res, rej) => {
    const req = https.get(url, resp => {
      if (resp.statusCode >= 300 && resp.statusCode < 400 && resp.headers.location) {
        resp.resume();
        return res(downloadFile(resp.headers.location, dest));
      }
      if (resp.statusCode !== 200) return rej(new Error(`HTTP ${resp.statusCode} for ${url}`));
      const out = fs.createWriteStream(dest);
      resp.pipe(out);
      out.on('finish', () => out.close(res));
      out.on('error', rej);
    });
    req.on('error', rej);
  });
}

async function main() {
  fs.mkdirSync(DIST, { recursive: true });

  // 1. Sync web/ -> desktop/app/
  execFileSync(process.execPath, [path.join(__dirname, 'link-web.js'), ...(slim ? ['--slim'] : [])], { stdio: 'inherit' });

  // 2. Obtain Electron win32-x64 zip (cached or GitHub release)
  let eZip = findCachedElectronZip();
  if (!eZip) {
    const dlVer = process.env.ELECTRON_VER || '33.4.11';
    eZip = path.join(DIST, `electron-v${dlVer}-win32-x64.zip`);
    if (!fs.existsSync(eZip)) {
      const url = `https://github.com/electron/electron/releases/download/v${dlVer}/electron-v${dlVer}-win32-x64.zip`;
      console.log('Downloading Electron runtime:', url);
      await downloadFile(url, eZip);
    }
  }
  console.log('Using Electron binary zip:', eZip);

  // 3. Unpack Electron runtime into dist/win-unpacked
  fs.rmSync(UNPACKED, { recursive: true, force: true });
  fs.mkdirSync(UNPACKED, { recursive: true });
  new AdmZip(eZip).extractAllTo(UNPACKED, true);

  // Remove default_app.asar and rename electron.exe -> ATHAR.exe
  const defAsar = path.join(UNPACKED, 'resources', 'default_app.asar');
  if (fs.existsSync(defAsar)) fs.rmSync(defAsar, { force: true });
  const oldExe = path.join(UNPACKED, 'electron.exe');
  const newExe = path.join(UNPACKED, 'ATHAR.exe');
  if (fs.existsSync(oldExe)) fs.renameSync(oldExe, newExe);

  // 4. Copy clean desktop application into resources/app
  const resApp = path.join(UNPACKED, 'resources', 'app');
  fs.mkdirSync(resApp, { recursive: true });
  const copyItems = ['main.js', 'preload.js', 'packs.js', 'packs.json', 'speech.ps1', 'package.json', 'build', 'app', 'node_modules'];
  for (const item of copyItems) {
    const s = path.join(DESK, item);
    if (!fs.existsSync(s)) continue;
    fs.cpSync(s, path.join(resApp, item), {
      recursive: true,
      filter: p => {
        const b = path.basename(p);
        return !/\.brief\d+[a-z]*-backup$/i.test(b) && b !== '__pycache__';
      }
    });
  }
  console.log('Windows unpacked executable ready:', newExe);

  // 5. Try NSIS installer if makensis is available
  const nsisCandidates = [
    'makensis',
    'C:\\Program Files (x86)\\NSIS\\makensis.exe',
    'C:\\Program Files\\NSIS\\makensis.exe'
  ];
  let makensis = null;
  for (const c of nsisCandidates) {
    try {
      execFileSync(c, ['-VERSION'], { stdio: 'ignore' });
      makensis = c;
      break;
    } catch (_) {}
  }
  if (makensis) {
    const outSetup = path.join(DIST, `ATHAR-Setup-${VER}.exe`);
    console.log('Building NSIS installer with:', makensis);
    execFileSync(makensis, [
      `/DDIST_DIR=${UNPACKED}`,
      `/DOUT_FILE=${outSetup}`,
      path.join(DESK, 'installer', 'athar.nsi')
    ], { stdio: 'inherit' });
    console.log('Windows Setup EXE ready:', outSetup);
  } else {
    console.log('makensis not found locally — creating portable zip package');
  }

  if (!process.argv.includes('--no-zip')) {
    const zipOut = path.join(DIST, `ATHAR-Windows-Portable-${VER}.zip`);
    fs.rmSync(zipOut, { force: true });
    if (process.platform === 'win32') {
      execFileSync('powershell.exe', [
        '-NoProfile', '-Command',
        `Compress-Archive -Path "${UNPACKED}\\*" -DestinationPath "${zipOut}" -Force`
      ], { stdio: 'inherit' });
    } else {
      const z = new AdmZip();
      z.addLocalFolder(UNPACKED, 'ATHAR');
      z.writeZip(zipOut);
    }
    console.log('Windows Portable ZIP ready:', zipOut);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
