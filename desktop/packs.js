/* ATHAR content packs: optional mushafs and library downloaded on demand into the user's data folder.
   Each pack is a zip listed in packs.json with its size and SHA-256. Downloads resume (HTTP Range),
   are verified before use, and are unpacked into a staging folder that is renamed into place. */
const { app, net, ipcMain } = require('electron');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const AdmZip = require('adm-zip');

const PACK_BASE = process.env.ATHAR_PACK_BASE || 'https://github.com/mamerm77/Ather-Golden/releases/download/content-v1/';
const ROOT = path.join(app.getPath('userData'), 'content');
const DL = path.join(ROOT, '.downloads');
const STATE = path.join(ROOT, 'packs-installed.json');
const SIDE = path.join(path.dirname(process.execPath), 'content');   // old manual side-load folder
fs.mkdirSync(DL, { recursive: true });

let manifest = null, jobs = {}, sender = null;
const readState = () => { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (e) { return {}; } };
const writeState = s => { fs.writeFileSync(STATE + '.tmp', JSON.stringify(s)); fs.renameSync(STATE + '.tmp', STATE); };
const emit = ev => { try { sender && !sender.isDestroyed() && sender.send('packs:event', ev); } catch (e) {} };
const bundled = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'packs.json'), 'utf8'));

function get(url, headers = {}, timeout = 20000) {
  return new Promise((res, rej) => {
    const r = net.request({ url, redirect: 'follow' }); Object.entries(headers).forEach(([k, v]) => r.setHeader(k, v));
    const t = setTimeout(() => { r.abort(); rej(new Error('timeout')); }, timeout);
    r.on('response', resp => { clearTimeout(t); res({ resp, req: r }); }); r.on('error', e => { clearTimeout(t); rej(e); }); r.end();
  });
}
async function loadManifest() {
  // online manifest first (HTTPS, short timeout); the copy shipped with the app is the fallback
  try { const { resp } = await get(PACK_BASE + 'packs.json', {}, 8000);
    if (resp.statusCode === 200) { const chunks = []; for await (const c of resp) chunks.push(c); const m = JSON.parse(Buffer.concat(chunks).toString('utf8')); if (m && Array.isArray(m.packs)) { manifest = m; manifest.online = true; return manifest; } } } catch (e) {}
  manifest = bundled(); manifest.online = false; return manifest;
}
const pack = id => (manifest || bundled()).packs.find(p => p.id === id);
const installed = id => { const s = readState()[id]; return !!(s && fs.existsSync(path.join(ROOT, s.probe || ''))); };

function status() {
  const st = readState();
  return (manifest || bundled()).packs.map(p => ({ id: p.id, ar: p.ar, en: p.en, size: p.size, version: p.version,
    state: jobs[p.id] ? jobs[p.id].state : installed(p.id) ? (st[p.id].version < p.version ? 'update' : 'installed') : 'none',
    got: jobs[p.id] ? jobs[p.id].got : 0, online: !!(manifest && manifest.online) }));
}

function sha256(file) { return new Promise((res, rej) => { const h = crypto.createHash('sha256'); fs.createReadStream(file).on('data', d => h.update(d)).on('end', () => res(h.digest('hex'))).on('error', rej); }); }

function activate(p, zipFile) {
  // unpack into a staging folder, then move each file into place (atomic per file)
  const stage = path.join(DL, p.id + '.stage'); fs.rmSync(stage, { recursive: true, force: true });
  const z = new AdmZip(zipFile); const files = [];
  for (const e of z.getEntries()) { if (e.isDirectory) continue; const rel = path.normalize(e.entryName); if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error('bad_entry');
    const out = path.join(stage, rel); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, e.getData()); files.push(rel); }
  for (const rel of files) { const dst = path.join(ROOT, rel); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.renameSync(path.join(stage, rel), dst); }
  fs.rmSync(stage, { recursive: true, force: true });
  const s = readState(); s[p.id] = { version: p.version, files, probe: p.probe, at: Date.now() }; writeState(s);
}

