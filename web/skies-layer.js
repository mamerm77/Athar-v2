// Living Skies Layer for ATHAR-v4 (zero-build ES module)
// Renders continuous 24h sky, sun/moon/stars, clouds, birds, biome mountains & trees,
// mosque congregation (arriving -> praying -> leaving), wind, rain, and fog.

(function initAtharSkies() {
  const isReduced = () => document.body.classList.contains('nomotion');

  const bgCanvas = document.createElement('canvas');
  bgCanvas.id = 'skiesBgCanvas';
  Object.assign(bgCanvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '0'
  });

  const fgCanvas = document.createElement('canvas');
  fgCanvas.id = 'skiesFgCanvas';
  Object.assign(fgCanvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '0'
  });

  document.body.appendChild(bgCanvas);
  document.body.appendChild(fgCanvas);

  const bgCtx = bgCanvas.getContext('2d');
  const fgCtx = fgCanvas.getContext('2d');
  if (!bgCtx || !fgCtx) return;

  let w = 0;
  let h = 0;
  const resize = () => {
    w = bgCanvas.width = fgCanvas.width = window.innerWidth;
    h = bgCanvas.height = fgCanvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const clouds = [
    { x: -160, y: 64, scale: 4.1, speed: 1.1, alpha: 0.88 },
    { x: 110, y: 118, scale: 4.8, speed: 0.75, alpha: 0.82 },
    { x: 260, y: 48, scale: 3.8, speed: 1.35, alpha: 0.78 },
    { x: -60, y: 178, scale: 4.5, speed: 0.6, alpha: 0.72 },
    { x: 200, y: 214, scale: 3.9, speed: 0.9, alpha: 0.68 },
    { x: 40, y: 148, scale: 3.6, speed: 1.0, alpha: 0.74 }
  ];

  const birds = Array.from({ length: 22 }, (_, i) => ({
    x: (i / 22) * 440,
    y: 88 + (i % 6) * 28 + Math.sin(i * 1.3) * 18,
    speed: 16 + (i % 4) * 6,
    flapOffset: i * 0.9,
    scale: 0.68 + (i % 3) * 0.24,
    vy: ((i % 3) - 1) * 4.0
  }));

  const drops = Array.from({ length: 65 }, () => ({
    x: Math.random() * 440,
    y: Math.random() * 900,
    l: 12 + Math.random() * 14,
    s: 7 + Math.random() * 5
  }));

  const stars = Array.from({ length: 125 }, () => ({
    x: Math.random() * 400,
    y: Math.random() * 420,
    r: Math.random() * 1.45 + 0.35,
    a: Math.random() * Math.PI * 2,
    tw: 0.6 + Math.random() * 1.4
  }));

  const walkers = Array.from({ length: 10 }, (_, i) => ({
    offset: (i % 5) / 5,
    side: i % 2 === 0 ? 'left' : 'right',
    isWoman: i % 3 === 1,
    speed: 0.012 + (i % 3) * 0.0025,
    bob: i * 1.4
  }));

  const IQAMAH_OFFSETS = { fajr: 25, dhuhr: 20, asr: 20, maghrib: 5, isha: 20 };
  const PRAYERS = [
    { id: 'fajr', name: 'Fajr', min: 5 * 60 + 38 },
    { id: 'dhuhr', name: 'Dhuhr', min: 12 * 60 + 20 },
    { id: 'asr', name: 'Asr', min: 15 * 60 + 19 },
    { id: 'maghrib', name: 'Maghrib', min: 17 * 60 + 39 },
    { id: 'isha', name: 'Isha', min: 19 * 60 + 9 }
  ];

  function drawCloud(ctx, x, y, scale, alpha, isDark) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const puffs = [
      [-42, 12, 28, 0.78], [-14, 4, 36, 0.94], [18, -4, 42, 1.0],
      [50, 2, 38, 0.96], [82, 8, 34, 0.88], [110, 14, 26, 0.74],
      [12, 18, 36, 0.84], [56, 18, 34, 0.82]
    ];
    puffs.forEach(([px, py, r, weight]) => {
      const grad = ctx.createRadialGradient(px - r * 0.15, py - r * 0.28, r * 0.1, px, py, r);
      const a = Math.min(0.95, alpha * weight);
      if (isDark) {
        grad.addColorStop(0, `rgba(210, 216, 228, ${a})`);
        grad.addColorStop(0.55, `rgba(148, 156, 174, ${a * 0.72})`);
        grad.addColorStop(1, 'rgba(110, 118, 136, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
        grad.addColorStop(0.6, `rgba(242, 246, 252, ${a * 0.68})`);
        grad.addColorStop(1, 'rgba(220, 230, 244, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawBird(ctx, x, y, scale, wingPhase, color) {
    const flap = Math.sin(wingPhase) * 5.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-9, flap);
    ctx.quadraticCurveTo(-4, -4 - flap * 0.4, 0, 0);
    ctx.quadraticCurveTo(4, -4 - flap * 0.4, 9, flap);
    ctx.stroke();
    ctx.restore();
  }

  function drawDatePalm(ctx, x, y, hTree, sway, color) {
    ctx.save();
    ctx.translate(x, y);
    const tipX = sway * 10;
    const tipY = -hTree;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(tipX * 0.35, -hTree * 0.52, tipX, tipY);
    ctx.stroke();
    ctx.translate(tipX, tipY);
    ctx.lineWidth = 2.2;
    [-2.6, -2.0, -1.2, -0.45, 0.35, 1.1].forEach((a, idx) => {
      const windBend = sway * (0.28 + (idx % 2) * 0.14);
      const len = 20 + (idx % 2) * 5;
      const ex = Math.cos(a + windBend) * len;
      const ey = Math.sin(a + windBend) * len * 0.65 + 7;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(ex * 0.55, ey - 8, ex, ey);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawPerson(ctx, x, y, isWoman, color, bob) {
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, -13, isWoman ? 2.5 : 2.1, 0, Math.PI * 2);
    ctx.fill();
    if (isWoman) {
      ctx.beginPath();
      ctx.moveTo(-2.2, -10.5);
      ctx.lineTo(2.2, -10.5);
      ctx.lineTo(3.8, 0);
      ctx.lineTo(-3.8, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.roundRect(-2.3, -10.5, 4.6, 10.5, 1.5);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPrayingPerson(ctx, x, y, phase, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    const p = phase % 1;
    if (p < 0.45) {
      ctx.beginPath(); ctx.arc(0, -13, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-2.2, -10.5, 4.4, 10.5, 1.4); ctx.fill();
    } else if (p < 0.72) {
      ctx.beginPath(); ctx.arc(4.2, -8.5, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-2.5, -9, 6.2, 3.2, 1.3); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-2.2, -6.5, 3, 6.5, 1); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(5.5, -2.5, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0.5, -3.5, 4.8, 2.6, 0.18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  let t = 0;
  let lastFrame = 0;
  function loop(ts = 0) {
    if (!isReduced()) requestAnimationFrame(loop);
    if (document.hidden || window.ATHAR_SKIES?.paused) return;
    if (ts - lastFrame < 32) return; // ~30fps battery-friendly cap
    lastFrame = ts;

    if (!isReduced()) t += 0.02;
    bgCtx.clearRect(0, 0, w, h);
    fgCtx.clearRect(0, 0, w, h);

    // Hide competing .mesh/.orb layers when skies is active
    const bgEl = document.getElementById('bg');
    if (bgEl) {
      bgEl.querySelectorAll('.mesh, .orb').forEach((el) => {
        el.style.display = 'none';
      });
    }

    const d = new Date();
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('athar.v2') || 'null'); } catch (e) {}
    const isHC = document.body.classList.contains('hc') || (saved && saved.theme === 'noor_contrast');
    bgCanvas.style.display = isHC ? 'none' : '';
    fgCanvas.style.display = isHC ? 'none' : '';
    if (isHC || (saved && saved.reduceMotion)) return;
    const simOverride = window.ATHAR_SKIES?.simMinute;
    const now = typeof simOverride === 'number' ? simOverride : d.getHours() * 60 + d.getMinutes();
    const weather = window.ATHAR_SKIES?.weather || 'clear';
    const livePrayers = window.ATHAR_SKIES?.prayers || PRAYERS;
    const isNight = now >= 17 * 60 + 39 || now < 5 * 60 + 38;
    const sunriseM = 7 * 60;
    const dhuhrM = 12 * 60 + 20;
    const maghribM = 17 * 60 + 39;

    // Stars at night
    if (isNight) {
      stars.forEach((s) => {
        const sx = (s.x / 400) * w;
        const sy = (s.y / 420) * (h * 0.54);
        const twinkle = isReduced() ? 0.8 : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.tw + s.a));
        bgCtx.fillStyle = `rgba(248, 250, 255, ${(twinkle * 0.85).toFixed(2)})`;
        bgCtx.beginPath();
        bgCtx.arc(sx, sy, s.r, 0, Math.PI * 2);
        bgCtx.fill();
      });
    }

    // Clouds
    if (weather === 'cloud' || weather === 'rain') {
      clouds.forEach((cl) => {
        const span = w + 240;
        const cx = (((cl.x + t * cl.speed) % span) + span) % span - 120;
        drawCloud(bgCtx, cx, cl.y, cl.scale, cl.alpha, weather === 'rain' || isNight);
      });
    }

    // Birds after Sunrise (R->L) and before Maghrib (L->R / multi-dir)
    const afterSunrise = now >= sunriseM && now < dhuhrM;
    const beforeMaghrib = now >= maghribM - 75 && now <= maghribM + 10;
    if (afterSunrise || beforeMaghrib) {
      const birdColor = isNight ? 'rgba(255, 242, 224, 0.72)' : 'rgba(28, 32, 42, 0.62)';
      birds.forEach((b, idx) => {
        const span = w + 80;
        const bx = afterSunrise
          ? span - ((b.x + t * b.speed) % span) - 40
          : (idx % 3 === 0 ? span - ((b.x + t * b.speed * 0.85) % span) - 40 : ((b.x + t * b.speed) % span) - 40);
        const by = b.y + Math.sin(t * 1.4 + b.flapOffset) * 7;
        drawBird(bgCtx, bx, by, b.scale, t * 5.2 + b.flapOffset, birdColor);
      });
    }

    // Curved mountains + left/right Date palms in background
    const horizonY = Math.min(h * 0.62, 460);
    bgCtx.fillStyle = isNight ? 'rgba(48, 38, 62, 0.46)' : 'rgba(148, 108, 86, 0.28)';
    bgCtx.beginPath();
    bgCtx.moveTo(0, horizonY);
    bgCtx.bezierCurveTo(w * 0.08, horizonY - 110, w * 0.16, horizonY - 118, w * 0.24, horizonY - 82);
    bgCtx.bezierCurveTo(w * 0.34, horizonY - 148, w * 0.48, horizonY - 94, w * 0.62, horizonY - 134);
    bgCtx.bezierCurveTo(w * 0.78, horizonY - 146, w * 0.9, horizonY - 128, w, horizonY - 104);
    bgCtx.lineTo(w, horizonY);
    bgCtx.closePath();
    bgCtx.fill();

    const palmColor = isNight ? 'rgba(22, 18, 30, 0.84)' : 'rgba(56, 46, 36, 0.76)';
    const windStrength = weather === 'rain' ? 1.4 : weather === 'cloud' ? 1.0 : 0.45;
    const sway = Math.sin(t * 1.3) * windStrength;
    [0.04, 0.09, 0.14, 0.19, 0.81, 0.86, 0.91, 0.96].forEach((rx, idx) => {
      drawDatePalm(bgCtx, w * rx, horizonY, 44 + (idx % 3) * 8, sway, palmColor);
    });

    // Foreground: Congregation silhouettes (arriving -> praying -> leaving)
    let ftMode = 'quiet';
    let ftIntensity = 0;
    for (const p of livePrayers) {
      const iq = IQAMAH_OFFSETS[p.id] ?? 20;
      const delta = now - p.min;
      if (delta >= -10 && delta < iq) {
        ftMode = 'arriving';
        ftIntensity = 0.85;
        break;
      }
      if (delta >= iq && delta < iq + 10) {
        ftMode = 'praying';
        ftIntensity = 1;
        break;
      }
      if (delta >= iq + 10 && delta <= iq + 25) {
        ftMode = 'leaving';
        ftIntensity = 1 - (delta - (iq + 10)) / 15;
        break;
      }
    }

    // Show congregation (men/women moving & praying) on Today page ONLY when a mosque is visible
    const isTodayHash = !location.hash || /^#\/?(today|home)?$/i.test(location.hash);
    const hasVisibleMosque = !!document.querySelector('#bg .art, .mosque, [data-mosque], #todayMosqueStage, #todayMosqueCardBackdrop');
    const showCongregation = isTodayHash && hasVisibleMosque;

    if (showCongregation && ftMode !== 'quiet' && ftIntensity > 0.02) {
      const personColor = 'rgba(12, 14, 20, 0.92)';
      const gateX = w * 0.5;
      if (ftMode === 'praying') {
        const phase = isReduced() ? 0.2 : (t * 0.14) % 1;
        [0.25, 0.32, 0.39, 0.46, 0.53, 0.6, 0.67, 0.74].forEach((rx) => {
          drawPrayingPerson(fgCtx, w * rx, horizonY, phase, personColor);
        });
      } else {
        const count = Math.max(2, Math.round(walkers.length * ftIntensity));
        for (let i = 0; i < count; i++) {
          const wk = walkers[i];
          const progress = (t * wk.speed * 8 + wk.offset) % 1;
          const px =
            ftMode === 'arriving'
              ? wk.side === 'left'
                ? progress * (gateX - 10)
                : w - progress * (w - gateX - 10)
              : wk.side === 'left'
                ? gateX - 8 - progress * (gateX - 8)
                : gateX + 8 + progress * (w - gateX - 8);
          const bob = isReduced() ? 0 : Math.sin(t * 6.5 + wk.bob) * 1.1;
          drawPerson(fgCtx, px, horizonY, wk.isWoman, personColor, bob);
        }
      }
    }

    // Foreground: Rain
    if (weather === 'rain' && !isReduced()) {
      fgCtx.save();
      const windX = -1.2 - Math.sin(t * 0.6) * 0.8;
      fgCtx.strokeStyle = 'rgba(255,255,255,0.42)';
      fgCtx.lineWidth = 1.2;
      fgCtx.lineCap = 'round';
      drops.forEach((d) => {
        fgCtx.beginPath();
        fgCtx.moveTo(d.x, d.y);
        fgCtx.lineTo(d.x + windX * 3.5, d.y + d.l);
        fgCtx.stroke();
        d.y += d.s;
        d.x += windX;
        if (d.y > h) {
          d.y = -20;
          d.x = Math.random() * (w + 80);
        }
      });
      fgCtx.restore();
    }
  }

  loop();
})();
