// Copies ../web into ../desktop/app (excluding *.brief*-backup / __pycache__) so the Electron shell serves it cleanly.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'web'), dst = path.join(__dirname, '..', 'desktop', 'app');
const slim = process.argv.includes('--slim');
const slimSkip = new Set(['mushaf', 'mushaf-x', 'mushaf-warsh', 'lib']);
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, {
  recursive: true,
  filter: p => {
    const rel = path.relative(src, p);
    if (!rel) return true;
    const base = path.basename(p);
    if (/\.brief\d+[a-z]*-backup$/i.test(base) || base === '__pycache__' || base.endsWith('.pyc')) return false;
    if (slim && slimSkip.has(rel.split(path.sep)[0])) return false;
    return true;
  }
});
console.log(`web → desktop/app copied (${slim ? 'slim' : 'full'})`);