async function download(id) {
  const p = pack(id); if (!p) return { ok: false, code: 'unknown' };
  if (jobs[id]) return { ok: true };
  const part = path.join(DL, p.file + '.part'), done = path.join(DL, p.file);
  const job = jobs[id] = { state: 'downloading', got: 0, cancel: false };
  let tries = 0;
  while (true) {
    try {
      let have = fs.existsSync(part) ? fs.statSync(part).size : 0;
      if (have < p.size) {
        const { resp, req } = await get(PACK_BASE + p.file, have ? { Range: `bytes=${have}-` } : {}, 30000);
        job.req = req;
        if (resp.statusCode === 200 && have) { have = 0; fs.rmSync(part, { force: true }); }          // server ignored Range: start again
        else if (resp.statusCode !== 200 && resp.statusCode !== 206) throw Object.assign(new Error('http'), { code: resp.statusCode === 404 ? 'not_published' : 'http' });
        const out = fs.createWriteStream(part, { flags: have ? 'a' : 'w' }); job.got = have; let last = 0;
        await new Promise((res, rej) => {
          resp.on('data', c => { if (job.cancel) { req.abort(); return rej(Object.assign(new Error('cancel'), { code: 'cancel' })); } out.write(c); job.got += c.length;
            const now = Date.now(); if (now - last > 400) { last = now; emit({ id, state: 'downloading', got: job.got, size: p.size }); } });
          resp.on('end', () => out.end(res)); resp.on('error', rej); resp.on('aborted', () => rej(Object.assign(new Error('aborted'), { code: job.cancel ? 'cancel' : 'net' })));
        });
      }
      job.state = 'verifying'; emit({ id, state: 'verifying' });
      if (await sha256(part) !== p.sha256) { fs.rmSync(part, { force: true }); throw Object.assign(new Error('hash'), { code: 'hash' }); }
      fs.renameSync(part, done); job.state = 'installing'; emit({ id, state: 'installing' });
      activate(p, done); fs.rmSync(done, { force: true });
      delete jobs[id]; emit({ id, state: 'installed' }); return { ok: true };
    } catch (e) {
      const code = e.code || 'net';
      if (code === 'cancel' || code === 'hash' || code === 'not_published' || ++tries > 3) { delete jobs[id]; emit({ id, state: 'error', code }); return { ok: false, code }; }
      emit({ id, state: 'retrying', attempt: tries }); await new Promise(r => setTimeout(r, 1500 * 2 ** tries));   // back off, then resume from what we have
    }
  }
}

function remove(id) {
  const s = readState(), e = s[id]; if (!e) return { ok: true };
  const shared = new Set(Object.entries(s).filter(([k]) => k !== id).flatMap(([, v]) => v.files || []));
  for (const rel of e.files || []) if (!shared.has(rel)) fs.rmSync(path.join(ROOT, rel), { force: true });
  delete s[id]; writeState(s); emit({ id, state: 'none' }); return { ok: true };
}

/* existing users: copy a manually placed "content" folder (beside ATHAR.exe) into the data folder once */
function importSideLoad() {
  if (!fs.existsSync(SIDE)) return [];
  const s = readState(), got = [];
  for (const p of bundled().packs) {
    if (s[p.id]) continue;
    if (!fs.existsSync(path.join(SIDE, p.probe))) continue;
    const files = []; const walk = rel => { const abs = path.join(SIDE, rel); if (fs.statSync(abs).isDirectory()) fs.readdirSync(abs).forEach(n => walk(path.join(rel, n))); else files.push(rel); };
    const roots = { 'warsh': ['mushaf-warsh'], 'warsh2': ['mushaf-x/warsh2'], 'shubah': ['mushaf-x/shubah'], 'tajweed': ['mushaf-x/tajweed'], 'hadith': ['lib/hd'],
      'tafsir': ['lib/tf/baghawi', 'lib/tf/ibnkathir', 'lib/tf/ibnkathir_en', 'lib/tf/jalalayn', 'lib/tf/qurtubi', 'lib/tf/tabari'],
      'lang-ur': ['lib/tr/ur_jal.json', 'lib/tr/ur_jun.json', 'lib/tf/ibnkathir_ur', 'lib/tf/saadi_ur'], 'lang-id': ['lib/tr/id_kemenag.json', 'lib/tf/mukhtasar_id', 'lib/tf/saadi_id'] }[p.id] || [];
    roots.forEach(r => fs.existsSync(path.join(SIDE, r)) && walk(r));
    for (const rel of files) { const dst = path.join(ROOT, rel); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(path.join(SIDE, rel), dst); }
    s[p.id] = { version: p.version, files, probe: p.probe, at: Date.now(), imported: true }; got.push(p.id);
  }
  if (got.length) writeState(s); return got;
}

function init() {
  const imported = importSideLoad();
  ipcMain.handle('packs:status', async (e, refresh) => { sender = e.sender; if (refresh || !manifest) await loadManifest(); return { packs: status(), imported, sideFolder: imported.length ? SIDE : '' }; });
  ipcMain.handle('packs:download', (e, id) => { sender = e.sender; return download(id); });
  ipcMain.handle('packs:cancel', (e, id) => { if (jobs[id]) { jobs[id].cancel = true; try { jobs[id].req && jobs[id].req.abort(); } catch (x) {} } return { ok: true }; });
  ipcMain.handle('packs:remove', (e, id) => remove(id));
}
module.exports = { init, ROOT };
