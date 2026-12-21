// ATHAR-v4 — Periodic Social Media Sharing & Occasion Cards Scheduler
(function () {
  'use strict';

  const KEY = 'athar.share.schedules.v1';
  const DEFAULTS = [
    { id: 'daily_ayah', title: 'آية اليوم · Ayah of the Day', freq: 'daily', time: '08:00', occasion: 'normal', enabled: true },
    { id: 'jumuah_card', title: 'بطاقة الجمعة · Jumu\'ah Card', freq: 'weekly', time: '10:00', occasion: 'jumuah', enabled: true }
  ];

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : DEFAULTS.slice();
    } catch (e) {
      return DEFAULTS.slice();
    }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }

  let host = null;

  function sampleText(item) {
    if (item.occasion === 'jumuah') return 'جمعة مباركة 🌿 — تقبل الله طاعتكم، ولا تنسوا قراءة سورة الكهف والصلاة على النبي ﷺ.\n#أثر #ATHAR';
    if (item.occasion === 'ramadan') return 'رمضان كريم 🌙 — آية وذكر يومي من تطبيق أثر.\n#رمضان #أثر #ATHAR';
    return '﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾ — الرعد 28\nمشاركة من تطبيق أثر · ATHAR';
  }

  function render() {
    if (!host || host.classList.contains('hidden')) return;
    const list = load();
    const cards = list.map((it, idx) => `
      <div style="border-radius:16px;padding:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.06);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:13px;">${it.title}</strong>
          <button data-sc-toggle="${idx}" style="padding:4px 10px;border-radius:999px;border:0;font-size:11px;font-weight:700;cursor:pointer;${it.enabled?'background:var(--accent,#E8BC52);color:#1E1B16;':'background:rgba(255,255,255,0.14);color:inherit;'}">${it.enabled?'مفعّل':'متوقف'}</button>
        </div>
        <div style="font-size:11.5px;opacity:0.75;">التكرار: ${it.freq} · الوقت: ${it.time} · المناسبة: ${it.occasion}</div>
        <div style="display:flex;gap:6px;">
          <button data-sc-share="${idx}" style="flex:1;padding:7px;border-radius:999px;border:0;background:var(--accent,#E8BC52);color:#1E1B16;font-size:11.5px;font-weight:700;cursor:pointer;">مشاركة الآن / نسخ</button>
          <button data-sc-del="${idx}" style="padding:7px 12px;border-radius:999px;border:0;background:rgba(255,80,80,0.2);color:#fca5a5;font-size:11.5px;cursor:pointer;">حذف</button>
        </div>
      </div>`).join('');

    host.innerHTML = `
      <div style="position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;background:var(--pageBg,#0f141e);color:var(--pageInk,#f8fafc);direction:rtl;">
        <header style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--sheetBg,rgba(12,16,24,0.92));border-bottom:1px solid rgba(255,255,255,0.12);">
          <button id="scCloseBtn" style="padding:6px 10px;border-radius:999px;border:0;background:rgba(255,255,255,0.14);color:inherit;cursor:pointer;">✕ رجوع</button>
          <strong style="font-size:13.5px;">جدولة المنشورات وبطاقات المشاركة</strong>
          <span style="width:48px;"></span>
        </header>
        <div style="flex:1;overflow:auto;padding:14px;max-width:680px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:12px;">
          <form id="scAddForm" style="border-radius:16px;padding:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.05);display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input id="scTitle" required placeholder="عنوان البطاقة (مثال: ذكر الصباح)" style="grid-column:1 / -1;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:inherit;font-size:12px;" />
            <select id="scFreq" style="padding:7px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:inherit;font-size:12px;">
              <option value="hourly">كل ساعة</option>
              <option value="daily" selected>يومياً</option>
              <option value="weekly">أسبوعياً</option>
            </select>
            <input id="scTime" type="time" value="08:00" style="padding:7px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:inherit;font-size:12px;" />
            <select id="scOccasion" style="grid-column:1 / -1;padding:7px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:inherit;font-size:12px;">
              <option value="normal">عادي (آية / ذكر)</option>
              <option value="jumuah">الجمعة</option>
              <option value="ramadan">رمضان</option>
              <option value="eid">العيد</option>
              <option value="white_days">الأيام البيض</option>
            </select>
            <button type="submit" style="grid-column:1 / -1;padding:9px;border-radius:999px;border:0;background:var(--accent,#E8BC52);color:#1E1B16;font-weight:700;font-size:12.5px;cursor:pointer;">+ إضافة جدولة</button>
          </form>
          ${cards}
        </div>
      </div>
    `;

    host.querySelector('#scCloseBtn')?.addEventListener('click', () => { host.classList.add('hidden'); host.style.display = 'none'; });
    host.querySelector('#scAddForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = host.querySelector('#scTitle').value.trim();
      const freq = host.querySelector('#scFreq').value;
      const time = host.querySelector('#scTime').value;
      const occasion = host.querySelector('#scOccasion').value;
      if (!title) return;
      const next = load();
      next.unshift({ id: 's' + Date.now(), title, freq, time, occasion, enabled: true });
      save(next);
      render();
    });
    host.querySelectorAll('[data-sc-toggle]').forEach((b) => {
      b.addEventListener('click', () => {
        const next = load();
        const i = Number(b.getAttribute('data-sc-toggle'));
        if (next[i]) { next[i].enabled = !next[i].enabled; save(next); render(); }
      });
    });
    host.querySelectorAll('[data-sc-del]').forEach((b) => {
      b.addEventListener('click', () => {
        const next = load();
        next.splice(Number(b.getAttribute('data-sc-del')), 1);
        save(next);
        render();
      });
    });
    host.querySelectorAll('[data-sc-share]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = load()[Number(b.getAttribute('data-sc-share'))];
        const text = sampleText(item);
        if (navigator.share) navigator.share({ title: item.title, text }).catch(() => {});
        else navigator.clipboard?.writeText(text).catch(() => {});
      });
    });
  }

  function open() {
    if (!host) {
      host = document.createElement('div');
      host.id = 'atharShareScheduler';
      document.body.appendChild(host);
    }
    host.classList.remove('hidden');
    host.style.display = 'block';
    render();
  }

  window.ATHAR_SHARE_SCHEDULER = { open, close: () => { if (host) { host.classList.add('hidden'); host.style.display = 'none'; } } };
})();
