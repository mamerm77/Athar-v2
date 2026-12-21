/* v115: Quran Majeed · The Noble Reading. A second mushaf inside ATHAR, kept separate from the Madinah Mushaf pages
   and the text view. The surah reads as one continuous, justified right-to-left paragraph, each ayah closed by a rosette.
   Qur'an text: Tanzil Project Uthmani (CC BY 3.0), the same verbatim data ATHAR already ships (quran-data.js), so it works
   offline once loaded. English: Saheeh International via Tanzil. Recitation: verse-by-verse audio from EveryAyah through
   ATHAR's own audio loader, so downloaded surahs play offline. Settings stay on this device (localStorage "athar.qmj"). */
(function(){
'use strict';

const STR={
en:{ title:'Quran Majeed', tag:'The Noble Reading', close:'Close Quran Majeed', juz:'Juz {n}', juzL:'Juz', juzSub:'{s} · {r}', rec:'Reciter', sur:'Surah',
  search:'Search surahs', nomatch:'No matches', ayahs:'{n} ayahs', k:'Meccan', d:'Medinan', loading:'Loading the surah…',
  errT:'We could not load this surah', errM:'The Qur’an text did not load. Check your connection and try again.', retry:'Try again',
  foot:'Uthmani text from the Tanzil Project (CC BY 3.0), shown verbatim. Translation: Saheeh International. Recitation audio: EveryAyah.',
  smaller:'Decrease text size', bigger:'Increase text size', prevV:'Previous verse', nextV:'Next verse', prevA:'Previous ayah, and play it', nextA:'Next ayah, and play it',
  play:'Play recitation', pause:'Pause recitation', buf:'Buffering recitation', bm:'Bookmark this ayah', bmRm:'Remove this bookmark',
  trShow:'Show translation', trHide:'Hide translation', rep:'Repeat: {m}', repOff:'off', repAyah:'this ayah', repSurah:'the surah',
  theme:'Theme', white:'Crisp White', sepia:'Warm Sepia', dark:'Dark', ayahOf:'Ayah {a} / {t}', playAyah:'Play ayah {n}', ayahL:'Ayah {n}', dismiss:'Dismiss',
  bmRemoved:'Bookmark removed', bmAdded:'Ayah {n} bookmarked', trShown:'Translation shown', trHidden:'Translation hidden',
  repOffT:'Repeat off', repAyahT:'Repeating this ayah', repSurahT:'Repeating the surah',
  listErr:'Could not load the surah list. Reload the page to try again.', audErr:(window.__ATHAR_ONCLAUDE?'Recitation plays in the installed ATHAR app (phone and Windows); the claude.ai page blocks audio from outside sites.':'The recitation could not be loaded. Check your connection and try again.'),
  noAud:'No recitation is available for this ayah.', startErr:'Playback could not start. Tap play to try again.', trLang:'Saheeh International', bms:'Bookmarks', bmNone:'No bookmarks yet.',
  r0:'Murattal · Egypt', r1:'Murattal · Kuwait', r2:'Murattal · Makkah', r3:'Murattal · Egypt' },
ar:{ title:'القرآن المجيد', tag:'التلاوة الكريمة', close:'إغلاق القرآن المجيد', juz:'الجزء {n}', juzL:'الجزء', juzSub:'{s} · {r}', rec:'القارئ', sur:'السورة',
  search:'ابحث عن سورة', nomatch:'لا نتائج', ayahs:'{n} آية', k:'مكية', d:'مدنية', loading:'جارٍ تحميل السورة…',
  errT:'تعذّر تحميل هذه السورة', errM:'لم يُحمَّل نص القرآن. تحقق من الاتصال وحاول مرة أخرى.', retry:'حاول مرة أخرى',
  foot:'النص العثماني من مشروع تنزيل (CC BY 3.0) كما هو دون تغيير. الترجمة: صحيح إنترناشونال. صوت التلاوة: EveryAyah.',
  smaller:'تصغير الخط', bigger:'تكبير الخط', prevV:'الآية السابقة', nextV:'الآية التالية', prevA:'الآية السابقة مع التلاوة', nextA:'الآية التالية مع التلاوة',
  play:'تشغيل التلاوة', pause:'إيقاف التلاوة مؤقتًا', buf:'جارٍ تحميل التلاوة', bm:'ضع علامة على هذه الآية', bmRm:'أزل العلامة',
  trShow:'أظهر الترجمة', trHide:'أخفِ الترجمة', rep:'التكرار: {m}', repOff:'متوقف', repAyah:'هذه الآية', repSurah:'السورة',
  theme:'المظهر', white:'أبيض ناصع', sepia:'بني دافئ', dark:'داكن', ayahOf:'الآية {a} / {t}', playAyah:'شغّل الآية {n}', ayahL:'الآية {n}', dismiss:'إغلاق',
  bmRemoved:'أُزيلت العلامة', bmAdded:'وُضعت علامة على الآية {n}', trShown:'الترجمة ظاهرة', trHidden:'الترجمة مخفية',
  repOffT:'التكرار متوقف', repAyahT:'تكرار هذه الآية', repSurahT:'تكرار السورة',
  listErr:'تعذّر تحميل قائمة السور. أعد تحميل الصفحة وحاول مرة أخرى.', audErr:(window.__ATHAR_ONCLAUDE?'التلاوة تعمل في تطبيق أثر المثبّت (الجوال وWindows)؛ صفحة claude.ai تمنع الصوت من المواقع الخارجية.':'تعذّر تحميل التلاوة. تحقق من الاتصال وحاول مرة أخرى.'),
  noAud:'لا تتوفر تلاوة لهذه الآية.', startErr:'تعذّر بدء التشغيل. اضغط تشغيل للمحاولة مرة أخرى.', trLang:'صحيح إنترناشونال (الإنجليزية)', bms:'العلامات', bmNone:'لا توجد علامات بعد.',
  r0:'مرتّل · مصر', r1:'مرتّل · الكويت', r2:'مرتّل · مكة المكرمة', r3:'مرتّل · مصر' },
ur:{ title:'قرآنِ مجید', tag:'باوقار تلاوت', close:'قرآنِ مجید بند کریں', juz:'پارہ {n}', juzL:'پارہ', juzSub:'{s} · {r}', rec:'قاری', sur:'سورت',
  search:'سورت تلاش کریں', nomatch:'کچھ نہیں ملا', ayahs:'{n} آیات', k:'مکی', d:'مدنی', loading:'سورت لوڈ ہو رہی ہے…',
  errT:'یہ سورت لوڈ نہیں ہو سکی', errM:'قرآن کا متن لوڈ نہیں ہوا۔ کنکشن دیکھ کر دوبارہ کوشش کریں۔', retry:'دوبارہ کوشش کریں',
  foot:'عثمانی متن تنزیل پروجیکٹ (CC BY 3.0) سے، بغیر تبدیلی کے۔ ترجمہ: صحیح انٹرنیشنل۔ تلاوت کی آواز: EveryAyah۔',
  smaller:'متن چھوٹا کریں', bigger:'متن بڑا کریں', prevV:'پچھلی آیت', nextV:'اگلی آیت', prevA:'پچھلی آیت، تلاوت کے ساتھ', nextA:'اگلی آیت، تلاوت کے ساتھ',
  play:'تلاوت چلائیں', pause:'تلاوت روکیں', buf:'تلاوت لوڈ ہو رہی ہے', bm:'اس آیت پر نشان لگائیں', bmRm:'نشان ہٹائیں',
  trShow:'ترجمہ دکھائیں', trHide:'ترجمہ چھپائیں', rep:'دہرائیں: {m}', repOff:'بند', repAyah:'یہ آیت', repSurah:'پوری سورت',
  theme:'تھیم', white:'سفید', sepia:'گرم بھورا', dark:'گہرا', ayahOf:'آیت {a} / {t}', playAyah:'آیت {n} چلائیں', ayahL:'آیت {n}', dismiss:'بند کریں',
  bmRemoved:'نشان ہٹا دیا گیا', bmAdded:'آیت {n} پر نشان لگ گیا', trShown:'ترجمہ دکھایا جا رہا ہے', trHidden:'ترجمہ چھپا دیا گیا',
  repOffT:'دہرانا بند', repAyahT:'یہ آیت دہرائی جا رہی ہے', repSurahT:'سورت دہرائی جا رہی ہے',
  listErr:'سورتوں کی فہرست لوڈ نہیں ہو سکی۔ صفحہ دوبارہ لوڈ کریں۔', audErr:(window.__ATHAR_ONCLAUDE?'Recitation plays in the installed ATHAR app (phone and Windows); the claude.ai page blocks audio from outside sites.':'تلاوت لوڈ نہیں ہو سکی۔ کنکشن دیکھ کر دوبارہ کوشش کریں۔'),
  noAud:'اس آیت کی تلاوت دستیاب نہیں۔', startErr:'تلاوت شروع نہیں ہو سکی۔ دوبارہ چلانے کے لیے دبائیں۔', trLang:'صحیح انٹرنیشنل (انگریزی)', bms:'نشانات', bmNone:'ابھی کوئی نشان نہیں۔',
  r0:'مرتل · مصر', r1:'مرتل · کویت', r2:'مرتل · مکہ مکرمہ', r3:'مرتل · مصر' },
id:{ title:'Quran Majeed', tag:'Bacaan yang Mulia', close:'Tutup Quran Majeed', juz:'Juz {n}', juzL:'Juz', juzSub:'{s} · {r}', rec:'Qari', sur:'Surah',
  search:'Cari surah', nomatch:'Tidak ada hasil', ayahs:'{n} ayat', k:'Makkiyah', d:'Madaniyah', loading:'Memuat surah…',
  errT:'Surah ini tidak dapat dimuat', errM:'Teks Al-Qur’an tidak termuat. Periksa koneksi lalu coba lagi.', retry:'Coba lagi',
  foot:'Teks Utsmani dari Tanzil Project (CC BY 3.0), apa adanya. Terjemahan: Saheeh International. Audio tilawah: EveryAyah.',
  smaller:'Perkecil teks', bigger:'Perbesar teks', prevV:'Ayat sebelumnya', nextV:'Ayat berikutnya', prevA:'Ayat sebelumnya, diputar', nextA:'Ayat berikutnya, diputar',
  play:'Putar tilawah', pause:'Jeda tilawah', buf:'Memuat tilawah', bm:'Tandai ayat ini', bmRm:'Hapus tanda',
  trShow:'Tampilkan terjemahan', trHide:'Sembunyikan terjemahan', rep:'Ulangi: {m}', repOff:'mati', repAyah:'ayat ini', repSurah:'surah ini',
  theme:'Tema', white:'Putih Bersih', sepia:'Sepia Hangat', dark:'Gelap', ayahOf:'Ayat {a} / {t}', playAyah:'Putar ayat {n}', ayahL:'Ayat {n}', dismiss:'Tutup',
  bmRemoved:'Tanda dihapus', bmAdded:'Ayat {n} ditandai', trShown:'Terjemahan ditampilkan', trHidden:'Terjemahan disembunyikan',
  repOffT:'Pengulangan mati', repAyahT:'Mengulang ayat ini', repSurahT:'Mengulang surah',
  listErr:'Daftar surah tidak dapat dimuat. Muat ulang halaman lalu coba lagi.', audErr:(window.__ATHAR_ONCLAUDE?'Recitation plays in the installed ATHAR app (phone and Windows); the claude.ai page blocks audio from outside sites.':'Tilawah tidak dapat dimuat. Periksa koneksi lalu coba lagi.'),
  noAud:'Tidak ada tilawah untuk ayat ini.', startErr:'Pemutaran tidak dapat dimulai. Ketuk putar untuk mencoba lagi.', trLang:'Saheeh International (Inggris)', bms:'Tanda', bmNone:'Belum ada tanda.',
  r0:'Murattal · Mesir', r1:'Murattal · Kuwait', r2:'Murattal · Makkah', r3:'Murattal · Mesir' }
};

/* the four reciters of Quran Majeed, as EveryAyah folders ATHAR already uses: [id, full name, short name, Arabic name] */
const RECITERS=(window.ATHAR_RECITERS||[['Alafasy_128kbps','Mishary Alafasy','مشاري راشد العفاسي']]).map(r=>[r[0],r[1],r[1],r[2]]);
const JUZ_STARTS=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const BASMALA='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const SIZES=[24,30,36,42,48];
const THEMES={ white:{canvas:'#FFFFFF',surface:'#D7E5DC',strong:'#C2D6CA',ink:'#1E2421',muted:'#5F6A64',line:'#EDF0EE',active:'#EEF5F0',crimson:'#B83B3B',gold:'#C59B27',forest:'#2D5A43',meta:'#ffffff'},
  sepia:{canvas:'#F7F0E1',surface:'#E9DCC2',strong:'#DBCBAA',ink:'#2B2519',muted:'#6E6350',line:'#E8DCC5',active:'#EFE6CE',crimson:'#A63A35',gold:'#B58A1F',forest:'#33573F',meta:'#f7f0e1'},
  dark:{canvas:'#0F1613',surface:'#1B2A24',strong:'#263B32',ink:'#E9F0EB',muted:'#9CB0A5',line:'#1F2D27',active:'#17251F',crimson:'#D97B76',gold:'#D9B45A',forest:'#2F6B4F',meta:'#0f1613'} };
const THEME_IDS=['white','sepia','dark'];

/* ---------- pure helpers (exported for tests) ---------- */
const AD='٠١٢٣٤٥٦٧٨٩';
const toArabicDigits=v=>(window.__arDig&&!window.__arDig())?String(v):String(v).replace(/[0-9]/g,d=>AD[d]);
function juzForPosition(s,a){ let j=1; for(let i=0;i<JUZ_STARTS.length;i++){ const [js,ja]=JUZ_STARTS[i]; if(s>js||(s===js&&a>=ja)) j=i+1; else break; } return j; }
const DIAC=/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
const arNorm=t=>String(t||'').replace(DIAC,'').replace(/ٱ/g,'ا').replace(/[آأإ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const BAS_N=arNorm(BASMALA).split(/\s+/).join(' ');
/* Tanzil puts the basmala before ayah 1 of every surah but 1 and 9; ATHAR's data has it removed already, so this only acts as a guard */
function stripBasmala(text,s,a){ if(s===1||s===9||a!==1) return text; const tk=String(text).trim().split(/\s+/); if(tk.length>4&&tk.slice(0,4).map(arNorm).join(' ')===BAS_N) return tk.slice(4).join(' '); return text; }
const latin=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
const skel=t=>latin(t).replace(/h$/,'').replace(/[aeiouy]/g,'').replace(/(.)\1+/g,'$1');
function surahMatches(su,q){ const raw=String(q||'').trim(); if(!raw) return true;
  if(/^\d+$/.test(raw)) return String(su.n).startsWith(raw);
  const a=arNorm(raw).replace(/\s+/g,''); if(/[؀-ۿ]/.test(a)) return arNorm(su.ar).replace(/\s+/g,'').includes(a);
  const l=latin(raw); if(!l) return false; if(latin(su.en).includes(l)||latin(su.mean).includes(l)||String(su.n)===l) return true;
  const k=skel(raw); return k.length>=2&&l.length>=4&&skel(su.en).startsWith(k); }
function surahList(D){ return D.map((s,i)=>({n:i+1,ar:s[0],en:s[1],mean:s[2],type:s[3],count:s[4].length})); }
function surahVerses(D,n){ const s=D[n-1]; return s[4].map((v,i)=>({n:i+1,ar:stripBasmala(v[0],n,i+1),en:v[1]||'',juz:juzForPosition(n,i+1)})); }

/* ---------- small inline icons (Lucide shapes, ISC licence) ---------- */
const P={ minus:'<path d="M5 12h14"/>', plus:'<path d="M5 12h14M12 5v14"/>', cl:'<path d="m15 18-6-6 6-6"/>', cr:'<path d="m9 18 6-6-6-6"/>',
  sb:'<path d="M19 20 9 12l10-8v16ZM5 19V5"/>', sf:'<path d="m5 4 10 8-10 8V4ZM19 5v14"/>', play:'<path d="M6 3.5v17l14-8.5L6 3.5Z" fill="currentColor"/>',
  pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
  load:'<path d="M21 12a9 9 0 1 1-6.22-8.56"/>', bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z"/>',
  bmc:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z" fill="currentColor"/><path d="m9 10 2 2 4-4" stroke="var(--q-surface)"/>',
  lang:'<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>', rep:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  rep1:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  coffee:'<path d="M10 2v2M14 2v2M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', layers:'<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  head:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2ZM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>', vx:'<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5ZM22 9l-6 6M16 9l6 6"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>', search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>' };
const ico=(k,cls)=>`<svg class="qi ${cls||''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
const BRAND=`<svg class="qbm" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
  <rect width="48" height="48" rx="13" fill="#D7E5DC" />
  <path d="M12 41V24c0-8.1 5.2-14.1 12-17.2 6.8 3.1 12 9.1 12 17.2v17" fill="none" stroke="#2D5A43" stroke-width="1.5" stroke-linecap="round" />
  <path d="M24 3.6l1.7 2.5-1.7 2.5-1.7-2.5 1.7-2.5Z" fill="#C59B27" />
  <path d="M15.2 41.4 25.4 30.4M32.8 41.4 22.6 30.4" stroke="#C59B27" stroke-width="1.8" stroke-linecap="round" />
  <path d="M18.1 38.1h11.8" stroke="#C59B27" stroke-width="1.1" stroke-linecap="round" opacity="0.55" />
  <path d="M24 29.4c-3.5-2.6-7.3-3.2-10.4-2.4v7.2c3.1-.8 6.9-.2 10.4 2.4 3.5-2.6 7.3-3.2 10.4-2.4v-7.2c-3.1-.8-6.9-.2-10.4 2.4Z" fill="#2D5A43" stroke="#2D5A43" stroke-width="1.2" stroke-linejoin="round" />
  <path d="M24 29.7v7" stroke="#C59B27" stroke-width="1.2" stroke-linecap="round" />
  <path d="M17.4 29.9c2.2.1 4.2.8 5.7 1.9M17.4 32.3c2.2.1 4.2.8 5.7 1.9" stroke="#D7E5DC" stroke-width="0.8" stroke-linecap="round" opacity="0.55" />
  <path d="M30.6 29.9c-2.2.1-4.2.8-5.7 1.9M30.6 32.3c-2.2.1-4.2.8-5.7 1.9" stroke="#D7E5DC" stroke-width="0.8" stroke-linecap="round" opacity="0.55" />
</svg>`;
let PETALS=''; for(let k=0;k<8;k++){ const a=k*Math.PI/4; PETALS+=`<circle cx="${(22+19.5*Math.cos(a)).toFixed(2)}" cy="${(22+19.5*Math.sin(a)).toFixed(2)}" r="1.05" fill="var(--q-gold)"/>`; }
function rosette(n,label){ const d=toArabicDigits(n); return `<svg class="qros" viewBox="0 0 44 44" role="img" aria-label="${label}"><circle cx="22" cy="22" r="19.5" fill="none" stroke="var(--q-gold)" stroke-width="1.4" opacity=".9"/><circle cx="22" cy="22" r="15.6" fill="none" stroke="var(--q-crimson)" stroke-width=".8" stroke-dasharray="1 3.4" opacity=".5"/>${PETALS}<text x="22" y="25.6" text-anchor="middle" font-family="'Amiri Quran','Amiri',serif" font-size="${String(n).length>=3?12.5:15}" fill="var(--q-crimson)">${d}</text></svg>`; }

const CSS=`
#qmjsheet{position:fixed;inset:0;z-index:80;overflow-y:auto;overflow-x:hidden;background:var(--q-canvas);color:var(--q-ink);font-family:'Inter',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;transition:background-color .2s,color .2s;scroll-behavior:auto}
#qmjsheet *{box-sizing:border-box}
#qmjsheet .qflow,#qmjsheet .qtxt,#qmjsheet .qtr,#qmjsheet .qsn,#qmjsheet .qbas{-webkit-user-select:text;user-select:text}
#qmjsheet ::selection{background:color-mix(in srgb,var(--q-gold) 28%,transparent)}
#qmjsheet :focus-visible{outline:2px solid var(--q-gold);outline-offset:2px}
#qmjsheet .qi{width:18px;height:18px;flex:none}
#qmjsheet .sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
#qmjsheet .qhd{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--q-canvas) 85%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--q-line)}
#qmjsheet .qhi{max-width:72rem;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
#qmjsheet .qbr{display:flex;align-items:center;gap:10px;min-width:0}
#qmjsheet .qbrand{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;border-radius:12px;min-width:0}
#qmjsheet .qbm{width:40px;height:40px;flex:none;border-radius:11px}
#qmjsheet .qbrand b{display:block;font-size:15px;font-weight:600;line-height:1.2}
#qmjsheet .qbrand small{display:block;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--q-muted);margin-top:2px}
#qmjsheet [data-nav] button,#qmjsheet [data-x]{color:var(--q-ink)!important;background:var(--q-surface)!important;border:1px solid color-mix(in srgb,var(--q-strong) 70%,transparent)!important}
#qmjsheet .qctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#qmjsheet .qdd{position:relative}
#qmjsheet .qpill{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid color-mix(in srgb,var(--q-strong) 70%,transparent);background:var(--q-surface);color:var(--q-ink);font:500 13.5px/1.2 inherit;font-family:inherit;cursor:pointer;transition:all .2s;max-width:100%}
#qmjsheet .qpill:hover{background:var(--q-strong)} #qmjsheet .qpill:active{transform:scale(.99)}
#qmjsheet .qpill span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#qmjsheet .qmenu{position:absolute;top:calc(100% + 6px);z-index:50;max-width:calc(100vw - 2rem);background:var(--q-canvas);color:var(--q-ink);border:1px solid var(--q-strong);border-radius:16px;box-shadow:0 18px 40px -12px rgba(0,0,0,.28);padding:6px}
#qmjsheet .qmenu.up{top:auto;bottom:calc(100% + 8px)} #qmjsheet .qmenu.al{inset-inline-start:0} #qmjsheet .qmenu.ar{inset-inline-end:0}
#qmjsheet .qsearch{display:flex;align-items:center;gap:8px;margin:2px 2px 6px;padding:0 10px;border-radius:10px;background:var(--q-active);border:1px solid var(--q-line)}
#qmjsheet .qsearch input{flex:1;min-width:0;min-height:40px;border:0;background:transparent;color:var(--q-ink);font:inherit;font-size:14px;outline:none}
#qmjsheet .qlist{max-height:18rem;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--q-strong) transparent;outline:none}
#qmjsheet .qopt{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;cursor:pointer;min-height:44px}
#qmjsheet .qopt:hover,#qmjsheet .qopt:focus{background:var(--q-active);outline:none} #qmjsheet .qopt:focus-visible{outline:2px solid var(--q-gold);outline-offset:-2px}
#qmjsheet .qopt b{display:block;font-weight:500;font-size:14px} #qmjsheet .qopt small{display:block;color:var(--q-muted);font-size:12px;margin-top:2px}
#qmjsheet .qopt .qok{margin-inline-start:auto;color:var(--q-forest);visibility:hidden} #qmjsheet .qopt[aria-selected="true"] .qok{visibility:visible}
#qmjsheet .qempty{padding:14px;text-align:center;color:var(--q-muted);font-size:13px;margin:0}
#qmjsheet .qmain{max-width:56rem;margin:0 auto;padding:24px 16px 12rem}
#qmjsheet .qtop{text-align:center;margin:8px 0 6px}
#qmjsheet .qjz{display:flex;align-items:center;justify-content:center;gap:10px;color:var(--q-gold);font-size:10px;letter-spacing:.24em;text-transform:uppercase;font-weight:600}
#qmjsheet .qjz i{display:block;width:44px;height:1px;background:color-mix(in srgb,var(--q-gold) 60%,transparent)}
#qmjsheet .qsn{font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Scheherazade New','Amiri',serif;font-size:30px;font-weight:400;margin:10px 0 2px;line-height:1.6}
#qmjsheet .qen{margin:0;font-size:14px;font-weight:500} #qmjsheet .qmeta{margin:4px 0 0;font-size:12px;color:var(--q-muted)}
#qmjsheet .qaerr{display:flex;align-items:center;gap:10px;margin:14px auto 0;max-width:36rem;padding:10px 12px;border-radius:14px;background:color-mix(in srgb,var(--q-crimson) 10%,var(--q-canvas));color:var(--q-crimson);border:1px solid color-mix(in srgb,var(--q-crimson) 30%,transparent);font-size:13px}
#qmjsheet .qaerr p{margin:0;flex:1} #qmjsheet .qaerr button{border:0;background:transparent;color:inherit;min-width:36px;min-height:36px;border-radius:10px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
#qmjsheet .qbas{text-align:center;font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Scheherazade New','Amiri',serif;font-size:26px;margin:32px 0 16px;line-height:2}
#qmjsheet .qflow,#qmjsheet .qtxt{-webkit-text-stroke:var(--qstroke,.2px) currentColor;font-family:var(--qfont,'Amiri Quran'),'Amiri Quran','Scheherazade New','Amiri',serif;font-size:calc(var(--ayah-size) * 5 / 6);line-height:2.45;text-align:justify;text-align-last:right;text-justify:inter-word;font-kerning:normal;font-feature-settings:"kern","liga","calt";transition:font-size .2s;color:var(--q-ink);margin:0}
#qmjsheet .qflow.mt2{margin-top:8px} #qmjsheet .qflow.mt10{margin-top:40px}
#qmjsheet .qa{border-radius:10px;padding:0 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone;cursor:pointer;transition:background-color .2s}
#qmjsheet .qa:hover{background:color-mix(in srgb,var(--q-active) 70%,transparent)} #qmjsheet .qa[data-active="true"]{background:var(--q-active);box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--q-gold) 45%,transparent)}
#qmjsheet .qa:focus-visible{outline:2px solid var(--q-gold);outline-offset:1px}
#qmjsheet .qros{width:1.9em;height:1.9em;vertical-align:middle;display:inline-block}
#qmjsheet .qvl{list-style:none;margin:16px 0 0;padding:0;display:flex;flex-direction:column;gap:4px}
#qmjsheet .qv{position:relative;border-radius:16px;padding:12px 16px;cursor:pointer;transition:background-color .2s}
#qmjsheet .qv:hover{background:color-mix(in srgb,var(--q-active) 60%,transparent)} #qmjsheet .qv[data-active="true"]{background:var(--q-active)}
#qmjsheet .qv::before{content:"";position:absolute;inset-inline-start:0;top:16px;bottom:16px;width:3px;border-radius:3px;background:var(--q-gold);opacity:0}
#qmjsheet .qv[data-active="true"]::before{opacity:1}
#qmjsheet .qv .qvp{position:absolute;inset-inline-start:8px;top:8px;min-height:36px;padding:0 10px;border-radius:10px;border:1px solid var(--q-strong);background:var(--q-surface);color:var(--q-ink);font:inherit;font-size:12px}
#qmjsheet .qv .qvp:not(:focus){position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}
#qmjsheet .qtr{direction:ltr;text-align:left;font-size:15px;line-height:1.65;color:var(--q-muted);margin:8px 0 2px;padding-left:12px;border-left:2px solid color-mix(in srgb,var(--q-gold) 55%,transparent)}
#qmjsheet .qfoot{text-align:center;font-size:11px;color:var(--q-muted);margin:40px auto 0;max-width:36rem;line-height:1.6}
#qmjsheet .qsk{display:flex;flex-direction:column;gap:18px;margin-top:40px}
#qmjsheet .qsk i{display:block;height:22px;border-radius:10px;margin-inline-start:auto;background:linear-gradient(90deg,var(--q-line),var(--q-active),var(--q-line));background-size:200% 100%;animation:qsh 1.4s linear infinite}
@keyframes qsh{to{background-position:-200% 0}}
#qmjsheet .qerr{margin:48px auto 0;max-width:26rem;text-align:center;padding:24px;border-radius:20px;border:1px solid var(--q-line);background:var(--q-active)}
#qmjsheet .qerr .qi{width:28px;height:28px;color:var(--q-crimson)} #qmjsheet .qerr h2{font-size:17px;margin:10px 0 6px} #qmjsheet .qerr p{font-size:13px;color:var(--q-muted);margin:0 0 14px}
#qmjsheet .qbtn{min-height:44px;padding:0 18px;border-radius:12px;border:0;background:var(--q-forest);color:#fff;font:inherit;font-weight:600;cursor:pointer}
#qmjsheet .qbar{position:fixed;left:0;right:0;bottom:0;width:min(64rem,calc(100% - 16px));margin:0 auto calc(8px + env(safe-area-inset-bottom));z-index:45;background:var(--q-surface);border:1px solid color-mix(in srgb,var(--q-strong) 80%,transparent);border-radius:18px;box-shadow:0 12px 32px -14px rgba(0,0,0,.35);padding:8px 10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px}
#qmjsheet .qgrp{display:flex;align-items:center;gap:4px} #qmjsheet .qgrp.pl{order:-1;width:100%;justify-content:center}
#qmjsheet .qdiv{display:none;width:1px;height:24px;background:color-mix(in srgb,var(--q-ink) 14%,transparent);margin:0 4px}
#qmjsheet .qb{width:44px;height:44px;border-radius:12px;border:0;background:transparent;color:var(--q-ink);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s}
#qmjsheet .qb:hover{background:color-mix(in srgb,var(--q-strong) 70%,transparent)} #qmjsheet .qb:active{transform:scale(.95)}
#qmjsheet .qb:disabled{opacity:.38;cursor:default;transform:none;background:transparent}
#qmjsheet .qb[aria-pressed="true"]{background:var(--q-forest);color:#fff}
#qmjsheet .qb.qpp{background:var(--q-forest);color:#fff;border-radius:50%} #qmjsheet .qb.qpp:hover{filter:brightness(1.1)}
#qmjsheet .qb.sm{width:36px;height:36px}
#qmjsheet .qspin{animation:qsp 1s linear infinite} @keyframes qsp{to{transform:rotate(360deg)}}
#qmjsheet .qread{display:none;font-size:11.5px;color:var(--q-muted);line-height:1.3;padding:0 6px;text-align:center;white-space:nowrap}
#qmjsheet .qtoast{position:fixed;left:50%;bottom:8.5rem;transform:translate(-50%,8px);z-index:60;background:var(--q-ink);color:var(--q-canvas);padding:10px 16px;border-radius:999px;font-size:13px;font-weight:500;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;max-width:calc(100% - 32px);text-align:center}
#qmjsheet .qtoast.on{opacity:1;transform:translate(-50%,0)}
#qmjsheet[dir="rtl"] .qflip{transform:scaleX(-1)}
@media (max-width:639px){
  #qmjsheet .qhi{gap:8px}
  #qmjsheet .qctl{display:grid;grid-template-columns:1fr 1fr;width:100%}
  #qmjsheet .qctl .qdd.qs{grid-column:1 / -1} #qmjsheet .qctl .qpill{width:100%}
}
@media (min-width:640px){
  #qmjsheet .qbm{width:44px;height:44px} #qmjsheet .qbrand b{font-size:16px}
  #qmjsheet .qmain{padding:32px 32px 11rem} #qmjsheet .qsn{font-size:36px} #qmjsheet .qbas{font-size:30px}
  #qmjsheet .qflow,#qmjsheet .qtxt{font-size:var(--ayah-size)} #qmjsheet .qv{padding:14px 20px}
  #qmjsheet .qbar{flex-wrap:nowrap;width:fit-content;max-width:calc(100% - 24px)} #qmjsheet .qgrp.pl{order:0;width:auto}
  #qmjsheet .qtoast{bottom:6rem}
}
@media (min-width:768px){ #qmjsheet .qdiv{display:block} }
@media (min-width:1024px){ #qmjsheet .qread{display:block} }
@media (prefers-reduced-motion:reduce){ #qmjsheet *,#qmjsheet{animation:none!important;transition:none!important;scroll-behavior:auto!important} }
`;

/* ---------- the reader ---------- */
let OPEN=null;
function open(ctx,at){
  if(OPEN){ try{ OPEN.close(); }catch(e){} }
  ctx=ctx||{}; const lang=STR[ctx.lang]?ctx.lang:'en', L=STR[lang], RTL=!!ctx.rtl, LS=ctx.LS;
  const T=(k,v)=>String(L[k]??STR.en[k]??k).replace(/\{(\w+)\}/g,(m,x)=>v&&v[x]!=null?v[x]:m);
  const N=n=>lang==='ar'?toArabicDigits(n):String(n);
  const esc=t=>String(t??'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  const rm=()=>{ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; } };
  const store=(()=>{ let v; try{ v=LS?LS.get('qmj',null):JSON.parse(localStorage.getItem('athar.qmj')||'null'); }catch(e){ v=null; } v=v&&typeof v==='object'?v:{};
    if(!THEMES[v.theme]) v.theme='white'; if(!(v.fontStep>=0&&v.fontStep<SIZES.length)) v.fontStep=2; v.fontStep|=0;
    if(!Array.isArray(v.bookmarks)) v.bookmarks=[]; if(!RECITERS.some(r=>r[0]===v.reciter)) v.reciter=RECITERS[0][0]; return v; })();
  const persist=()=>{ try{ if(LS) LS.set('qmj',store); else localStorage.setItem('athar.qmj',JSON.stringify(store)); }catch(e){} };
  if(!document.getElementById('qmjcss')){ const st=document.createElement('style'); st.id='qmjcss'; st.textContent=CSS; document.head.appendChild(st); }
  const meta=document.querySelector('meta[name="theme-color"]'), metaWas=meta?meta.getAttribute('content'):null;

  const st={ D:null, list:[], surah:(at&&at[0])||(store.last&&store.last[0])||1, verses:[], loading:true, error:'', tr:false, repeat:'off', pending:null, first:true };
  if(at&&at[1]) st.pending=at[1]-1; else if(!at&&store.last&&store.last[0]===st.surah&&store.last[1]>1) st.pending=store.last[1]-1;
  const A={ el:null, idx:0, playing:false, buf:false, err:'', key:'' };

  const root=document.createElement('div'); root.id='qmjsheet'; root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label',T('title'));
  root.dir=RTL?'rtl':'ltr'; root.lang=lang;
  root.innerHTML=`<header class="qhd"><div class="qhi">
      <div class="qbr"><button type="button" data-x class="qb" aria-label="${esc(T('close'))}" title="${esc(T('close'))}">${ico('x')}</button>
        <a class="qbrand" href="#qmj-top" data-brand>${BRAND}<span><b>${esc(T('title'))}</b><small>${esc(T('tag'))}</small></span></a></div>
      <div class="qctl" data-ctl></div></div></header>
    <main id="qmj-top" class="qmain" tabindex="-1"><div class="qtop" data-top></div><div class="qaerr" data-aerr role="alert" style="display:none">${ico('vx')}<p data-aerrm></p><button type="button" data-aerrx aria-label="${esc(T('dismiss'))}" title="${esc(T('dismiss'))}">${ico('x')}</button></div>
      <div data-body></div><p class="qfoot">${esc(T('foot'))}</p></main>
    <div class="qbar" data-bar role="toolbar" aria-label="${esc(T('play'))}"></div>
    <div class="qtoast" data-toast aria-live="polite" role="status"></div>`;
  const $=s=>root.querySelector(s);
  /* compact header + footer, auto-hide on scroll, tap for full screen */
  (function(){ const css=document.createElement('style'); css.textContent=`#qmjsheet .qhd{position:fixed;top:0;left:0;right:0;transition:transform .25s ease}#qmjsheet.qhide .qhd{transform:translateY(-110%)}
    #qmjsheet .qbar{transition:transform .25s ease,opacity .25s}#qmjsheet.qhide .qbar{transform:translateY(160%);opacity:0;pointer-events:none}
    #qmjsheet .qhi{padding:calc(env(safe-area-inset-top) + 4px) 10px 4px;flex-wrap:nowrap}#qmjsheet .qbrand small{display:none}#qmjsheet .qbrand b{font-size:14px}#qmjsheet .qbrand svg{width:24px;height:24px}
    #qmjsheet .qctl{display:none}#qmjsheet.qopen .qctl{display:grid;position:absolute;top:100%;left:8px;right:8px;background:var(--q-surface);border:1px solid var(--q-line);border-radius:14px;padding:8px;box-shadow:0 10px 30px -12px rgba(0,0,0,.4)}
    #qmjsheet .qmain{padding:calc(env(safe-area-inset-top) + 58px) clamp(8px,3vw,32px) 6.5rem;max-width:min(56rem,100%)}#qmjsheet .qflow{text-align:justify}#qmjsheet .qbar{padding:4px 6px;border-radius:14px;margin-bottom:calc(4px + env(safe-area-inset-bottom))}#qmjsheet .qbar .qb{width:34px;height:34px;flex:0 0 auto}#qmjsheet .qbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;justify-content:flex-start;width:calc(100% - 16px);gap:2px}#qmjsheet .qbar .qgrp{flex:0 0 auto;display:flex;gap:0}#qmjsheet .qbar .qgrp.pl{order:0;width:auto}#qmjsheet .qbar .qb{width:30px;height:32px}#qmjsheet .qbar .qread{display:none}#qmjsheet .qbar{justify-content:center}
    #qmjsheet .qfs{margin-inline-start:auto;display:flex;gap:6px}`; root.appendChild(css);
    const hi=root.querySelector('.qhi'); const box=document.createElement('div'); box.className='qfs';
    box.innerHTML=`<button type="button" class="qb" data-qmore aria-label="${RTL?'الإعدادات':'Options'}">⋯</button><button type="button" class="qb" data-qfull aria-label="${RTL?'ملء الشاشة':'Full screen'}">⛶</button>`; hi.appendChild(box);
    let lastY=0, hidden=false; const setH=h=>{ hidden=h; root.classList.toggle('qhide',h); if(h) root.classList.remove('qopen'); };
    root.addEventListener('scroll',()=>{ const y=root.scrollTop; if(Math.abs(y-lastY)<8) return; if(y>lastY&&y>80) setH(true); else if(y<lastY) setH(false); lastY=y; },{passive:true});
    root.addEventListener('click',e=>{ if(e.target.closest('[data-qmore]')){ root.classList.toggle('qopen'); return; } if(e.target.closest('[data-qfull]')){ const d=document; if(d.fullscreenElement) d.exitFullscreen&&d.exitFullscreen(); else (d.documentElement.requestFullscreen?d.documentElement.requestFullscreen().catch(()=>{}):0); setH(true); return; }
      if(e.target.closest('button,a,input,select,.qmenu,.qhd,.qbar')) return; setH(!hidden); });
  })();
  const applyTheme=()=>{ const th=THEMES[store.theme]; for(const k in th) if(k!=='meta') root.style.setProperty('--q-'+k,th[k]); root.dataset.theme=store.theme; if(meta) meta.setAttribute('content',th.meta); };
  applyTheme(); /* theme set before the first paint of the reader: no flash */
  root.style.setProperty('--ayah-size',SIZES[store.fontStep]+'px');

  /* toast */
  let tT=0; function toast(msg){ const t=$('[data-toast]'); t.textContent=msg; t.classList.add('on'); clearTimeout(tT); tT=setTimeout(()=>{ t.classList.remove('on'); t.textContent=''; },2400); }

  /* ---------- reusable pill dropdown (listbox pattern) ---------- */
  function Dropdown(o){
    const wrap=document.createElement('div'); wrap.className='qdd '+(o.cls||'');
    const btn=document.createElement('button'); btn.type='button'; btn.className=o.compact?'qb sm':'qpill'; btn.setAttribute('aria-haspopup','listbox'); btn.setAttribute('aria-expanded','false');
    const menu=document.createElement('div'); menu.className='qmenu '+(o.align==='right'?'ar':'al')+(o.placement==='top'?' up':''); menu.style.display='none'; menu.style.width=`min(${o.width||'18rem'},calc(100vw - 2rem))`;
    const lid='qmjl-'+o.key; let q='', isOpen=false;
    menu.innerHTML=`<button type="button" class="sr" data-back tabindex="-1">${esc(T('dismiss'))}</button>${o.searchable?`<label class="qsearch">${ico('search')}<span class="sr">${esc(T('search'))}</span><input type="search" data-q placeholder="${esc(T('search'))}" autocomplete="off" spellcheck="false"></label>`:''}<div class="qlist" role="listbox" id="${lid}" aria-label="${esc(o.title())}"></div><p class="qempty" style="display:none">${esc(T('nomatch'))}</p>`;
    wrap.append(btn,menu);
    const list=menu.querySelector('[role=listbox]'), inp=menu.querySelector('[data-q]'), empty=menu.querySelector('.qempty');
    const opts=()=>[...list.querySelectorAll('[role=option]')];
    function paint(){ const v=o.value(); btn.innerHTML=o.compact?ico(o.icon(v)):`${ico(o.icon(v))}<span>${esc(o.label(v))}</span>`;
      const al=o.compact?`${o.title()}: ${o.label(v)}`:`${o.title()}: ${o.label(v)}`; btn.setAttribute('aria-label',al); btn.title=al; }
    function render(){ const v=o.value(); const items=o.items().filter(it=>!o.searchable||!q||(o.match?o.match(it,q):true));
      list.innerHTML=items.map(it=>`<div role="option" tabindex="-1" class="qopt" data-v="${esc(it.value)}" aria-selected="${String(it.value)===String(v)}">${it.icon?ico(it.icon):''}<span><b>${esc(it.label)}</b>${it.sub?`<small>${esc(it.sub)}</small>`:''}</span>${ico('check','qok')}</div>`).join('');
      empty.style.display=items.length?'none':'block'; }
    function show(focusSel,dir){ if(isOpen) return; isOpen=true; q=''; if(inp) inp.value=''; render(); menu.style.display='block'; btn.setAttribute('aria-expanded','true');
      if(inp&&!dir){ inp.focus(); const s=list.querySelector('[aria-selected=true]'); if(s) s.scrollIntoView({block:'nearest'}); return; }
      const os=opts(); let el=focusSel!==false?list.querySelector('[aria-selected=true]'):null; if(!el) el=dir==='up'?os[os.length-1]:os[0]; if(el){ el.focus(); el.scrollIntoView({block:'nearest'}); } }
    function hide(refocus){ if(!isOpen) return; isOpen=false; menu.style.display='none'; btn.setAttribute('aria-expanded','false'); if(refocus) btn.focus(); }
    function pick(el){ const v=el.dataset.v; hide(true); o.onSelect(v); paint(); }
    btn.addEventListener('click',()=>{ isOpen?hide(false):show(); });
    btn.addEventListener('keydown',e=>{ if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); if(!isOpen) show(true,e.key==='ArrowUp'?'up':'down'); } });
    menu.querySelector('[data-back]').addEventListener('click',()=>hide(true));
    if(inp) inp.addEventListener('input',()=>{ q=inp.value; render(); });
    menu.addEventListener('keydown',e=>{ const os=opts(); const i=os.indexOf(document.activeElement);
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); if(!os.length) return; const d=e.key==='ArrowDown'?1:-1; const n=i<0?(d>0?0:os.length-1):(i+d+os.length)%os.length; os[n].focus(); os[n].scrollIntoView({block:'nearest'}); }
      else if((e.key==='Enter'||e.key===' ')&&i>=0){ e.preventDefault(); pick(os[i]); }
      else if(e.key==='Enter'&&document.activeElement===inp&&os.length){ e.preventDefault(); pick(os[0]); }
      else if(e.key==='Escape'&&!e.defaultPrevented){ e.preventDefault(); hide(true); }
      else if(e.key==='Home'&&i>=0){ e.preventDefault(); os[0].focus(); } else if(e.key==='End'&&i>=0){ e.preventDefault(); os[os.length-1].focus(); } });
    list.addEventListener('click',e=>{ const el=e.target.closest('[role=option]'); if(el) pick(el); });
    wrap.addEventListener('focusout',e=>{ if(isOpen&&e.relatedTarget&&!wrap.contains(e.relatedTarget)) hide(false); });
    root.addEventListener('pointerdown',e=>{ if(isOpen&&!wrap.contains(e.target)) hide(false); });
    paint(); return {el:wrap,paint,hide,get open(){ return isOpen; },btn};
  }

  const surName=su=>RTL?su.ar:su.en;
  const curJuz=()=>{ const v=st.verses[A.idx]; return v?v.juz:juzForPosition(st.surah,1); };
  const ddJuz=Dropdown({key:'juz',icon:()=>'layers',title:()=>T('juzL'),value:()=>curJuz(),label:v=>T('juz',{n:N(v)}),width:'16rem',align:'left',
    items:()=>JUZ_STARTS.map(([s,a],i)=>{ const su=st.list[s-1]; return {value:i+1,label:T('juz',{n:N(i+1)}),sub:T('juzSub',{s:su?surName(su):N(s),r:N(s)+':'+N(a)})}; }),
    onSelect:v=>jumpJuz(+v)});
  const ddRec=Dropdown({key:'rec',icon:()=>'head',title:()=>T('rec'),value:()=>store.reciter,label:v=>{ const r=RECITERS.find(x=>x[0]===v)||RECITERS[0]; return RTL?r[3]:r[2]; },width:'18rem',align:'right',
    items:()=>RECITERS.map((r,i)=>({value:r[0],label:RTL?r[3]:r[1],sub:/warsh/i.test(r[0])?(RTL?'رواية ورش':'Warsh'):/Mujawwad/i.test(r[0])?(RTL?'مجوّد':'Mujawwad'):(RTL?'مرتّل':'Murattal')})),onSelect:v=>setReciter(v)});
  const ddSur=Dropdown({key:'sur',cls:'qs',icon:()=>'book',title:()=>T('sur'),value:()=>st.surah,searchable:true,width:'20rem',align:'right',
    label:v=>{ const su=st.list[v-1]; return su?`${N(su.n)}. ${surName(su)}`:N(v); },
    items:()=>st.list.map(su=>({value:su.n,label:`${N(su.n)}. ${surName(su)}`,sub:`${T('ayahs',{n:N(su.count)})} · ${RTL?su.en:su.ar}`,su})),
    match:(it,q)=>surahMatches(it.su,q),onSelect:v=>setSurah(+v)});
  $('[data-ctl]').append(ddJuz.el,ddRec.el,ddSur.el);

  /* ---------- player bar ---------- */
  const bar=$('[data-bar]');
  bar.innerHTML=`<div class="qgrp"><button type="button" class="qb" data-a="smaller">${ico('minus')}</button><button type="button" class="qb" data-a="bigger">${ico('plus')}</button></div><span class="qdiv"></span>
    <div class="qgrp pl"><button type="button" class="qb" data-a="prevV">${ico('cl','qflip')}</button><button type="button" class="qb" data-a="prevA">${ico('sb','qflip')}</button>
      <button type="button" class="qb qpp" data-a="pp">${ico('play')}</button><button type="button" class="qb" data-a="nextA">${ico('sf','qflip')}</button><button type="button" class="qb" data-a="nextV">${ico('cr','qflip')}</button></div><span class="qdiv"></span>
    <div class="qgrp"><button type="button" class="qb" data-a="bm" aria-pressed="false">${ico('bm')}</button><button type="button" class="qb" data-a="tr" aria-pressed="false">${ico('lang')}</button><button type="button" class="qb" data-a="rep" aria-pressed="false">${ico('rep')}</button><span data-theme-dd></span></div>
    <span class="qdiv"></span><div class="qread" data-read></div>`;
  const ddTheme=Dropdown({key:'theme',compact:true,icon:v=>({white:'sun',sepia:'coffee',dark:'moon'})[v],title:()=>T('theme'),value:()=>store.theme,label:v=>T(v),placement:'top',align:'right',width:'13rem',
    items:()=>THEME_IDS.map(id=>({value:id,label:T(id),icon:({white:'sun',sepia:'coffee',dark:'moon'})[id]})),onSelect:v=>{ store.theme=v; persist(); applyTheme(); }});
  $('[data-theme-dd]').replaceWith(ddTheme.el);
  const B=k=>bar.querySelector(`[data-a="${k}"]`);
  const lab=(b,t)=>{ b.setAttribute('aria-label',t); b.title=t; };
  function paintBar(){ const n=st.verses.length, has=n>0&&!st.loading;
    lab(B('smaller'),T('smaller')); lab(B('bigger'),T('bigger')); B('smaller').disabled=store.fontStep<=0; B('bigger').disabled=store.fontStep>=SIZES.length-1;
    lab(B('prevV'),T('prevV')); lab(B('nextV'),T('nextV')); lab(B('prevA'),T('prevA')); lab(B('nextA'),T('nextA'));
    B('prevV').disabled=!has||A.idx<=0; B('nextV').disabled=!has||A.idx>=n-1; B('prevA').disabled=!has; B('nextA').disabled=!has||A.idx>=n-1;
    const pp=B('pp'); pp.disabled=!has; pp.innerHTML=A.buf&&A.playing?ico('load','qspin'):A.buf?ico('load','qspin'):A.playing?ico('pause'):ico('play'); lab(pp,A.buf?T('buf'):A.playing?T('pause'):T('play')); pp.setAttribute('aria-pressed',String(A.playing));
    const bm=isBm(A.idx); const b=B('bm'); b.innerHTML=ico(bm?'bmc':'bm'); b.setAttribute('aria-pressed',String(bm)); lab(b,bm?T('bmRm'):T('bm')); b.disabled=!has;
    const t=B('tr'); t.setAttribute('aria-pressed',String(st.tr)); lab(t,st.tr?T('trHide'):T('trShow'));
    const r=B('rep'); r.innerHTML=ico(st.repeat==='ayah'?'rep1':'rep'); r.setAttribute('aria-pressed',String(st.repeat!=='off')); lab(r,T('rep',{m:T(st.repeat==='off'?'repOff':st.repeat==='ayah'?'repAyah':'repSurah')}));
    $('[data-read]').innerHTML=has?`${esc(T('ayahOf',{a:N(A.idx+1),t:N(n)}))}<br>${esc(T('juz',{n:N(curJuz())}))}`:'';
    ddJuz.paint(); }
  bar.addEventListener('click',e=>{ const b=e.target.closest('[data-a]'); if(!b||b.disabled) return; const a=b.dataset.a;
    if(a==='smaller'||a==='bigger'){ store.fontStep=Math.max(0,Math.min(SIZES.length-1,store.fontStep+(a==='bigger'?1:-1))); persist(); root.style.setProperty('--ayah-size',SIZES[store.fontStep]+'px'); }
    else if(a==='prevV') stepAyah(-1); else if(a==='nextV') stepAyah(1); else if(a==='prevA') previousAyah(); else if(a==='nextA') nextAyah(); else if(a==='pp') togglePlayback();
    else if(a==='bm') toggleBm(); else if(a==='tr'){ st.tr=!st.tr; renderBody(); toast(st.tr?T('trShown'):T('trHidden')); if(A.playing||A.idx>0) follow(A.idx,false); }
    else if(a==='rep'){ st.repeat=st.repeat==='off'?'ayah':st.repeat==='ayah'?'surah':'off'; toast(T(st.repeat==='off'?'repOffT':st.repeat==='ayah'?'repAyahT':'repSurahT')); }
    paintBar(); });

  /* ---------- bookmarks ---------- */
  const bmKey=i=>{ const v=st.verses[i]; return v?`${st.surah}:${v.n}`:''; };
  const isBm=i=>{ const k=bmKey(i); return !!k&&store.bookmarks.includes(k); };
  function toggleBm(){ const k=bmKey(A.idx); if(!k) return; const i=store.bookmarks.indexOf(k); const v=st.verses[A.idx]; if(i>=0){ store.bookmarks.splice(i,1); if(v&&window.ATHAR_UBM) window.ATHAR_UBM.remove({ed:'majeed',s:st.surah,v:v.n}); toast(T('bmRemoved')); } else { store.bookmarks.push(k); if(v&&window.ATHAR_UBM) window.ATHAR_UBM.add({ed:'majeed',s:st.surah,v:v.n}); toast(T('bmAdded',{n:N(A.idx+1)})); } persist(); }

  /* ---------- canvas ---------- */
  function renderTop(){ const su=st.list[st.surah-1]; if(!su){ $('[data-top]').innerHTML=''; return; }
    const same=latin(su.en)===latin(su.mean);
    $('[data-top]').innerHTML=`<div class="qjz"><i></i><span>${esc(T('juz',{n:N(juzForPosition(st.surah,1))}))}</span><i></i></div>
      <h1 class="qsn" lang="ar" dir="rtl">${esc(su.ar)}</h1><p class="qen">${esc(su.en)}${same?'':` · ${esc(su.mean)}`}</p><p class="qmeta">${esc(T('ayahs',{n:N(su.count)}))} · ${esc(T(su.type==='d'?'d':'k'))}</p>`; }
  function renderBody(){ const body=$('[data-body]');
    if(st.loading){ body.innerHTML=`<div class="qsk" aria-hidden="true">${[92,100,84,97,70,88].map(w=>`<i style="width:${w}%"></i>`).join('')}</div><p class="sr" role="status">${esc(T('loading'))}</p>`; return; }
    if(st.error){ body.innerHTML=`<div class="qerr" role="alert">${ico('alert')}<h2>${esc(T('errT'))}</h2><p>${esc(st.error)}</p><button type="button" class="qbtn" data-retry>${esc(T('retry'))}</button></div>`; return; }
    const showBas=st.surah!==1&&st.surah!==9;
    const bas=showBas?`<p class="qbas" lang="ar" dir="rtl">${BASMALA}</p>`:'';
    if(!st.tr){ body.innerHTML=bas+`<div class="qflow ${showBas?'mt2':'mt10'}" dir="rtl" lang="ar" data-flow>${st.verses.map((v,i)=>`<span class="qa" role="button" tabindex="0" id="qmj-ayah-${v.n}" data-i="${i}" data-active="${i===A.idx}">${esc(v.ar)}&nbsp;${rosette(v.n,esc(T('ayahL',{n:N(v.n)})))}</span>`).join(' ')}</div>`; }
    else body.innerHTML=bas+`<ol class="qvl" data-verses>${st.verses.map((v,i)=>`<li class="qv" id="qmj-ayah-${v.n}" data-i="${i}" data-active="${i===A.idx}"><button type="button" class="qvp" data-vp="${i}">${esc(T('playAyah',{n:N(v.n)}))}</button><p class="qtxt" dir="rtl" lang="ar">${esc(v.ar)}&nbsp;${rosette(v.n,esc(T('ayahL',{n:N(v.n)})))}</p><p class="qtr" dir="ltr" lang="en">${esc(v.en)}</p></li>`).join('')}</ol>`; }
  const nodeAt=i=>$(`[data-body] [data-i="${i}"]`);
  function markActive(){ root.querySelectorAll('[data-body] [data-active="true"]').forEach(n=>n.dataset.active='false'); const n=nodeAt(A.idx); if(n) n.dataset.active='true'; }
  /* bring the ayah's first line to about 30% of the screen; never centre a long ayah */
  function follow(i,smooth){ const n=nodeAt(i); if(!n) return; const r=(n.getClientRects()[0])||n.getBoundingClientRect();
    const top=r.top+root.scrollTop-root.getBoundingClientRect().top-Math.max(96,innerHeight*.3); const far=Math.abs(top-root.scrollTop)>innerHeight*2.5; root.scrollTo({top:Math.max(0,top),behavior:smooth!==false&&!far&&!rm()?'smooth':'auto'}); }
  $('[data-body]').addEventListener('click',e=>{ if(e.target.closest('[data-retry]')){ st.error=''; load(); return; }
    const vp=e.target.closest('[data-vp]'); const n=vp||e.target.closest('[data-i]'); if(!n) return;
    try{ if(!vp&&String(getSelection()||'').trim()) return; }catch(err){}
    const i=+(vp?vp.dataset.vp:n.dataset.i); playAt(i,true); follow(i); });
  $('[data-body]').addEventListener('keydown',e=>{ const n=e.target.closest&&e.target.closest('.qa'); if(!n||(e.key!=='Enter'&&e.key!==' ')) return; e.preventDefault(); const i=+n.dataset.i; playAt(i,true); follow(i); });
  $('[data-aerrx]').addEventListener('click',()=>{ A.err=''; showAudioErr(); });
  $('[data-brand]').addEventListener('click',e=>{ e.preventDefault(); root.scrollTo({top:0,behavior:rm()?'auto':'smooth'}); $('#qmj-top').focus({preventScroll:true}); });
  function showAudioErr(){ const b=$('[data-aerr]'); b.style.display=A.err?'flex':'none'; $('[data-aerrm]').textContent=A.err; }

  /* ---------- audio engine: one element, state read through refs so "ended" never sees stale data ---------- */
  const au=A.el=new Audio(); au.preload='auto';
  const keyFor=i=>{ const v=st.verses[i]; return v?`${store.reciter}|${st.surah}|${v.n}`:''; };
  const H={ playing:()=>{ A.playing=true; A.buf=false; paintBar(); }, pause:()=>{ A.playing=false; paintBar(); }, waiting:()=>{ A.buf=true; paintBar(); }, canplay:()=>{ A.buf=false; paintBar(); },
    error:()=>{ if(!au.getAttribute('src')) return; A.playing=false; A.buf=false; A.err=T('audErr'); showAudioErr(); paintBar(); },
    ended:()=>{ const n=st.verses.length; if(!n) return; if(st.repeat==='ayah') return playAt(A.idx,true,true); if(A.idx<n-1){ playAt(A.idx+1,true); follow(A.idx); return; }
      if(st.repeat==='surah'){ playAt(0,true); follow(0); return; } A.playing=false; A.buf=false; paintBar(); } };
  for(const k in H) au.addEventListener(k,H[k]);
  function startPlayback(){ A.buf=true; paintBar(); let p; try{ p=au.play(); }catch(e){ p=Promise.reject(e); }
    return Promise.resolve(p).catch(e=>{ if(e&&e.name==='AbortError') return; A.playing=false; A.buf=false; A.err=T('startErr'); showAudioErr(); paintBar(); }); }
  let seq=0;
  function playAt(i,autoplay,again){ const v=st.verses[i]; if(!v) return Promise.resolve(); A.idx=i; A.err=''; showAudioErr(); markActive(); remember(); paintBar();
    if(typeof ctx.ayahAudio!=='function'){ A.err=T('noAud'); showAudioErr(); return Promise.resolve(); }
    const k=keyFor(i), my=++seq;
    const ready=k!==A.key?(A.key=k, Promise.resolve(ctx.ayahAudio(au,store.reciter,st.surah,v.n))):Promise.resolve();
    return ready.then(()=>{ if(my!==seq) return; if(!au.getAttribute('src')){ A.err=T('noAud'); showAudioErr(); return; } if(k===A.key){ try{ au.currentTime=0; }catch(e){} }
      if(autoplay) return startPlayback(); A.buf=false; paintBar(); }).catch(()=>{ A.err=T('audErr'); showAudioErr(); }); }
  function togglePlayback(){ if(A.playing){ au.pause(); return; } if(!au.getAttribute('src')||A.key!==keyFor(A.idx)) { playAt(A.idx,true); follow(A.idx); } else startPlayback(); }
  function select(i){ if(!st.verses[i]) return; A.idx=i; markActive(); remember(); paintBar(); }
  function nextAyah(){ const n=st.verses.length; if(A.idx<n-1){ playAt(A.idx+1,true); follow(A.idx); } }
  function previousAyah(){ const i=Math.max(0,A.idx-1); playAt(i,true); follow(i); }
  function stepAyah(d){ const i=A.idx+d; if(i<0||i>=st.verses.length) return; if(A.playing) playAt(i,true); else select(i); follow(i); }
  function resetAudio(){ seq++; try{ au.pause(); }catch(e){} au.removeAttribute('src'); try{ au.load(); }catch(e){} A.key=''; A.idx=0; A.playing=false; A.buf=false; }
  function remember(){ const v=st.verses[A.idx]; if(!v) return; store.last=[st.surah,v.n]; persist(); }

  /* ---------- surah, reciter and juz changes ---------- */
  function load(){ st.loading=true; st.verses=[]; renderBody(); paintBar();
    const p=st.D?Promise.resolve(st.D):Promise.resolve(ctx.loadQuran?ctx.loadQuran():window.QURAN_DATA);
    return p.then(D=>{ if(!D||!D.length) throw new Error('no data'); st.D=D; if(!st.list.length){ st.list=surahList(D); ddSur.paint(); }
      st.verses=surahVerses(D,st.surah); st.loading=false; st.error=''; renderTop(); renderBody();
      if(st.pending!=null){ const i=Math.max(0,Math.min(st.verses.length-1,st.pending)); st.pending=null; A.idx=i; markActive(); requestAnimationFrame(()=>follow(i,false)); }
      paintBar(); ddSur.paint(); })
      .catch(()=>{ st.loading=false; st.error=T('errM'); if(!st.list.length) toast(T('listErr')); renderBody(); paintBar(); }); }
  function setSurah(n){ if(!(n>=1&&n<=114)) return; resetAudio(); st.surah=n; st.verses=[]; renderTop(); const p=load(); if(st.pending==null) root.scrollTo({top:0}); remember(); return p; }
  function setReciter(id){ if(!RECITERS.some(r=>r[0]===id)) return; const was=A.playing; store.reciter=id; persist(); ddRec.paint();
    if(was){ playAt(A.idx,true); } else { A.key=''; } }
  function jumpJuz(j){ const s=JUZ_STARTS[j-1]; if(!s) return; const [js,ja]=s;
    if(js===st.surah&&st.verses.length){ const i=ja-1; if(A.playing) playAt(i,true); else select(i); follow(i); }
    else { st.pending=ja-1; setSurah(js); } }

  function close(){ if(!OPEN||OPEN.root!==root) return; OPEN=null; clearTimeout(tT); for(const k in H) au.removeEventListener(k,H[k]); try{ au.pause(); }catch(e){} au.removeAttribute('src'); try{ au.load(); }catch(e){}
    if(meta&&metaWas!=null) meta.setAttribute('content',metaWas); root.remove(); try{ ctx.onClose&&ctx.onClose(); }catch(e){} }
  root.addEventListener('click',e=>{ if(e.target.closest('[data-x]')&&!e.defaultPrevented) close(); });

  document.body.appendChild(root); paintBar(); renderTop(); load();
  setTimeout(()=>{ const x=root.querySelector('[data-x]'); if(x&&!root.contains(document.activeElement)) x.focus({preventScroll:true}); },60);

  /* ---------- continuous reading: the whole Qur'an from Al-Fatihah to An-Nas in one scroll ---------- */
  const CT={on:false,s:0,v:0,last:0,obs:null};
  const contBox=document.createElement('div'); contBox.setAttribute('data-cont',''); contBox.style.display='none'; $('main').insertBefore(contBox,$('.qfoot'));
  const csur=n=>{ const v=surahVerses(st.D,n), su=st.list[n-1]||{ar:'',en:''}; return `<section data-cs="${n}" class="qcs"><div class="qjz" style="margin-top:18px"><i></i><span>${esc(su.ar)}</span><i></i></div>${n!==1&&n!==9?`<p class="qbas" lang="ar" dir="rtl" style="margin:6px 0">${BASMALA}</p>`:''}<div class="qflow mt2" dir="rtl" lang="ar">${v.map(x=>`<span class="qa" role="button" tabindex="0" data-active="false" data-cv="${n}:${x.n}">${esc(x.ar)}&nbsp;${rosette(x.n,esc(T('ayahL',{n:N(x.n)})))}</span>`).join(' ')}</div></section>`; };
  const cappend=()=>{ if(CT.last>=114) return; CT.last++; contBox.insertAdjacentHTML('beforeend',csur(CT.last)); };
  const cvisible=()=>{ const s=[...contBox.querySelectorAll('[data-cv]')].find(n=>n.getBoundingClientRect().bottom>90); return s?s.dataset.cv.split(':').map(Number):[CT.first||1,1]; };
  function cmark(){ contBox.querySelectorAll('[data-active="true"]').forEach(n=>n.dataset.active='false'); const n=contBox.querySelector(`[data-cv="${CT.s}:${CT.v}"]`); if(n){ n.dataset.active='true'; const r=n.getBoundingClientRect(); if(r.top<80||r.bottom>innerHeight-90) root.scrollTo({top:root.scrollTop+r.top-innerHeight/3,behavior:'smooth'}); } }
  function cplay(s,v){ CT.s=s; CT.v=v; while(CT.last<s) cappend(); cmark(); store.last=[s,v]; persist(); A.key=''; A.playing=true; Promise.resolve(ctx.ayahAudio(au,store.reciter,s,v)).then(()=>au.play()).catch(()=>{ A.playing=false; toast(T('audErr')); }); }
  const cended=()=>{ if(!CT.on||!A.playing) return; const n=st.D[CT.s-1][4].length; if(CT.v<n) cplay(CT.s,CT.v+1); else if(CT.s<114) cplay(CT.s+1,1); else A.playing=false; };
  au.addEventListener('ended',cended);
  const sentinel=document.createElement('div'); sentinel.style.height='1px';
  function contOn(){ if(!st.D) return toast(T('loading')); CT.on=true; store.cont=true; persist(); resetAudio(); CT.first=1; CT.last=0; contBox.innerHTML=''; const target=st.surah; for(let i=0;i<Math.max(2,target+1);i++) cappend();
    contBox.appendChild(sentinel); st.verses=[]; $('[data-top]').style.display='none'; $('[data-body]').style.display='none'; contBox.style.display='';
    CT.obs=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ cappend(); cappend(); contBox.appendChild(sentinel); } },{root,rootMargin:'1200px'}); CT.obs.observe(sentinel);
    requestAnimationFrame(()=>{ const t=contBox.querySelector(`[data-cs="${target}"]`); if(t) root.scrollTo({top:t.offsetTop-60}); }); paintBar(); fixPP(); contBtn(); toast(RTL?'العرض المستمر لكل القرآن':'Continuous reading of the whole Qur’an'); }
  function contOff(){ const [s,v]=cvisible(); CT.on=false; store.cont=false; persist(); if(CT.obs) CT.obs.disconnect(); try{ au.pause(); }catch(e){} contBox.style.display='none'; contBox.innerHTML=''; $('[data-top]').style.display=''; $('[data-body]').style.display=''; st.pending=v-1; setSurah(s); contBtn(); }
  function fixPP(){ if(!CT.on) return; const pp=$('[data-a="pp"]'); if(pp){ pp.disabled=false; pp.innerHTML=ico(A.playing?'pause':'play'); } }
  au.addEventListener('playing',()=>setTimeout(fixPP)); au.addEventListener('pause',()=>{ if(CT.on){ A.playing=false; setTimeout(fixPP); } });
  root.addEventListener('click',e=>{ if(!CT.on) return; const pp=e.target.closest('[data-a="pp"]'); if(pp){ e.stopPropagation(); e.preventDefault(); if(A.playing){ A.playing=false; au.pause(); } else { const [s,v]=CT.s?[CT.s,CT.v]:cvisible(); cplay(s,v); } return fixPP(); }
    const a=e.target.closest('[data-cv]'); if(a){ e.stopPropagation(); const [s,v]=a.dataset.cv.split(':').map(Number); cplay(s,v); fixPP(); } },true);
  const cbtn=document.createElement('button'); cbtn.type='button'; cbtn.className='qb'; cbtn.setAttribute('data-qcont',''); const contBtn=()=>{ cbtn.textContent='∞'; cbtn.title=cbtn.ariaLabel=CT.on?(RTL?'عرض سورة واحدة':'One surah at a time'):(RTL?'عرض كل القرآن بشكل مستمر':'Read the whole Qur’an continuously'); cbtn.style.background=CT.on?'var(--q-strong)':''; };
  contBtn(); (root.querySelector('.qfs')||root.querySelector('.qhi')).prepend(cbtn); cbtn.addEventListener('click',e=>{ e.stopPropagation(); CT.on?contOff():contOn(); });
  if(store.cont){ const w=setInterval(()=>{ if(st.D&&st.list.length){ clearInterval(w); contOn(); } },150); setTimeout(()=>clearInterval(w),8000); }
  OPEN={ root, close, state:()=>({surah:st.surah,idx:A.idx,playing:A.playing,buf:A.buf,repeat:st.repeat,tr:st.tr,err:A.err,key:A.key,juz:curJuz(),count:st.verses.length,loading:st.loading,error:st.error,store:JSON.parse(JSON.stringify(store))}),
    setSurah, setReciter, jumpJuz, playAt, togglePlayback, stepAyah, nextAyah, previousAyah, select, audio:au, follow };
  return OPEN;
}

window.ATHAR_QMJ={ open, get current(){ return OPEN; }, toArabicDigits, juzForPosition, stripBasmala, surahMatches, surahList, surahVerses, RECITERS, JUZ_STARTS, BASMALA, SIZES, THEMES, STR };
})();
