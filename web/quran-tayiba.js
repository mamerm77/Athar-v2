/* ATHAR v116: Quran Tayiba, the tap-to-listen Madinah page.
   The printed Madinah page (ATHAR's own offline KFGQPC artwork, batoulapps/quran-svg, MIT) shown as a sanitised inline SVG,
   with a verse outline over every ayah (built from mushaf-meta.js verse-end positions and tayiba-geom.js line geometry).
   Tap a verse to hear it; the verse lights up while it plays and the recitation follows onto the next page.
   Fit, pinch zoom 1x to 5x, clamped pan, wheel and +/- zoom, swipe to turn pages, repeat each verse, speed, sleep timer,
   loop the page or a memorisation range, three layouts (page, verse cards, Arabic only) that keep the same place and player.
   Deep links: #qt=2:255, #qt=p50, #qt=j3, #qt=2:1-10x3 (memorise 2:1 to 2:10, each verse three times). Loaded only when opened. */
(function(){
'use strict';
const STR={
 en:{ title:'Quran Tayiba', tag:'Tap a verse to hear it', close:'Close', dismiss:'Close menu', page:'Page {p}', pageOf:'Page {p} of 604', prevPage:'Previous page', nextPage:'Next page',
  zoomIn:'Zoom in', zoomOut:'Zoom out', fit:'Fit page to screen ({z}%)', reset:'Reset zoom', layout:'Layout', l_page:'Madinah page', l_cards:'Verse cards', l_arabic:'Arabic only',
  paper:'Page colour', p_sage:'Sage', p_cream:'Cream', p_night:'Night', juz:'Juz', juzN:'Juz {n}', surah:'Surah', go:'Go to page', reciter:'Reciter',
  play:'Play', pause:'Pause', prevA:'Previous verse', nextA:'Next verse', rep:'Repeat each verse', repN:'Repeat {n}×', speed:'Speed', spN:'Speed {n}×', sleep:'Sleep timer', off:'Off', min:'{n} min',
  loop:'Loop', loopOff:'No loop', loopPage:'This page', loopRange:'Memorisation range', mem:'Memorise a range', memT:'Memorise a range', memFrom:'From verse', memTo:'To verse', memRep:'Repeat each', memGo:'Start',
  memOn:'Looping {s} {a} to {b}, each verse {n}×', bm:'Bookmark', bmOn:'Bookmarked', tafsir:'Tafsir', share:'Share', copied:'Link copied', tfLoad:'Loading tafsir…', tfErr:'The tafsir could not load. Check your connection.', tfNone:'No tafsir text for this verse.',
  loading:'Loading the page…', err:'This page could not load.', retry:'Try again', audioErr:(window.__ATHAR_ONCLAUDE?'Recitation plays in the installed ATHAR app (phone and Windows); the claude.ai page blocks audio from outside sites.':'The recitation could not play. Check your connection.'), sleepT:'Recitation will stop in {n} min', sleepDone:'Sleep timer: recitation paused',
  verseAt:'{s} {r}', mushafImg:'Mushaf al-Madinah, page {p}', verseBtn:'Verse {r}', chip:'Selected verse', tfT:'Tafsir of {r}', src:'Page artwork: King Fahd Glorious Quran Printing Complex (batoulapps/quran-svg, MIT). Text: Tanzil. Translation: Saheeh International. Tafsir: al-Muyassar and al-Mukhtasar. Recitation: EveryAyah.',
  hint:'Tap a verse to listen · pinch or use + and − to zoom · swipe to turn the page', shareT:'{s} {r}', target:'Opened at {r}' },
 ar:{ title:'القرآن الطيّبة', tag:'المس الآية لتسمعها', close:'إغلاق', dismiss:'إغلاق القائمة', page:'صفحة {p}', pageOf:'صفحة {p} من ٦٠٤', prevPage:'الصفحة السابقة', nextPage:'الصفحة التالية',
  zoomIn:'تكبير', zoomOut:'تصغير', fit:'ملاءمة الصفحة للشاشة ({z}٪)', reset:'إعادة التكبير', layout:'طريقة العرض', l_page:'صفحة المصحف', l_cards:'بطاقات الآيات', l_arabic:'النص العربي فقط',
  paper:'لون الصفحة', p_sage:'أخضر هادئ', p_cream:'كريمي', p_night:'ليلي', juz:'الجزء', juzN:'الجزء {n}', surah:'السورة', go:'انتقل إلى صفحة', reciter:'القارئ',
  play:'تشغيل', pause:'إيقاف مؤقت', prevA:'الآية السابقة', nextA:'الآية التالية', rep:'تكرار كل آية', repN:'كرر {n}×', speed:'السرعة', spN:'السرعة {n}×', sleep:'مؤقت النوم', off:'إيقاف', min:'{n} دقيقة',
  loop:'التكرار', loopOff:'بلا تكرار', loopPage:'هذه الصفحة', loopRange:'مقطع الحفظ', mem:'احفظ مقطعًا', memT:'احفظ مقطعًا', memFrom:'من الآية', memTo:'إلى الآية', memRep:'كرر كل آية', memGo:'ابدأ',
  memOn:'تكرار {s} من {a} إلى {b}، كل آية {n}×', bm:'علامة', bmOn:'محفوظة', tafsir:'التفسير', share:'مشاركة', copied:'نُسخ الرابط', tfLoad:'جارٍ تحميل التفسير…', tfErr:'تعذّر تحميل التفسير. تحقق من الاتصال.', tfNone:'لا يوجد تفسير لهذه الآية.',
  loading:'جارٍ تحميل الصفحة…', err:'تعذّر تحميل هذه الصفحة.', retry:'حاول مجددًا', audioErr:(window.__ATHAR_ONCLAUDE?'التلاوة تعمل في تطبيق أثر المثبّت (الجوال وWindows)؛ صفحة claude.ai تمنع الصوت من المواقع الخارجية.':'تعذّر تشغيل التلاوة. تحقق من الاتصال.'), sleepT:'ستتوقف التلاوة بعد {n} دقيقة', sleepDone:'مؤقت النوم: توقفت التلاوة',
  verseAt:'{s} {r}', mushafImg:'مصحف المدينة، صفحة {p}', verseBtn:'الآية {r}', chip:'الآية المختارة', tfT:'تفسير {r}', src:'صفحات المصحف: مجمع الملك فهد لطباعة المصحف الشريف (batoulapps/quran-svg، رخصة MIT). النص: تنزيل. الترجمة: صحيح إنترناشونال. التفسير: الميسر والمختصر. التلاوة: EveryAyah.',
  hint:'المس آية لتسمعها · قرّب بإصبعين أو بزرّي + و − · اسحب لتقليب الصفحة', shareT:'{s} {r}', target:'فُتحت عند {r}' },
 ur:{ title:'قرآنِ طیبہ', tag:'آیت سننے کے لیے اسے چھوئیں', close:'بند کریں', dismiss:'فہرست بند کریں', page:'صفحہ {p}', pageOf:'صفحہ {p} از ۶۰۴', prevPage:'پچھلا صفحہ', nextPage:'اگلا صفحہ',
  zoomIn:'بڑا کریں', zoomOut:'چھوٹا کریں', fit:'صفحہ اسکرین کے مطابق ({z}٪)', reset:'زوم واپس', layout:'انداز', l_page:'مدینہ صفحہ', l_cards:'آیات کے کارڈ', l_arabic:'صرف عربی',
  paper:'صفحے کا رنگ', p_sage:'ہلکا سبز', p_cream:'کریم', p_night:'رات', juz:'پارہ', juzN:'پارہ {n}', surah:'سورت', go:'صفحے پر جائیں', reciter:'قاری',
  play:'چلائیں', pause:'روکیں', prevA:'پچھلی آیت', nextA:'اگلی آیت', rep:'ہر آیت دہرائیں', repN:'دہرائیں {n}×', speed:'رفتار', spN:'رفتار {n}×', sleep:'سلیپ ٹائمر', off:'بند', min:'{n} منٹ',
  loop:'دہرائی', loopOff:'دہرائی نہیں', loopPage:'یہ صفحہ', loopRange:'حفظ کا حصہ', mem:'حصہ حفظ کریں', memT:'حصہ حفظ کریں', memFrom:'آیت سے', memTo:'آیت تک', memRep:'ہر آیت دہرائیں', memGo:'شروع',
  memOn:'{s} آیت {a} سے {b} تک، ہر آیت {n}×', bm:'نشان', bmOn:'نشان لگا', tafsir:'تفسیر', share:'شیئر', copied:'لنک کاپی ہو گیا', tfLoad:'تفسیر لوڈ ہو رہی ہے…', tfErr:'تفسیر لوڈ نہیں ہو سکی۔ کنکشن دیکھیں۔', tfNone:'اس آیت کی تفسیر موجود نہیں۔',
  loading:'صفحہ لوڈ ہو رہا ہے…', err:'یہ صفحہ لوڈ نہیں ہو سکا۔', retry:'دوبارہ کوشش', audioErr:(window.__ATHAR_ONCLAUDE?'التلاوة تعمل في تطبيق أثر المثبّت (الجوال وWindows)؛ صفحة claude.ai تمنع الصوت من المواقع الخارجية.':'تلاوت نہیں چل سکی۔ کنکشن دیکھیں۔'), sleepT:'تلاوت {n} منٹ میں رک جائے گی', sleepDone:'سلیپ ٹائمر: تلاوت رک گئی',
  verseAt:'{s} {r}', mushafImg:'مصحفِ مدینہ، صفحہ {p}', verseBtn:'آیت {r}', chip:'منتخب آیت', tfT:'{r} کی تفسیر', src:'مصحف کے صفحات: شاہ فہد قرآن پرنٹنگ کمپلیکس (batoulapps/quran-svg، MIT)۔ متن: تنزیل۔ ترجمہ: صحیح انٹرنیشنل۔ تفسیر: المیسر اور المختصر۔ تلاوت: EveryAyah۔',
  hint:'سننے کے لیے آیت چھوئیں · دو انگلیوں یا + اور − سے زوم · صفحہ پلٹنے کے لیے سوائپ', shareT:'{s} {r}', target:'{r} پر کھلا' },
 id:{ title:'Quran Tayiba', tag:'Ketuk ayat untuk mendengarnya', close:'Tutup', dismiss:'Tutup menu', page:'Halaman {p}', pageOf:'Halaman {p} dari 604', prevPage:'Halaman sebelumnya', nextPage:'Halaman berikutnya',
  zoomIn:'Perbesar', zoomOut:'Perkecil', fit:'Sesuaikan halaman ({z}%)', reset:'Atur ulang zoom', layout:'Tampilan', l_page:'Halaman Madinah', l_cards:'Kartu ayat', l_arabic:'Arab saja',
  paper:'Warna halaman', p_sage:'Hijau lembut', p_cream:'Krem', p_night:'Malam', juz:'Juz', juzN:'Juz {n}', surah:'Surah', go:'Ke halaman', reciter:'Qari',
  play:'Putar', pause:'Jeda', prevA:'Ayat sebelumnya', nextA:'Ayat berikutnya', rep:'Ulangi tiap ayat', repN:'Ulangi {n}×', speed:'Kecepatan', spN:'Kecepatan {n}×', sleep:'Pengatur tidur', off:'Mati', min:'{n} mnt',
  loop:'Ulang', loopOff:'Tanpa ulang', loopPage:'Halaman ini', loopRange:'Rentang hafalan', mem:'Hafalkan rentang', memT:'Hafalkan rentang', memFrom:'Dari ayat', memTo:'Sampai ayat', memRep:'Ulangi tiap ayat', memGo:'Mulai',
  memOn:'Mengulang {s} ayat {a} sampai {b}, tiap ayat {n}×', bm:'Tandai', bmOn:'Ditandai', tafsir:'Tafsir', share:'Bagikan', copied:'Tautan disalin', tfLoad:'Memuat tafsir…', tfErr:'Tafsir tidak dapat dimuat. Periksa koneksi.', tfNone:'Tidak ada tafsir untuk ayat ini.',
  loading:'Memuat halaman…', err:'Halaman ini tidak dapat dimuat.', retry:'Coba lagi', audioErr:(window.__ATHAR_ONCLAUDE?'Recitation plays in the installed ATHAR app (phone and Windows); the claude.ai page blocks audio from outside sites.':'Bacaan tidak dapat diputar. Periksa koneksi.'), sleepT:'Bacaan berhenti dalam {n} mnt', sleepDone:'Pengatur tidur: bacaan dijeda',
  verseAt:'{s} {r}', mushafImg:'Mushaf Madinah, halaman {p}', verseBtn:'Ayat {r}', chip:'Ayat terpilih', tfT:'Tafsir {r}', src:'Halaman mushaf: Kompleks Percetakan Al-Quran Raja Fahd (batoulapps/quran-svg, MIT). Teks: Tanzil. Terjemahan: Saheeh International. Tafsir: al-Muyassar dan al-Mukhtasar. Bacaan: EveryAyah.',
  hint:'Ketuk ayat untuk mendengar · cubit atau + dan − untuk zoom · geser untuk membalik halaman', shareT:'{s} {r}', target:'Dibuka di {r}' } };
let L='en'; const T=(k,o)=>{ let s=(STR[L]&&STR[L][k])||STR.en[k]||k; if(o) for(const x in o) s=s.split('{'+x+'}').join(o[x]); return s; };
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AR_D='٠١٢٣٤٥٦٧٨٩', toAr=n=>(window.__arDig&&!window.__arDig())?String(n):String(n).replace(/\d/g,d=>AR_D[d]);
const num=n=>L==='ar'||L==='ur'?toAr(n):String(n);
const PAGE_W=510.2, PAGE_H=729.4, ZMAX=5, REPS=[1,3,5,10], SPEEDS=[0.75,1,1.25,1.5], SLEEPS=[0,15,30,60];
const PAPERS={ sage:{bg:'#D7E5DC',page:'#F6FAF7',ink:'#16301F',muted:'#3F5A48',accent:'#2F6B4A',hl:'#E2B33C',chrome:'#EEF5F0',meta:'#D7E5DC'},
  cream:{bg:'#EFE6D2',page:'#FBF7EC',ink:'#2E2416',muted:'#5C4E36',accent:'#7A5A1E',hl:'#E0A83A',chrome:'#F7F1E3',meta:'#EFE6D2'},
  night:{bg:'#0E1512',page:'#15201B',ink:'#E6EFE9',muted:'#A9BDB1',accent:'#7CC49C',hl:'#E2B33C',chrome:'#1B2822',meta:'#0E1512'} };

/* ---------- pure helpers (exported for tests) ---------- */
function sanitizeSvg(text,prefix){
  const doc=new DOMParser().parseFromString(String(text||''),'image/svg+xml'); const svg=doc.documentElement;
  if(!svg||svg.nodeName.toLowerCase()!=='svg'||doc.querySelector('parsererror')) return null;
  svg.querySelectorAll('script,foreignObject,iframe,image,use').forEach(n=>n.remove());
  const ids={};
  [svg,...svg.querySelectorAll('*')].forEach(el=>{ [...el.attributes].forEach(a=>{ const n=a.name.toLowerCase(), v=String(a.value||'');
      if(n.startsWith('on')) el.removeAttribute(a.name);
      else if((n==='href'||n==='xlink:href')&&/^\s*(javascript:|data:text\/html)/i.test(v)) el.removeAttribute(a.name); });
    if(el.id){ ids[el.id]=prefix+el.id; el.id=prefix+el.id; } });
  /* keep clip paths and gradients working once several pages share one document: every id gets this page's prefix */
  [svg,...svg.querySelectorAll('*')].forEach(el=>{ [...el.attributes].forEach(a=>{ const v=a.value; if(!v||v.indexOf('#')<0) return;
      const nv=v.replace(/url\(#([^)]+)\)/g,(m,id)=>ids[id]?`url(#${ids[id]})`:m).replace(/^#(.+)$/,(m,id)=>ids[id]?'#'+ids[id]:m); if(nv!==v) el.setAttribute(a.name,nv); }); });
  return svg; }
/* verse outlines for one page: rectangles in page fractions, one list per verse, in reading order */
function pageVerses(p,M){ if(!M||!M.mk||!M.mk[p-1]) return []; let before=0; for(let i=0;i<p-1;i++) before+=M.mk[i].length;
  return M.mk[p-1].map((m,i)=>{ let k=before+i; for(let s=0;s<114;s++){ const n=M.vpage[s].length; if(k<n) return {s:s+1,v:k+1,m}; k-=n; } return null; }).filter(Boolean); }
function regions(p,G,M){ const g=G&&G[p-1]; if(!g) return []; const vs=pageVerses(p,M);
  const y0=g[0], lh=g[1], per=Array.isArray(g[2]), nL=per?g[2].length:15;
  const ext=l=>per?g[2][Math.max(0,Math.min(nL-1,l))]:[g[2],g[3]];
  const lineOf=y=>Math.round((y-y0)/lh), R=per?.016:.02;
  let l0=0, x=ext(0)[1]; const out=[];
  vs.forEach((o,i)=>{ if(o.v===1&&p>2){ l0=(i===0?0:l0)+(o.s===9?1:2); x=ext(l0)[1]; }
    const el=lineOf(o.m[1]), ex=Math.max(ext(el)[0],o.m[0]-R), rects=[];
    for(let l=l0;l<=el;l++){ const e=ext(l); const right=l===l0?x:e[1], left=l===el?ex:e[0]; if(right-left>.002) rects.push([left,y0+(l-.5)*lh,right-left,lh]); }
    out.push({s:o.s,v:o.v,m:o.m,rects});
    const atEnd=o.m[0]-R-ext(el)[0]<.03; if(atEnd){ l0=el+1; x=ext(l0)[1]; } else { l0=el; x=o.m[0]-R; }
    if(i+1<vs.length&&vs[i+1].v===1){ l0=el+1; x=ext(l0)[1]; } });
  return out; }
/* the page that holds a verse's end marker, so a deep link always lands on a page that shows the verse */
let VP=null;
function versePage(s,v,M){ if(!M||!M.mk) return 1; if(!VP){ VP=[]; let k=0; const starts=[]; let c=0; for(let i=0;i<114;i++){ starts.push(c); c+=M.vpage[i].length; }
    VP.starts=starts; for(let p=0;p<604;p++) for(let j=0;j<M.mk[p].length;j++) VP[k++]=p+1; }
  const k=VP.starts[s-1]+(v-1); return VP[k]||1; }
const JUZ_PAGE=j=>j<=1?1:22+20*(j-2);
const pageJuz=p=>{ let j=1; for(let k=2;k<=30;k++) if(p>=JUZ_PAGE(k)) j=k; return j; };
function parseLink(h){ const m=String(h||'').replace(/^#?qt=/,''); let r;
  if((r=/^p(\d{1,3})$/i.exec(m))) return {page:Math.max(1,Math.min(604,+r[1]))};
  if((r=/^j(\d{1,2})$/i.exec(m))) return {juz:Math.max(1,Math.min(30,+r[1]))};
  if((r=/^(\d{1,3}):(\d{1,3})-(\d{1,3})(?:x(\d{1,2}))?$/.exec(m))) return {s:+r[1],v:+r[2],range:{s:+r[1],from:+r[2],to:+r[3],rep:r[4]?+r[4]:1}};
  if((r=/^(\d{1,3}):(\d{1,3})$/.exec(m))) return {s:+r[1],v:+r[2]};
  if((r=/^(\d{1,3})$/.exec(m))) return {s:+r[1],v:1};
  return null; }
function nextVerse(s,v,D){ const n=D[s-1][4].length; if(v<n) return [s,v+1]; if(s<114) return [s+1,1]; return null; }
function prevVerse(s,v,D){ if(v>1) return [s,v-1]; if(s>1) return [s-1,D[s-2][4].length]; return null; }

/* ---------- icons ---------- */
const I={ x:'<path d="M18 6 6 18M6 6l12 12"/>', play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>', pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
  prev:'<path d="M19 5 9 12l10 7z" fill="currentColor" stroke="none"/><path d="M6 5v14"/>', next:'<path d="m5 5 10 7-10 7z" fill="currentColor" stroke="none"/><path d="M18 5v14"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  bm:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', book:'<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>', mem:'<path d="M17 2.1 21 6l-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 21.9-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>' };
const ico=(k,fill)=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

const CSS=`
#qtsheet{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background:var(--t-bg);color:var(--t-ink);font-family:Inter,system-ui,sans-serif;font-size:15px;line-height:1.5}
#qtsheet *{box-sizing:border-box}
#qtsheet [hidden]{display:none!important}
#qtsheet .sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;padding:0;margin:-1px}
#qtsheet button,#qtsheet select{font:inherit;color:inherit}
#qtsheet :focus-visible{outline:3px solid var(--t-accent);outline-offset:2px}
#qtsheet .qtb{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;border-radius:22px;border:1px solid color-mix(in srgb,var(--t-ink) 22%,transparent);background:var(--t-chrome);cursor:pointer}
#qtsheet .qtb[aria-pressed=true]{background:var(--t-accent);color:var(--t-page);border-color:var(--t-accent)}
#qtsheet .qts{min-height:44px;padding:0 8px;border-radius:14px;border:1px solid color-mix(in srgb,var(--t-ink) 25%,transparent);background:var(--t-chrome);max-width:100%}
#qtsheet header{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:calc(6px + env(safe-area-inset-top)) 10px 6px;background:var(--t-chrome);border-bottom:1px solid color-mix(in srgb,var(--t-ink) 12%,transparent);position:relative;z-index:6}
#qtsheet header h2{margin:0 6px 0 0;font-size:17px;font-weight:800;color:var(--t-accent);white-space:nowrap}
#qtsheet header h2 small{display:block;font-size:11.5px;font-weight:500;color:var(--t-muted)}
#qtsheet .qtctl{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 320px;justify-content:flex-end}
#qtsheet .qtctl .qts{flex:1 1 92px}
#qtsheet main{position:relative;flex:1 1 auto;min-height:0;overflow:hidden}
#qtsheet .qthost{position:absolute;inset:0;overflow:hidden;touch-action:none;outline:none}
#qtsheet .qtstage{position:absolute;transform-origin:50% 50%;background:var(--t-page);border-radius:6px;box-shadow:0 6px 24px color-mix(in srgb,#000 18%,transparent)}
#qtsheet .qtstage>svg{display:block;width:100%;height:100%;user-select:none;-webkit-user-select:none}
#qtsheet .qtstage[data-night] .qtart{filter:invert(1) hue-rotate(180deg) brightness(1.05)}
#qtsheet .qtv rect{fill:var(--t-accent);fill-opacity:0;pointer-events:all;cursor:pointer;transition:fill-opacity .15s}
@media (hover:hover){#qtsheet .qtv:hover rect{fill-opacity:.08}}
#qtsheet .qtv.qt-target rect{fill-opacity:.06}
#qtsheet .qtv.qt-sel rect{fill-opacity:.12;stroke:var(--t-accent);stroke-width:.7;stroke-opacity:.7}
#qtsheet .qtv.qt-playing rect{fill:var(--t-hl);fill-opacity:.3}
#qtsheet .qtart path{pointer-events:none}
#qtsheet .qtskel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:min(86%,calc(100vw * 550 / 345));aspect-ratio:345/550;border-radius:8px;background:linear-gradient(90deg,color-mix(in srgb,var(--t-page) 80%,var(--t-bg)),var(--t-page),color-mix(in srgb,var(--t-page) 80%,var(--t-bg)));display:flex;align-items:center;justify-content:center;color:var(--t-muted)}
#qtsheet .qterr{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:min(90%,340px);padding:18px;border-radius:16px;background:var(--t-chrome);text-align:center}
#qtsheet .qtchip{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:4px;padding:4px 6px 4px 12px;border-radius:26px;background:var(--t-chrome);box-shadow:0 6px 18px color-mix(in srgb,#000 22%,transparent);max-width:calc(100% - 16px)}
#qtsheet .qtchip b{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-inline-end:4px}
#qtsheet .qtpill{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:2px;padding:4px;border-radius:28px;background:var(--t-chrome);box-shadow:0 6px 18px color-mix(in srgb,#000 22%,transparent);max-width:calc(100% - 12px);overflow-x:auto;scrollbar-width:none}
#qtsheet .qtpill .qtb{border:0;background:transparent}
#qtsheet .qtpill .qtpg{font-variant-numeric:tabular-nums;font-size:13.5px;min-width:72px}
#qtsheet .qtpill i{width:1px;height:24px;background:color-mix(in srgb,var(--t-ink) 25%,transparent);margin:0 4px;flex:0 0 1px}
#qtsheet .qttf{position:absolute;left:50%;transform:translateX(-50%);top:62px;z-index:5;width:min(94%,640px);max-height:52%;overflow:auto;padding:14px 16px;border-radius:16px;background:var(--t-chrome);box-shadow:0 8px 26px color-mix(in srgb,#000 25%,transparent)}
#qtsheet .qttf h3{margin:0 0 6px;font-size:15px}
#qtsheet .qttf p{margin:0;white-space:pre-line;font-size:15.5px;line-height:1.75}
#qtsheet footer.qtplayer{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;padding:6px 8px calc(6px + env(safe-area-inset-bottom));background:var(--t-chrome);border-top:1px solid color-mix(in srgb,var(--t-ink) 12%,transparent);position:relative;z-index:6}
#qtsheet footer .qts{flex:0 1 auto;min-width:0}
#qtsheet .qtnow{flex-basis:100%;text-align:center;font-size:12.5px;color:var(--t-muted);min-height:18px}
#qtsheet .qtsrc{flex-basis:100%;text-align:center;font-size:10.5px;color:var(--t-muted);margin:0}
#qtsheet .qtlist{position:absolute;inset:0;overflow:auto;padding:12px 12px 80px}
#qtsheet .qtcard{max-width:820px;margin:0 auto 10px;padding:12px 14px;border-radius:16px;background:var(--t-page);border:1px solid color-mix(in srgb,var(--t-ink) 12%,transparent)}
#qtsheet .qtcard.qt-playing{border-color:var(--t-hl);box-shadow:0 0 0 2px var(--t-hl)}
#qtsheet .qtcard.qt-target{border-color:var(--t-accent)}
#qtsheet .qtcard .qtar{font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Amiri Quran Local',Amiri,serif;font-size:27px;line-height:2.1;direction:rtl;text-align:right;margin:0}
#qtsheet .qtcard .qten{margin:6px 0 0;color:var(--t-muted);font-size:15px}
#qtsheet .qtcard .qtacts{display:flex;gap:4px;margin-top:6px;flex-wrap:wrap}
#qtsheet .qtflow{-webkit-text-stroke:var(--qstroke,.2px) currentColor;max-width:860px;margin:0 auto;padding:18px 16px;background:var(--t-page);border-radius:12px;font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Amiri Quran Local',Amiri,serif;font-size:28px;line-height:2.25;direction:rtl;text-align:justify;text-align-last:center}
#qtsheet .qtflow span[data-k]{cursor:pointer;border-radius:6px}
#qtsheet .qtflow span.qt-playing{background:color-mix(in srgb,var(--t-hl) 35%,transparent)}
#qtsheet .qtflow span.qt-sel,#qtsheet .qtflow span.qt-target{background:color-mix(in srgb,var(--t-accent) 14%,transparent)}
#qtsheet .qtmark{font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Amiri Quran Local',Amiri,serif;color:var(--t-accent)}
#qtsheet .qtdlg{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,#000 35%,transparent)}
#qtsheet .qtdlg>div{width:min(92%,380px);padding:18px;border-radius:18px;background:var(--t-chrome);display:grid;gap:10px}
#qtsheet .qtdlg label{display:grid;gap:4px;font-size:13.5px}
#qtsheet .qttoast{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);z-index:9;padding:8px 14px;border-radius:18px;background:var(--t-ink);color:var(--t-page);font-size:13.5px;pointer-events:none;opacity:0;transition:opacity .2s;max-width:90%;text-align:center}
#qtsheet .qttoast.on{opacity:1}
#qtsheet .qtpill .qtpg{white-space:nowrap}
@media (max-width:560px){ #qtsheet header{padding-bottom:4px} #qtsheet header h2 small{display:none}
  #qtsheet .qtctl,#qtsheet footer.qtplayer{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  #qtsheet .qtctl{flex-basis:100%} #qtsheet .qtctl .qts,#qtsheet footer .qts{flex:0 0 auto;max-width:none}
  #qtsheet footer.qtplayer{flex-wrap:wrap;row-gap:4px} #qtsheet footer .qtrow{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;width:100%}
  #qtsheet .qtsrc{font-size:9.5px;line-height:1.3} #qtsheet .qtpill .qtpg{min-width:0;padding:0 6px}
  #qtsheet .qtcard .qtar{font-size:24px} #qtsheet .qtflow{font-size:24px} }
@media (min-width:561px){ #qtsheet footer .qtrow{display:contents} }
@media (prefers-reduced-motion:reduce){ #qtsheet *{transition:none!important;animation:none!important;scroll-behavior:auto!important} }
`;

let OPEN=null;
function open(ctx,at){
  if(OPEN) OPEN.close();
  L=STR[ctx.lang]?ctx.lang:'en';
  if(!document.getElementById('qtcss')){ const st=document.createElement('style'); st.id='qtcss'; st.textContent=CSS; document.head.appendChild(st); }
  const LS=ctx.LS, store=Object.assign({page:1,layout:'page',paper:'sage',rep:1,speed:1,last:null,reciter:null},LS.get('qtay',{})||{});
  const save=()=>LS.set('qtay',store);
  const reciters=ctx.reciters||[]; if(!store.reciter||!reciters.some(r=>r[0]===store.reciter)) store.reciter=ctx.reciter||(reciters[0]&&reciters[0][0]);
  const meta=document.querySelector('meta[name="theme-color"]'), metaWas=meta?meta.getAttribute('content'):null;
  const root=document.createElement('div'); root.id='qtsheet'; root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label',T('title'));
  root.dir=ctx.rtl?'rtl':'ltr'; root.lang=L;
  const st={ D:null, M:null, G:null, page:Math.max(1,Math.min(604,store.page||1)), verses:[], sel:null, target:null, z:1, ox:0, oy:0, fit:1, box:[0,0,PAGE_W,PAGE_H], loadSeq:0, tf:null, dlg:null, range:null, loop:'off', svgCache:new Map() };
  const A={ el:new Audio(), cur:null, playing:false, rep:0, sleepT:0, sleepEnd:0 }; A.el.preload='auto';
  root.innerHTML=`
  <header>
    <button type="button" data-x class="qtb" aria-label="${esc(T('close'))}" title="${esc(T('close'))}">${ico('x')}</button>
    <h2 id="qt-title">${esc(T('title'))}<small>${esc(T('tag'))}</small></h2>
    <div class="qtctl">
      <select class="qts" data-c="layout" aria-label="${esc(T('layout'))}">${['page','cards','arabic'].map(k=>`<option value="${k}">${esc(T('l_'+k))}</option>`).join('')}</select>
      <select class="qts" data-c="juz" aria-label="${esc(T('juz'))}">${Array.from({length:30},(_,i)=>`<option value="${i+1}">${esc(T('juzN',{n:num(i+1)}))}</option>`).join('')}</select>
      <select class="qts" data-c="surah" aria-label="${esc(T('surah'))}"></select>
      <select class="qts" data-c="pageSel" aria-label="${esc(T('go'))}">${Array.from({length:604},(_,i)=>`<option value="${i+1}">${esc(T('page',{p:num(i+1)}))}</option>`).join('')}</select>
      <select class="qts" data-c="paper" aria-label="${esc(T('paper'))}">${Object.keys(PAPERS).map(k=>`<option value="${k}">${esc(T('p_'+k))}</option>`).join('')}</select>
    </div>
  </header>
  <main>
    <div class="qthost" data-host tabindex="0" aria-label="${esc(T('hint'))}"></div>
    <div class="qtlist" data-list hidden></div>
    <div class="qtchip" data-chip role="toolbar" aria-label="${esc(T('chip'))}" hidden>
      <button type="button" class="sr" data-back tabindex="-1">${esc(T('close'))}</button>
      <b data-chipl></b>
      <button type="button" class="qtb" data-a="cplay" aria-label="${esc(T('play'))}" title="${esc(T('play'))}">${ico('play')}</button>
      <button type="button" class="qtb" data-a="bm" aria-pressed="false" aria-label="${esc(T('bm'))}" title="${esc(T('bm'))}">${ico('bm')}</button>
      <button type="button" class="qtb" data-a="tf" aria-label="${esc(T('tafsir'))}" title="${esc(T('tafsir'))}">${ico('book')}</button>
      <button type="button" class="qtb" data-a="share" aria-label="${esc(T('share'))}" title="${esc(T('share'))}">${ico('share')}</button>
      <button type="button" class="qtb" data-a="unsel" aria-label="${esc(T('close'))}" title="${esc(T('close'))}">${ico('x')}</button>
    </div>
    <section class="qttf" data-tf role="region" aria-live="polite" hidden></section>
    <nav class="qtpill" data-pill aria-label="${esc(T('pageOf',{p:''}))}">
      <button type="button" class="qtb" data-a="nextP" aria-label="${esc(T('nextPage'))}" title="${esc(T('nextPage'))}">${ico(ctx.rtl?'right':'left')}</button>
      <span class="qtb qtpg" data-pg aria-live="polite"></span>
      <button type="button" class="qtb" data-a="prevP" aria-label="${esc(T('prevPage'))}" title="${esc(T('prevPage'))}">${ico(ctx.rtl?'left':'right')}</button>
      <i aria-hidden="true"></i>
      <button type="button" class="qtb" data-a="zout" aria-label="${esc(T('zoomOut'))}" title="${esc(T('zoomOut'))}">${ico('minus')}</button>
      <button type="button" class="qtb" data-a="zfit" data-zp></button>
      <button type="button" class="qtb" data-a="zin" aria-label="${esc(T('zoomIn'))}" title="${esc(T('zoomIn'))}">${ico('plus')}</button>
      <button type="button" class="qtb" data-a="zreset" aria-label="${esc(T('reset'))}" title="${esc(T('reset'))}" hidden>${ico('reset')}</button>
    </nav>
    <div class="qttoast" data-toast role="status" aria-live="polite"></div>
  </main>
  <footer class="qtplayer" role="toolbar" aria-label="${esc(T('play'))}">
    <div class="qtnow" data-now aria-live="polite"></div>
    <div class="qtrow">
    <button type="button" class="qtb" data-a="prevA" aria-label="${esc(T('prevA'))}" title="${esc(T('prevA'))}">${ico(ctx.rtl?'next':'prev')}</button>
    <button type="button" class="qtb" data-a="pp" aria-label="${esc(T('play'))}" title="${esc(T('play'))}">${ico('play')}</button>
    <button type="button" class="qtb" data-a="nextA" aria-label="${esc(T('nextA'))}" title="${esc(T('nextA'))}">${ico(ctx.rtl?'prev':'next')}</button>
    <select class="qts" data-c="rep" aria-label="${esc(T('rep'))}" title="${esc(T('rep'))}">${REPS.map(n=>`<option value="${n}">${esc(T('repN',{n:num(n)}))}</option>`).join('')}</select>
    <select class="qts" data-c="speed" aria-label="${esc(T('speed'))}" title="${esc(T('speed'))}">${SPEEDS.map(n=>`<option value="${n}">${esc(T('spN',{n:num(n)}))}</option>`).join('')}</select>
    <select class="qts" data-c="sleep" aria-label="${esc(T('sleep'))}" title="${esc(T('sleep'))}">${SLEEPS.map(n=>`<option value="${n}">${esc(n?T('min',{n:num(n)}):T('sleep')+': '+T('off'))}</option>`).join('')}</select>
    <select class="qts" data-c="loop" aria-label="${esc(T('loop'))}" title="${esc(T('loop'))}"><option value="off">${esc(T('loopOff'))}</option><option value="page">${esc(T('loopPage'))}</option><option value="range">${esc(T('loopRange'))}</option></select>
    <button type="button" class="qtb" data-a="mem" aria-label="${esc(T('mem'))}" title="${esc(T('mem'))}">${ico('mem')}</button>
    <select class="qts" data-c="reciter" aria-label="${esc(T('reciter'))}" title="${esc(T('reciter'))}">${reciters.map(r=>`<option value="${esc(r[0])}">${esc(L==='ar'&&r[2]?r[2]:r[1])}</option>`).join('')}</select>
    </div>
    <p class="qtsrc">${esc(T('src'))}</p>
  </footer>`;
  document.body.appendChild(root);
  const $=s=>root.querySelector(s), host=$('[data-host]'), list=$('[data-list]'), chip=$('[data-chip]'), tfBox=$('[data-tf]'), pill=$('[data-pill]');
  const C=k=>root.querySelector(`[data-c="${k}"]`);
  let tT=0; function toast(m){ const t=$('[data-toast]'); t.textContent=m; t.classList.add('on'); clearTimeout(tT); tT=setTimeout(()=>{ t.classList.remove('on'); t.textContent=''; },2600); }
  const sname=s=>{ const d=st.D&&st.D[s-1]; return d?(L==='ar'||L==='ur'?d[0]:d[1]):String(s); };
  const ref=(s,v)=>num(s)+':'+num(v);
  const key=(s,v)=>s+':'+v;

  function applyPaper(){ const P=PAPERS[store.paper]||PAPERS.sage; root.style.setProperty('--t-bg',P.bg); root.style.setProperty('--t-page',P.page); root.style.setProperty('--t-ink',P.ink); root.style.setProperty('--t-muted',P.muted);
    root.style.setProperty('--t-accent',P.accent); root.style.setProperty('--t-hl',P.hl); root.style.setProperty('--t-chrome',P.chrome); if(meta) meta.setAttribute('content',P.meta);
    const sg=host.querySelector('.qtstage'); if(sg) sg.toggleAttribute('data-night',store.paper==='night'); }

  /* ---------- page view: load, sanitise, outline verses ---------- */
  function boxFor(p){ if(p>2) return [0,0,PAGE_W,PAGE_H]; const g=st.G[p-1]; const xs=g[2]; const x0=Math.min(...xs.map(e=>e[0]))-.05, x1=Math.max(...xs.map(e=>e[1]))+.05, y0=.225, y1=g[0]+(xs.length-.5)*g[1]+.03;
    return [x0*PAGE_W,y0*PAGE_H,(x1-x0)*PAGE_W,(y1-y0)*PAGE_H]; }
  function getSvg(p){ if(st.svgCache.has(p)) return st.svgCache.get(p); const pr=ctx.pageSvg(p).then(t=>{ const svg=sanitizeSvg(t,'qtp'+p+'-'); if(!svg) throw new Error('svg'); return svg; }).catch(e=>{ st.svgCache.delete(p); throw e; });
    st.svgCache.set(p,pr); while(st.svgCache.size>6) st.svgCache.delete(st.svgCache.keys().next().value); return pr; }
  function renderPage(){ const p=st.page, seq=++st.loadSeq; st.verses=regions(p,st.G,st.M);
    host.innerHTML=`<div class="qtskel" role="status">${esc(T('loading'))}</div>`;
    getSvg(p).then(svgEl=>{ if(seq!==st.loadSeq||!OPEN) return;
      const art=svgEl.cloneNode(true); const b=st.box=boxFor(p);
      const NS='http://www.w3.org/2000/svg', outer=document.createElementNS(NS,'svg');
      outer.setAttribute('viewBox',b.join(' ')); outer.setAttribute('preserveAspectRatio','xMidYMid meet'); outer.setAttribute('role','img'); outer.setAttribute('aria-label',T('mushafImg',{p:num(p)}));
      art.removeAttribute('width'); art.removeAttribute('height'); art.setAttribute('x','0'); art.setAttribute('y','0'); art.setAttribute('width',PAGE_W); art.setAttribute('height',PAGE_H);
      art.setAttribute('viewBox',`0 0 ${PAGE_W} ${PAGE_H}`); art.setAttribute('class','qtart'); art.setAttribute('aria-hidden','true'); art.style.display='block';
      outer.appendChild(art);
      const lay=document.createElementNS(NS,'g'); lay.setAttribute('class','qtlay');
      st.verses.forEach(o=>{ const g=document.createElementNS(NS,'g'); g.setAttribute('class','qtv'); g.setAttribute('data-k',key(o.s,o.v)); g.setAttribute('role','button'); g.setAttribute('tabindex','-1');
        g.setAttribute('aria-label',T('verseAt',{s:sname(o.s),r:ref(o.s,o.v)}));
        o.rects.forEach(r=>{ const e=document.createElementNS(NS,'rect'); e.setAttribute('x',(r[0]*PAGE_W).toFixed(2)); e.setAttribute('y',(r[1]*PAGE_H).toFixed(2)); e.setAttribute('width',(r[2]*PAGE_W).toFixed(2)); e.setAttribute('height',(r[3]*PAGE_H).toFixed(2)); e.setAttribute('rx','3'); g.appendChild(e); });
        lay.appendChild(g); });
      outer.appendChild(lay);
      const stage=document.createElement('div'); stage.className='qtstage'; stage.appendChild(outer); stage.toggleAttribute('data-night',store.paper==='night');
      host.innerHTML=''; host.appendChild(stage); st.z=1; st.ox=0; st.oy=0; layout(); paint();
      if(p<604) getSvg(p+1).catch(()=>{});
    }).catch(()=>{ if(seq!==st.loadSeq) return; host.innerHTML=`<div class="qterr" role="alert"><p>${esc(T('err'))}</p><button type="button" class="qtb" data-a="retry">${esc(T('retry'))}</button></div>`; }); }

  /* ---------- stage maths: fit, zoom about a point, clamp ---------- */
  function layout(){ const sg=host.querySelector('.qtstage'); if(!sg) return; const w=host.clientWidth, h=host.clientHeight, b=st.box;
    st.fit=Math.max(.05,Math.min((w-12)/b[2],(h-12)/b[3])); const sw=b[2]*st.fit, sh=b[3]*st.fit;
    sg.style.width=sw+'px'; sg.style.height=sh+'px'; sg.style.left=(w-sw)/2+'px'; sg.style.top=(h-sh)/2+'px'; clamp(); applyZ(); }
  function clamp(){ const sg=host.querySelector('.qtstage'); if(!sg) return; const sw=parseFloat(sg.style.width)||0, sh=parseFloat(sg.style.height)||0;
    st.z=Math.max(1,Math.min(ZMAX,st.z)); const mx=sw*(st.z-1)/2, my=sh*(st.z-1)/2; st.ox=Math.max(-mx,Math.min(mx,st.ox)); st.oy=Math.max(-my,Math.min(my,st.oy)); }
  function applyZ(){ const sg=host.querySelector('.qtstage'); if(sg) sg.style.transform=`translate(${st.ox}px,${st.oy}px) scale(${st.z})`;
    const zp=$('[data-zp]'), pct=Math.round(st.z*100); zp.textContent=num(pct)+'%'; zp.setAttribute('aria-label',T('fit',{z:num(pct)})); zp.title=T('fit',{z:num(pct)});
    $('[data-a="zreset"]').hidden=st.z<=1.001; $('[data-a="zout"]').disabled=st.z<=1.001; $('[data-a="zin"]').disabled=st.z>=ZMAX-.001; }
  /* zoom by factor f about client point (cx,cy): keep that point of the page under the finger */
  function zoomAt(f,cx,cy){ const sg=host.querySelector('.qtstage'); if(!sg) return; const hr=host.getBoundingClientRect();
    const sw=parseFloat(sg.style.width), sh=parseFloat(sg.style.height), ccx=hr.left+parseFloat(sg.style.left)+sw/2, ccy=hr.top+parseFloat(sg.style.top)+sh/2;
    if(cx==null){ cx=ccx+st.ox; cy=ccy+st.oy; }
    const z0=st.z, z1=Math.max(1,Math.min(ZMAX,z0*f)); if(z1===z0) return;
    const px=(cx-ccx-st.ox)/z0, py=(cy-ccy-st.oy)/z0; st.z=z1; st.ox=cx-ccx-px*z1; st.oy=cy-ccy-py*z1; clamp(); applyZ(); }
  function fitPage(){ st.z=1; st.ox=0; st.oy=0; clamp(); applyZ(); }

  /* ---------- gestures: tap a verse, pan when zoomed, pinch, swipe at 1x ---------- */
  const pts=new Map(); let g=null;
  host.addEventListener('pointerdown',e=>{ if(e.button>0) return; try{ host.setPointerCapture(e.pointerId); }catch(_){} pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){ const [a,b]=[...pts.values()]; g={pinch:true,d0:Math.hypot(a.x-b.x,a.y-b.y)||1,z0:st.z,moved:true}; }
    else if(pts.size===1) g={pinch:false,sx:e.clientX,sy:e.clientY,ox0:st.ox,oy0:st.oy,t:Date.now(),moved:false,target:e.target}; });
  host.addEventListener('pointermove',e=>{ if(!pts.has(e.pointerId)||!g) return; pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(g.pinch&&pts.size>=2){ const [a,b]=[...pts.values()], d=Math.hypot(a.x-b.x,a.y-b.y), mx=(a.x+b.x)/2, my=(a.y+b.y)/2; const want=Math.max(1,Math.min(ZMAX,g.z0*d/g.d0)); zoomAt(want/st.z,mx,my); return; }
    const dx=e.clientX-g.sx, dy=e.clientY-g.sy; if(Math.abs(dx)+Math.abs(dy)>8) g.moved=true;
    if(g.moved&&st.z>1.001){ st.ox=g.ox0+dx; st.oy=g.oy0+dy; clamp(); applyZ(); } });
  const up=e=>{ if(!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if(!g) return;
    if(g.pinch){ if(pts.size===0){ if(st.z<1.04) fitPage(); g=null; } return; }
    const dx=e.clientX-g.sx, dy=e.clientY-g.sy, dt=Date.now()-g.t;
    if(g.moved){ if(st.z<=1.001&&Math.abs(dx)>60&&Math.abs(dy)<60&&dt<1500) turn(dx<0?1:-1); g=null; return; }
    const t=document.elementFromPoint(e.clientX,e.clientY)||g.target, v=t&&t.closest&&t.closest('.qtv'); g=null;
    if(v&&host.contains(v)){ const [s,a]=v.getAttribute('data-k').split(':').map(Number); tapVerse(s,a); } };
  host.addEventListener('pointerup',up); host.addEventListener('pointercancel',e=>{ pts.delete(e.pointerId); g=null; });
  host.addEventListener('wheel',e=>{ if(!host.querySelector('.qtstage')) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY); },{passive:false});
  host.addEventListener('keydown',e=>{ if(e.altKey||e.ctrlKey||e.metaKey) return; const k=e.key;
    if(k==='ArrowLeft'||k==='ArrowRight'){ e.preventDefault(); const nextKey=ctx.rtl?'ArrowRight':'ArrowLeft'; turn(k===nextKey?1:-1); }
    else if(k==='+'||k==='='){ e.preventDefault(); zoomAt(1.25); } else if(k==='-'||k==='_'){ e.preventDefault(); zoomAt(.8); } else if(k==='0'){ e.preventDefault(); fitPage(); }
    else if(k===' '||k==='Enter'){ e.preventDefault(); togglePlay(); }
    else if(k==='ArrowDown'||k==='ArrowUp'){ if(st.z>1.001){ e.preventDefault(); st.oy+=k==='ArrowDown'?-60:60; clamp(); applyZ(); } } });
  const ro=new ResizeObserver(()=>{ if(store.layout==='page') layout(); }); ro.observe(host);

  /* ---------- painting state ---------- */
  function paint(){ const play=A.cur&&A.playing?key(A.cur[0],A.cur[1]):null, sel=st.sel?key(st.sel[0],st.sel[1]):null, tg=st.target?key(st.target[0],st.target[1]):null;
    root.querySelectorAll('[data-k]').forEach(el=>{ const k=el.getAttribute('data-k'); el.classList.toggle('qt-playing',k===play); el.classList.toggle('qt-sel',k===sel&&k!==play); el.classList.toggle('qt-target',k===tg&&k!==sel&&k!==play); });
    $('[data-pg]').textContent=T('pageOf',{p:num(st.page)}); C('pageSel').value=String(st.page); C('juz').value=String(pageJuz(st.page));
    const vs=st.verses; if(vs.length) C('surah').value=String(vs[0].s);
    $('[data-a="prevP"]').disabled=st.page<=1; $('[data-a="nextP"]').disabled=st.page>=604;
    const pp=$('[data-a="pp"]'); pp.innerHTML=ico(A.playing?'pause':'play'); pp.setAttribute('aria-label',T(A.playing?'pause':'play')); pp.title=T(A.playing?'pause':'play');
    const now=$('[data-now]'); let line=A.cur?T('verseAt',{s:sname(A.cur[0]),r:ref(A.cur[0],A.cur[1])}):'';
    if(st.loop==='range'&&st.range) line=(line?line+' · ':'')+T('memOn',{s:sname(st.range.s),a:num(st.range.from),b:num(st.range.to),n:num(store.rep)});
    if(A.sleepEnd) line=(line?line+' · ':'')+T('sleepT',{n:num(Math.max(1,Math.ceil((A.sleepEnd-Date.now())/60000)))});
    now.textContent=line;
    if(st.sel){ chip.hidden=false; $('[data-chipl]').textContent=T('verseAt',{s:sname(st.sel[0]),r:ref(st.sel[0],st.sel[1])}); const f=ctx.isFav(st.sel[0],st.sel[1]); const bb=$('[data-a="bm"]'); bb.setAttribute('aria-pressed',String(!!f)); bb.innerHTML=ico('bm',f); bb.setAttribute('aria-label',T(f?'bmOn':'bm')); bb.title=T(f?'bmOn':'bm');
      const cp=$('[data-a="cplay"]'), cpl=A.playing&&A.cur&&A.cur[0]===st.sel[0]&&A.cur[1]===st.sel[1]; cp.innerHTML=ico(cpl?'pause':'play'); cp.setAttribute('aria-label',T(cpl?'pause':'play')); cp.title=T(cpl?'pause':'play'); }
    else chip.hidden=true; }

  /* ---------- layouts ---------- */
  function renderLayout(){ const pageMode=store.layout==='page'; host.hidden=!pageMode; list.hidden=pageMode; pill.querySelectorAll('[data-a^="z"],i').forEach(b=>b.style.display=pageMode?'':'none');
    C('layout').value=store.layout;
    if(pageMode){ renderPage(); return; }
    st.loadSeq++; st.verses=regions(st.page,st.G,st.M); const D=st.D;
    if(store.layout==='cards') list.innerHTML=st.verses.map(o=>{ const d=D[o.s-1][4][o.v-1]; return `<article class="qtcard" data-k="${key(o.s,o.v)}" id="qt-ayah-${o.s}-${o.v}" aria-label="${esc(T('verseAt',{s:sname(o.s),r:ref(o.s,o.v)}))}">
        <p class="qtar" lang="ar">${esc(d[0])} <span class="qtmark">﴾${toAr(o.v)}﴿</span></p>${L==='ar'?'':`<p class="qten">${esc(d[1])}</p>`}
        <div class="qtacts"><button type="button" class="qtb" data-va="play" aria-label="${esc(T('play'))} ${esc(ref(o.s,o.v))}">${ico('play')}</button><button type="button" class="qtb" data-va="tf" aria-label="${esc(T('tafsir'))} ${esc(ref(o.s,o.v))}">${ico('book')}</button><button type="button" class="qtb" data-va="share" aria-label="${esc(T('share'))} ${esc(ref(o.s,o.v))}">${ico('share')}</button><button type="button" class="qtb" data-va="bm" aria-pressed="${ctx.isFav(o.s,o.v)?'true':'false'}" aria-label="${esc(T('bm'))} ${esc(ref(o.s,o.v))}">${ico('bm',ctx.isFav(o.s,o.v))}</button></div></article>`; }).join('');
    else list.innerHTML=`<div class="qtflow" lang="ar">${st.verses.map(o=>`<span data-k="${key(o.s,o.v)}" id="qt-ayah-${o.s}-${o.v}" role="button" tabindex="0" aria-label="${esc(T('verseBtn',{r:ref(o.s,o.v)}))}">${esc(D[o.s-1][4][o.v-1][0])} <span class="qtmark" aria-hidden="true">﴾${toAr(o.v)}﴿</span></span> `).join('')}</div>`;
    list.scrollTop=0; paint(); }
  list.addEventListener('click',e=>{ const b=e.target.closest('[data-va]'), it=e.target.closest('[data-k]'); if(!it) return; const [s,v]=it.getAttribute('data-k').split(':').map(Number);
    if(b){ const a=b.getAttribute('data-va'); st.sel=[s,v]; if(a==='play') playAt(s,v,true); else if(a==='tf') showTafsir(s,v); else if(a==='share') share(s,v); else if(a==='bm'){ ctx.toggleFav(s,v); renderLayout(); } paint(); return; }
    if(store.layout==='arabic'){ const sel=getSelection&&getSelection(); if(sel&&String(sel).trim()) return; tapVerse(s,v); } });
  list.addEventListener('keydown',e=>{ const it=e.target.closest&&e.target.closest('.qtflow [data-k]'); if(it&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); const [s,v]=it.getAttribute('data-k').split(':').map(Number); tapVerse(s,v); } });
  function scrollToVerse(s,v){ if(store.layout==='page') return; const el=list.querySelector(`[data-k="${key(s,v)}"]`); if(el) el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }

  /* ---------- navigation ---------- */
  function goPage(p,keepSel){ p=Math.max(1,Math.min(604,p|0)); if(p===st.page&&!keepSel){ return; } st.page=p; store.page=p; save(); if(!keepSel){ st.sel=null; hideTafsir(); } renderLayout(); }
  function turn(d){ const p=st.page+d; if(p<1||p>604) return; goPage(p); }
  function goVerse(s,v,opts){ const p=versePage(s,v,st.M); st.target=[s,v]; if(p!==st.page){ st.page=p; store.page=p; save(); renderLayout(); } else paint(); if(opts&&opts.select) st.sel=[s,v]; paint(); scrollToVerse(s,v); }

  /* ---------- audio: tap to play, repeat, loop, follow onto the next page ---------- */
  function tapVerse(s,v){ st.sel=[s,v]; st.target=null; hideTafsir(); playAt(s,v,true); }
  function playAt(s,v,fresh){ if(fresh) A.rep=0; A.cur=[s,v]; store.last=[s,v]; save(); const p=versePage(s,v,st.M);
    if(p!==st.page){ st.page=p; store.page=p; save(); renderLayout(); }
    A.el.playbackRate=store.speed||1; paint(); scrollToVerse(s,v);
    return Promise.resolve(ctx.ayahAudio(A.el,store.reciter,s,v)).then(()=>{ A.el.playbackRate=store.speed||1; return A.el.play(); }).then(()=>{ A.playing=true; paint(); })
      .catch(err=>{ if(err&&err.name==='AbortError') return; A.playing=false; paint(); toast(T('audioErr')); }); }
  function togglePlay(){ if(A.playing){ A.el.pause(); A.playing=false; paint(); return; } if(A.cur&&A.el.getAttribute('src')&&A.el.currentTime>0&&!A.el.ended){ A.el.play().then(()=>{ A.playing=true; paint(); }).catch(()=>{}); return; }
    const s=st.sel||A.cur||(st.verses[0]?[st.verses[0].s,st.verses[0].v]:[1,1]); playAt(s[0],s[1],true); }
  function step(d){ const c=A.cur||st.sel||(st.verses[0]?[st.verses[0].s,st.verses[0].v]:[1,1]); const n=d>0?nextVerse(c[0],c[1],st.D):prevVerse(c[0],c[1],st.D); if(!n) return; st.sel=n; playAt(n[0],n[1],true); }
  function afterEnd(){ if(!A.cur) return; const [s,v]=A.cur; A.rep++;
    if(A.rep<(store.rep||1)) return playAt(s,v,false);
    A.rep=0; let n=nextVerse(s,v,st.D);
    if(st.loop==='range'&&st.range){ const R=st.range; if(!n||n[0]!==R.s||n[1]>R.to||n[1]<R.from) n=[R.s,R.from]; }
    else if(st.loop==='page'){ const vs=regions(versePage(s,v,st.M),st.G,st.M); const last=vs[vs.length-1]; if(last&&last.s===s&&last.v===v) n=[vs[0].s,vs[0].v]; }
    if(!n){ A.playing=false; paint(); return; } playAt(n[0],n[1],false); }
  A.el.addEventListener('ended',afterEnd);
  A.el.addEventListener('pause',()=>{ if(A.el.ended) return; if(A.playing&&A.el.paused){ A.playing=false; paint(); } });
  A.el.addEventListener('error',()=>{ if(!A.el.getAttribute('src')) return; A.playing=false; paint(); toast(T('audioErr')); });
  function setSleep(min){ clearTimeout(A.sleepT); A.sleepEnd=0; if(min>0){ A.sleepEnd=Date.now()+min*60000; A.sleepT=setTimeout(()=>{ A.sleepEnd=0; A.el.pause(); A.playing=false; C('sleep').value='0'; paint(); toast(T('sleepDone')); },min*60000); toast(T('sleepT',{n:num(min)})); } paint(); }
  function setRange(R){ const D=st.D, n=D[R.s-1][4].length; R.from=Math.max(1,Math.min(n,R.from)); R.to=Math.max(R.from,Math.min(n,R.to)); R.rep=REPS.includes(R.rep)?R.rep:1;
    st.range=R; st.loop='range'; store.rep=R.rep; save(); C('loop').value='range'; C('rep').value=String(R.rep); paint(); }

  /* ---------- chip actions ---------- */
  function hideTafsir(){ tfBox.hidden=true; tfBox.innerHTML=''; st.tf=null; }
  function showTafsir(s,v){ st.tf=[s,v]; tfBox.hidden=false; const k=L==='ar'?'muyassar':'mukhtasar_en';
    tfBox.innerHTML=`<button type="button" class="sr" data-back tabindex="-1">${esc(T('close'))}</button><h3>${esc(T('tfT',{r:T('verseAt',{s:sname(s),r:ref(s,v)})}))}</h3><p>${esc(T('tfLoad'))}</p>`;
    Promise.resolve(ctx.loadTafsir(k)).then(tf=>{ if(!st.tf||st.tf[0]!==s||st.tf[1]!==v) return; const t=tf&&tf[s-1]&&tf[s-1][v-1]; tfBox.querySelector('p').textContent=t||T('tfNone'); tfBox.querySelector('p').dir=k==='muyassar'?'rtl':'ltr'; })
      .catch(()=>{ if(st.tf) tfBox.querySelector('p').textContent=T('tfErr'); }); }
  function linkFor(s,v){ return location.origin+location.pathname+'#qt='+s+':'+v; }
  function share(s,v){ if(window.ATHAR_SHARE){ window.ATHAR_SHARE.ayah(s,v,false); return; } const d=st.D[s-1][4][v-1], text=`${d[0]}\n${T('shareT',{s:sname(s),r:ref(s,v)})}`, url=linkFor(s,v);
    if(navigator.share) navigator.share({title:T('title'),text,url}).catch(()=>{});
    else if(navigator.clipboard) navigator.clipboard.writeText(text+'\n'+url).then(()=>toast(T('copied')),()=>toast(url)); else toast(url); }
  function memDialog(){ const s0=(st.sel||A.cur||[st.verses[0]?st.verses[0].s:1,1]), D=st.D;
    const d=document.createElement('div'); d.className='qtdlg'; d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="qt-memt"><button type="button" class="sr" data-back tabindex="-1">${esc(T('close'))}</button>
      <h3 id="qt-memt" style="margin:0">${esc(T('memT'))}</h3>
      <label>${esc(T('surah'))}<select class="qts" data-m="s">${D.map((x,i)=>`<option value="${i+1}">${num(i+1)}. ${esc(L==='ar'||L==='ur'?x[0]:x[1])}</option>`).join('')}</select></label>
      <label>${esc(T('memFrom'))}<input class="qts" data-m="f" type="number" min="1" inputmode="numeric"></label>
      <label>${esc(T('memTo'))}<input class="qts" data-m="t" type="number" min="1" inputmode="numeric"></label>
      <label>${esc(T('memRep'))}<select class="qts" data-m="r">${REPS.map(n=>`<option value="${n}">${esc(T('repN',{n:num(n)}))}</option>`).join('')}</select></label>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="qtb" data-m="x">${esc(T('close'))}</button><button type="button" class="qtb" data-m="go" style="background:var(--t-accent);color:var(--t-page)">${esc(T('memGo'))}</button></div></div>`;
    root.querySelector('main').appendChild(d); st.dlg=d; const q=k=>d.querySelector(`[data-m="${k}"]`);
    q('s').value=String(s0[0]); q('f').value=String(s0[1]); q('t').value=String(Math.min(D[s0[0]-1][4].length,s0[1]+4)); q('r').value=String(Math.max(3,store.rep||1));
    const fixMax=()=>{ const n=D[+q('s').value-1][4].length; q('f').max=q('t').max=String(n); }; fixMax(); q('s').addEventListener('change',()=>{ fixMax(); q('f').value='1'; q('t').value=String(Math.min(5,D[+q('s').value-1][4].length)); });
    const shut=()=>{ d.remove(); st.dlg=null; $('[data-a="mem"]').focus(); };
    d.addEventListener('click',e=>{ const b=e.target.closest('[data-m="x"],[data-back]'); if(b||e.target===d) return shut();
      if(e.target.closest('[data-m="go"]')){ const R={s:+q('s').value,from:+q('f').value||1,to:+q('t').value||1,rep:+q('r').value}; shut(); setRange(R); st.sel=[R.s,st.range.from]; playAt(R.s,st.range.from,true); } });
    setTimeout(()=>q('s').focus(),30); }

  root.addEventListener('click',e=>{ const b=e.target.closest('[data-a]'); if(!b||b.disabled) return; const a=b.getAttribute('data-a');
    if(a==='nextP') turn(1); else if(a==='prevP') turn(-1);
    else if(a==='zin') zoomAt(1.25); else if(a==='zout') zoomAt(.8); else if(a==='zfit'||a==='zreset') fitPage();
    else if(a==='retry') renderPage();
    else if(a==='pp') togglePlay(); else if(a==='prevA') step(-1); else if(a==='nextA') step(1); else if(a==='mem') memDialog();
    else if(st.sel&&a==='cplay'){ const [s,v]=st.sel; if(A.playing&&A.cur&&A.cur[0]===s&&A.cur[1]===v){ A.el.pause(); A.playing=false; paint(); } else playAt(s,v,true); }
    else if(st.sel&&a==='bm'){ ctx.toggleFav(st.sel[0],st.sel[1]); paint(); }
    else if(st.sel&&a==='tf'){ if(st.tf&&st.tf[0]===st.sel[0]&&st.tf[1]===st.sel[1]) hideTafsir(); else showTafsir(st.sel[0],st.sel[1]); }
    else if(st.sel&&a==='share') share(st.sel[0],st.sel[1]);
    else if(a==='unsel'){ st.sel=null; hideTafsir(); paint(); host.focus({preventScroll:true}); } });
  chip.querySelector('[data-back]').addEventListener('click',()=>{ if(!tfBox.hidden){ hideTafsir(); return; } st.sel=null; paint(); host.focus({preventScroll:true}); });
  tfBox.addEventListener('click',e=>{ if(e.target.closest('[data-back]')) hideTafsir(); });
  root.addEventListener('change',e=>{ const c=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!c) return; const val=e.target.value;
    if(c==='layout'){ store.layout=val; save(); renderLayout(); if(A.cur) scrollToVerse(A.cur[0],A.cur[1]); }
    else if(c==='paper'){ store.paper=val; save(); applyPaper(); }
    else if(c==='juz') goPage(JUZ_PAGE(+val));
    else if(c==='surah'){ goVerse(+val,1); }
    else if(c==='pageSel') goPage(+val);
    else if(c==='rep'){ store.rep=+val; A.rep=0; save(); if(st.range) st.range.rep=+val; paint(); }
    else if(c==='speed'){ store.speed=+val; save(); A.el.playbackRate=+val; }
    else if(c==='sleep') setSleep(+val);
    else if(c==='loop'){ if(val==='range'&&!st.range){ C('loop').value=st.loop; memDialog(); return; } st.loop=val; paint(); }
    else if(c==='reciter'){ store.reciter=val; save(); if(A.cur&&A.playing) playAt(A.cur[0],A.cur[1],false); else if(A.cur){ A.el.removeAttribute('src'); } } });

  function close(){ if(!OPEN||OPEN.root!==root) return; OPEN=null; st.loadSeq++; clearTimeout(tT); clearTimeout(A.sleepT); ro.disconnect();
    A.el.removeEventListener('ended',afterEnd); try{ A.el.pause(); }catch(_){} A.el.removeAttribute('src'); try{ A.el.load(); }catch(_){}
    if(meta&&metaWas!=null) meta.setAttribute('content',metaWas); store.page=st.page; save(); root.remove(); try{ ctx.onClose&&ctx.onClose(); }catch(_){} }
  root.addEventListener('click',e=>{ if(e.target.closest('[data-x]')&&!e.defaultPrevented) close(); });

  OPEN={ root, close, state:()=>({page:st.page,layout:store.layout,paper:store.paper,z:st.z,ox:st.ox,oy:st.oy,fit:st.fit,sel:st.sel,target:st.target,cur:A.cur,playing:A.playing,rep:store.rep,repDone:A.rep,speed:store.speed,loop:st.loop,range:st.range,sleepEnd:A.sleepEnd,reciter:store.reciter,verses:st.verses.map(o=>key(o.s,o.v)),store:JSON.parse(JSON.stringify(store))}),
    goPage, goVerse, turn, zoomAt, fitPage, playAt, togglePlay, step, setRange, setSleep, tapVerse, audio:A.el, regions:()=>st.verses, afterEnd };
  /* start: data first, then the page */
  C('rep').value=String(store.rep||1); C('speed').value=String(store.speed||1); C('paper').value=store.paper; C('layout').value=store.layout; C('reciter').value=store.reciter||''; C('sleep').value='0'; applyPaper();
  host.innerHTML=`<div class="qtskel" role="status">${esc(T('loading'))}</div>`;
  Promise.all([ctx.loadQuran(),ctx.loadMeta(),ctx.loadGeom()]).then(([D,M,G])=>{ if(!OPEN||OPEN.root!==root) return; st.D=D; st.M=M; st.G=G;
    C('surah').innerHTML=D.map((x,i)=>`<option value="${i+1}">${num(i+1)}. ${esc(L==='ar'||L==='ur'?x[0]:x[1])}</option>`).join('');
    const a=at||{};
    if(a.page) st.page=a.page; else if(a.juz) st.page=JUZ_PAGE(a.juz);
    else if(a.s){ const s=Math.max(1,Math.min(114,a.s)), n=D[s-1][4].length, v=Math.max(1,Math.min(n,a.v||1)); st.page=versePage(s,v,M); st.target=[s,v]; if(a.range) setRange(Object.assign({},a.range,{s})); toast(T('target',{r:T('verseAt',{s:sname(s),r:ref(s,v)})})); }
    else if(store.page) st.page=store.page;
    store.page=st.page; save(); renderLayout(); if(st.target) setTimeout(()=>scrollToVerse(st.target[0],st.target[1]),60);
  }).catch(()=>{ host.innerHTML=`<div class="qterr" role="alert"><p>${esc(T('err'))}</p></div>`; });
  setTimeout(()=>{ const x=root.querySelector('[data-x]'); if(x&&!root.contains(document.activeElement)) x.focus({preventScroll:true}); },60);
  return OPEN; }

window.ATHAR_QT={ open, get current(){ return OPEN; }, sanitizeSvg, regions, pageVerses, versePage, parseLink, JUZ_PAGE, pageJuz, STR, PAPERS, toAr };
})();
