# ATHAR | أثر — v2

A Qur'an, prayer and dhikr companion: local-first, guest mode by default, no sacred figures.
Religious content is marked as a draft pending review by a qualified scholar; Qur'an text comes only from the verified data in `web/quran-data.js` (Tanzil).

## Layout

| Folder | What it is |
|---|---|
| `web/` | The app itself (plain HTML/CSS/ES modules, no build step). Open `web/index.html` through any static server. Same code runs on claude.ai, Windows and mobile. |
| `desktop/` | Windows shell (Electron 45.6.1): `main.js` (window, tray, prayer notifications, `athar://` protocol), `preload.js`, `packs.js` (optional content packs: download, resume, SHA-256 check, install), `speech.ps1` (offline speech on Windows). |
| `desktop/installer/athar.nsi` | NSIS script for `ATHAR-Setup-x.y.z.exe` (per-user install, start menu, uninstaller). |
| `mobile/` | Capacitor project (Android + iOS) incl. the home-screen widgets. `www/` is not stored: copy `web/` into `mobile/www/` before `npx cap sync`. See `mobile/README-v2.md`. |
| `web/wbw/` | Word-by-word packs, one per surah (`s001.js`…`s114.js`), loaded only when an ayah sheet opens. Grammar from the Quranic Arabic Corpus 0.4 (GPL, credit and link to corpus.quran.com required), English meanings and transliteration from Quran.com word by word. Notices in `web/wbw/NOTICE.md`. Rebuild with `python3 -I tools/build-wbw.py <qul-folder> web`. |
| `tools/` | Checks: `wbw-check.js` (word-by-word in the ayah sheet), `t1.py` (opens every screen, fails on page errors), `smoke-today.py` (Today must scroll and its buttons must click), `check-fonts.py` (every font used is bundled), `ux.py` (scripted journeys), `srv.sh` (local server on :8811), `fiveskies-check.py` (Five Skies sky preview, Share & Support, Show on Today, Sanctuary tabs). |

## Run locally

```bash
cd web && python3 -m http.server 8811     # then open http://localhost:8811
```

## Windows build

```bash
cd desktop && npm install
node ../tools/link-web.js                 # web/ → desktop/app/
# for the slim installer, move web's optional content out of desktop/app: mushaf-x/, mushaf-warsh/, lib/
npx electron .                            # run
# package: download electron-v45.6.1-win32-x64.zip, rename electron.exe → ATHAR.exe,
# pack this folder with `npx asar pack . <dist>/resources/app.asar`, then:
makensis installer/athar.nsi
```

Optional content (Warsh, coloured Warsh, Shuʿbah, Tajweed, tafsir & hadith libraries, Urdu, Indonesian) is downloaded inside the Windows app from the `content-v1` release of `mamerm77/Ather-Golden` (`packs.json` lists size and SHA-256 of each zip). The mobile app and the web page include all content.

## Not yet done

- Code-signing of the Windows exe (needs a certificate in the owner's name).
- Native-speaker review of Urdu and Indonesian; scholar review of religious content.
- Firebase is not configured (`web/firebase-config.js` is empty by design).
