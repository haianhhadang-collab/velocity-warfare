// V265/V266: Auto aim + special weapons ("Arsenal") for Velocity Warfare. V266: rival AI cars use specials too.
// - Auto aim: while the player fires, bullets bend toward the nearest rival in front of the car.
//   The lock holds while fire is held; it is released after ~0.45 s without firing (or when the
//   target is destroyed / out of reach), and the next burst locks onto the nearest rival again.
// - Special weapons: weapon crates appear on the road, and a correct word-gate answer also gives one.
//   Specials fire together with the normal gun (they do not use bullets) while charges last:
//   🚀 homing missile · ✨ seeker volley · 💥 cluster bomb · 🔥 fire shell · ❄️ ice shell.
// Hooks wrap existing globals (fire, stepShot371, drawTracer78, checkpointGuide122, drawVehicles69,
// collectPickups217, setup, endRace); race physics and AI are otherwise unchanged.
(function () {
  'use strict';
  if (typeof fire !== 'function' || typeof stepShot371 !== 'function') return;
  const L = (vi, en) => (typeof L28 === 'function' ? L28(vi, en) : en);
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const KEY = 'vw.autoAim265';

  // ---------- weapon table ----------
  const W = {
    missile: { icon: '🚀', vi: 'Tên lửa đuổi', en: 'Homing missile', charges: 4, cool: .85, speed: 330, life: 2.6, turn: 3.4, color: '#ff8a3c' },
    seeker:  { icon: '✨', vi: 'Đạn đuổi',     en: 'Seeker rounds',  charges: 6, cool: .55, speed: 470, life: 1.5, turn: 2.6, color: '#7df9ff' },
    cluster: { icon: '💥', vi: 'Đạn chùm',     en: 'Cluster bomb',   charges: 3, cool: 1.0, speed: 380, life: .85, turn: 0,   color: '#ffd84a' },
    flame:   { icon: '🔥', vi: 'Đạn lửa',      en: 'Fire shell',     charges: 5, cool: .7,  speed: 430, life: 1.4, turn: .9,  color: '#ff5a24' },
    ice:     { icon: '❄️', vi: 'Đạn băng',     en: 'Ice shell',      charges: 5, cool: .7,  speed: 430, life: 1.4, turn: .9,  color: '#8fd8ff' }
  };
  const ORDER = ['missile', 'seeker', 'cluster', 'flame', 'ice'];
  const name = t => W[t].icon + ' ' + L(W[t].vi, W[t].en);

  const A = {
    ai: true,
    on: false, aim: true, lastT: null,
    target: null, idle: 9, firing: false,
    inv: {}, cur: null, cool: 0,
    crate: null, crateCool: 6,
    patches: [], frost: [], bomblets: [], trails: []
  };
  try { A.aim = localStorage.getItem(KEY) !== 'off'; } catch (_) {}

  const active = () => A.on && state === 'race' && count <= 0 && player && !player.finished;
  const isRival = o => o && o !== player && !o.finished && !(o.dead > 0);

  // ---------- auto aim ----------
  const RANGE = 560, LOSE = 780, CONE = .62, KEEP_CONE = 1.05, IDLE_RELEASE = .45;
  function frontInfo(c, o) {
    const dx = o.x - c.x, dy = o.y - c.y;
    return { d: Math.hypot(dx, dy), da: Math.abs(wrapA(Math.atan2(dy, dx) - c.a)) };
  }
  function pickTarget(c, range = RANGE, cone = CONE) {
    let best = null, bd = Infinity;
    for (const o of cars) {
      if (!isRival(o)) continue;
      const f = frontInfo(c, o);
      if (f.d > range || f.d < 30 || f.da > cone) continue;
      if (f.d < bd) { bd = f.d; best = o; }
    }
    return best;
  }
  function targetOk(c, o) {
    if (!isRival(o)) return false;
    const f = frontInfo(c, o);
    return f.d <= LOSE && f.da <= KEEP_CONE;
  }
  function ensureTarget() {
    if (A.target && !targetOk(player, A.target)) A.target = null;
    if (!A.target) A.target = pickTarget(player);
    return A.target;
  }
  function leadAngle(from, o, speed) {
    const d = Math.hypot(o.x - from.x, o.y - from.y), t = clampN(d / Math.max(150, speed), 0, 1.2);
    const v = o.v || 0, a = o.a || 0;
    return Math.atan2(o.y + Math.sin(a) * v * t - from.y, o.x + Math.cos(a) * v * t - from.x);
  }

  // ---------- specials: launch ----------
  function launch(c, type) {
    const w = W[type], tgt = A.target && targetOk(c, A.target) ? A.target : pickTarget(c, 760, 1.25);
    const shotsOut = type === 'seeker' ? [-.14, 0, .14] : [0];
    for (const off of shotsOut) {
      let a = c.a + off;
      if (tgt && A.aim) { const la = leadAngle(c, tgt, w.speed + (c.v || 0)); if (Math.abs(wrapA(la - c.a)) < .7) a = la + off; }
      const x = c.x + Math.cos(c.a) * CAR_MUZZLE41, y = c.y + Math.sin(c.a) * CAR_MUZZLE41, sp = w.speed + Math.max(0, c.v || 0);
      shots.push({ x, y, px: x, py: y, originX78: x, originY78: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, owner: c, life: w.life,
        z104: 168, vz104: 0, sp265: type, tgt265: tgt, age265: 0 });
    }
    try { particles(c.x + Math.cos(c.a) * CAR_MUZZLE41, c.y + Math.sin(c.a) * CAR_MUZZLE41, w.color, 7, 90); } catch (_) {}
    try { cue311(type === 'missile' || type === 'cluster' ? 'mine' : 'shot', c.x, c.y, true, .8); } catch (_) {}
    A.inv[type]--; if (A.inv[type] <= 0) { delete A.inv[type]; A.cur = ORDER.find(k => A.inv[k] > 0) || null; }
    A.cool = w.cool; hudChip(true);
  }

  // ---------- AI rivals with specials ----------
  // Every few seconds one rival is handed a special (shown as a red badge over the car); it fires it
  // together with one of its own gun shots, at whatever it is aiming at (the player or another rival).
  const aiGap = () => ({ easy: 24, normal: 16, hard: 11 })[typeof diff === 'string' ? diff : 'normal'] || 16;
  const alive = o => o && !o.finished && !(o.dead > 0);
  function aiPick(c) {
    let best = null, bd = Infinity;
    for (const o of cars) {
      if (o === c || !alive(o)) continue;
      const f = frontInfo(c, o); if (f.d > 700 || f.d < 30 || f.da > 1.0) continue;
      if (f.d < bd) { bd = f.d; best = o; }
    }
    return best;
  }
  function aiLaunch(c) {
    const it = c.sp265inv, type = it.type, w = W[type], tgt = aiPick(c);
    const offs = type === 'seeker' ? [-.14, 0, .14] : [0];
    for (const off of offs) {
      const a = c.a + off, x = c.x + Math.cos(c.a) * CAR_MUZZLE41, y = c.y + Math.sin(c.a) * CAR_MUZZLE41, sp = w.speed + Math.max(0, c.v || 0);
      shots.push({ x, y, px: x, py: y, originX78: x, originY78: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, owner: c, life: w.life,
        z104: 168, vz104: 0, sp265: type, tgt265: tgt, age265: 0, ai266: true });
    }
    try { particles(x0(c), y0(c), w.color, 6, 80); } catch (_) {}
    try { cue311(type === 'missile' || type === 'cluster' ? 'mine' : 'shot', c.x, c.y, false, .7); } catch (_) {}
    it.n--; if (it.n <= 0) c.sp265inv = null;
    c.spNext266 = elapsed + 2.4;
  }
  const x0 = c => c.x + Math.cos(c.a) * CAR_MUZZLE41, y0 = c => c.y + Math.sin(c.a) * CAR_MUZZLE41;
  function aiArm(dt) {
    A.aiClock = (A.aiClock ?? 10) - dt; if (A.aiClock > 0) return;
    A.aiClock = aiGap() * rnd(.8, 1.2);
    const pool = cars.filter(o => o !== player && alive(o) && !o.sp265inv);
    const c = pool[Math.floor(Math.random() * pool.length)];
    if (!c) { A.aiClock = 3; return; }
    c.sp265inv = { type: ORDER[Math.floor(Math.random() * ORDER.length)], n: 2 };
  }

  // ---------- specials: flight + impact ----------
  function steer(q, dt) {
    const w = W[q.sp265]; q.age265 += dt;
    if (q.sp265 === 'missile' && A.trails.length < 160) A.trails.push({ x: q.x, y: q.y, life: .45, max: .45 });
    if (!w.turn) return;
    if (!isRival(q.tgt265)) q.tgt265 = nearestTo(q, 520, q.owner);
    const t = q.tgt265; if (!t || q.age265 < .06) return;
    const sp = Math.hypot(q.vx, q.vy), cur = Math.atan2(q.vy, q.vx), want = leadAngle(q, t, sp);
    const close = Math.hypot(t.x - q.x, t.y - q.y) < 75; // terminal guidance: no orbiting around a close target
    const na = close ? want : cur + clampN(wrapA(want - cur), -w.turn * dt, w.turn * dt);
    q.vx = Math.cos(na) * sp; q.vy = Math.sin(na) * sp;
  }
  function nearestTo(p, r, owner) {
    let best = null, bd = r;
    for (const o of cars) { if (o === owner || o.finished || o.dead > 0) continue; const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; best = o; } }
    return best;
  }
  function splash(x, y, r, amount, owner, kind = 'mine') {
    for (const o of cars) {
      if (o === owner || o.finished || o.dead > 0) continue;
      const d = Math.hypot(o.x - x, o.y - y); if (d > r) continue;
      const k = o === player && owner !== player ? .6 : 1; // rivals' specials hit the player softer
      try { damage(o, Math.max(2, Math.round(amount * k * (1 - .6 * d / r))), owner, kind, Math.atan2(o.y - y, o.x - x)); } catch (_) {}
    }
  }
  function impact(q, hitCar) {
    const x = q.x, y = q.y, own = q.owner;
    switch (q.sp265) {
      case 'missile':
        try { blast21(x, y, 1.15, 'blast', true); } catch (_) {}
        splash(x, y, 105, 18, own);
        break;
      case 'cluster':
        for (let i = 0; i < 7; i++) { const a = i * 2.399 + Math.random() * .4, r = 22 + (i % 3) * 18; A.bomblets.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, t: .06 + i * .07, owner: own }); }
        try { particles(x, y, '#ffd84a', 10, 140); } catch (_) {}
        break;
      case 'flame':
        if (hitCar) ignite(hitCar, 3.2, own);
        A.patches.push({ x, y, r: 48, life: 2.6, max: 2.6, owner: own });
        try { particles(x, y, '#ff6a2a', 12, 120); } catch (_) {}
        break;
      case 'ice':
        if (hitCar) chill(hitCar, 2.8);
        for (const o of cars) if (o !== own && o !== hitCar && alive(o) && Math.hypot(o.x - x, o.y - y) < 75) chill(o, 1.6);
        A.frost.push({ x, y, life: .7, max: .7 });
        try { particles(x, y, '#bfefff', 14, 120); } catch (_) {}
        break;
    }
  }
  function ignite(c, s, by) { if (c && c !== by) { c.burn265 = Math.max(c.burn265 || 0, c === player ? Math.min(s, 2) : s); c.burnAcc265 = c.burnAcc265 || 0; c.burnBy266 = by; } }
  function chill(c, s) { if (c) c.freeze265 = Math.max(c.freeze265 || 0, c === player ? Math.min(s, 1.4) : s); }

  // ---------- per-frame tick (inside the fixed-step update) ----------
  function tick() {
    const now = elapsed, dt = A.lastT == null ? 0 : clampN(now - A.lastT, 0, .1); A.lastT = now;
    if (!(dt > 0)) return;
    A.cool = Math.max(0, A.cool - dt);
    // auto-aim lock bookkeeping (fire state is sampled here, after the car loop)
    if (A.on && player && !demo) {
      if (A.firing) { A.idle = 0; if (A.aim) ensureTarget(); }
      else { A.idle += dt; if (A.idle > IDLE_RELEASE) A.target = null; }
      if (A.target && !targetOk(player, A.target)) A.target = null;
      A.firing = false;
    }
    // statuses
    for (const c of cars) {
      if (c.dead > 0 || c.finished) { c.burn265 = 0; c.freeze265 = 0; continue; }
      if (c.burn265 > 0) {
        c.burn265 -= dt; c.burnAcc265 = (c.burnAcc265 || 0) + dt * 6;
        if (c.burnAcc265 >= 2) { c.burnAcc265 -= 2; try { damage(c, 2, c.burnBy266 || player, 'fire', 0); } catch (_) {} }
      }
      if (c.freeze265 > 0) { c.freeze265 -= dt; c.v = Math.min(c.v, c === player ? 95 : 70); c.boosting = false; }
    }
    if (A.on && A.ai && state === 'race' && count <= 0) aiArm(dt);
    for (const p of A.patches) {
      p.life -= dt;
      for (const o of cars) if (o !== p.owner && alive(o) && Math.hypot(o.x - p.x, o.y - p.y) < p.r + 14) ignite(o, 1.4, p.owner);
    }
    A.patches = A.patches.filter(p => p.life > 0);
    for (const b of A.bomblets) {
      b.t -= dt;
      if (b.t <= 0) { try { blast21(b.x, b.y, .55, 'blast', true); } catch (_) {} splash(b.x, b.y, 50, 6, b.owner); }
    }
    A.bomblets = A.bomblets.filter(b => b.t > 0);
    for (const f of A.frost) f.life -= dt; A.frost = A.frost.filter(f => f.life > 0);
    for (const t of A.trails) t.life -= dt; A.trails = A.trails.filter(t => t.life > 0);
    // crates
    if (active()) crates(dt);
    hudChip(false);
  }

  // ---------- weapon crates ----------
  function laneSafe(s, lane) {
    if (typeof itemSafe25 !== 'function') return true;
    const tmp = { s, lane, x: 0, y: 0, cd: 0 };
    return itemSafe25(tmp) && Math.abs(ds25(tmp.s, s)) < 1 && tmp.lane === lane;
  }
  function crates(dt) {
    if (player.dead > 0) return;
    if (!A.crate) {
      A.crateCool -= dt; if (A.crateCool > 0) return;
      const lanes = [-150, -75, 0, 75, 150].sort(() => Math.random() - .5);
      for (let off = 0; off <= 600; off += 60) {
        const s = ((player.s + 620 + off) % len + len) % len, lane = lanes.find(l => laneSafe(s, l));
        if (lane === undefined) continue;
        const p = trackXY25(s, lane), type = ORDER[Math.floor(Math.random() * ORDER.length)];
        A.crate = { s, x: p.x, y: p.y, type }; return;
      }
      A.crateCool = 1; return;
    }
    const k = A.crate;
    if (Math.hypot(player.x - k.x, player.y - k.y) < 60) { grant(k.type, true); A.crate = null; A.crateCool = rnd(7, 11); return; }
    if (ds25(player.s, k.s) > 120) { A.crate = null; A.crateCool = rnd(3, 5); }
  }
  function grant(type, toast) {
    const w = W[type]; A.inv[type] = (A.inv[type] || 0) + w.charges; A.cur = type;
    if (toast) { try { notify(L('Vũ khí: ', 'Weapon: ') + name(type) + ' ×' + A.inv[type]); } catch (_) {} }
    try { feedback132('pickupBullet'); } catch (_) {}
    A.flash = 1.2; hudChip(true);
    return w.icon + ' ×' + A.inv[type];
  }

  // ---------- HUD chip ----------
  let chip = null, chipText = '';
  function makeChip() {
    const host = document.getElementById('bulletChip'); if (!host) return;
    chip = document.createElement('button'); chip.type = 'button'; chip.id = 'arsenal265'; chip.className = 'arsenal265';
    chip.title = L('Đổi vũ khí đặc biệt (Q)', 'Switch special weapon (Q)');
    chip.addEventListener('click', e => { e.preventDefault(); cycle(); });
    host.after(chip);
  }
  function hudChip(force) {
    if (!chip) makeChip(); if (!chip) return;
    const show = A.on && !!A.cur;
    if (chip.hidden !== !show) chip.hidden = !show;
    if (!show) return;
    const others = ORDER.filter(k => k !== A.cur && A.inv[k] > 0).map(k => W[k].icon + A.inv[k]).join(' ');
    const txt = '<small>' + L('ĐẶC BIỆT', 'SPECIAL') + (others ? ' · ' + others : '') + '</small><b>' + W[A.cur].icon + ' ×' + A.inv[A.cur] + '</b>';
    if (force || txt !== chipText) { chip.innerHTML = txt; chipText = txt; }
    chip.classList.toggle('flash265', (A.flash = Math.max(0, (A.flash || 0) - .016)) > 0);
  }
  function cycle() {
    const have = ORDER.filter(k => A.inv[k] > 0); if (!have.length) return;
    A.cur = have[(have.indexOf(A.cur) + 1) % have.length];
    try { notify(name(A.cur) + ' ×' + A.inv[A.cur]); } catch (_) {}
    hudChip(true);
  }
  addEventListener('keydown', e => {
    if (e.code !== 'KeyQ' || e.repeat || e.isComposing) return;
    if (typeof state === 'undefined' || state !== 'race' || !A.on) return;
    cycle();
  });

  // ---------- drawing ----------
  let G = null;
  function drawSpecialShot(c, q, alpha) {
    const p = typeof tracerPose78 === 'function' ? tracerPose78(q, alpha) : { x: q.x, y: q.y, a: Math.atan2(q.vy, q.vx) };
    const w = W[q.sp265], t = performance.now();
    c.save(); c.translate(p.x, p.y); c.rotate(p.a);
    if (q.sp265 === 'missile') {
      c.fillStyle = 'rgba(255,170,60,.55)'; c.beginPath(); c.ellipse(-14, 0, 10 + Math.sin(t * .05) * 3, 4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e8ecef'; c.beginPath(); c.moveTo(11, 0); c.lineTo(4, -4); c.lineTo(-9, -4); c.lineTo(-9, 4); c.lineTo(4, 4); c.closePath(); c.fill();
      c.fillStyle = '#d33a2c'; c.fillRect(-9, -6, 4, 12); c.fillRect(2, -4, 2, 8);
    } else {
      const r = q.sp265 === 'seeker' ? 3.2 : 5.5;
      c.globalAlpha = .45; c.fillStyle = w.color; c.beginPath(); c.ellipse(-8, 0, 14, r * 1.3, 0, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1; c.fillStyle = q.sp265 === 'ice' ? '#e9fbff' : q.sp265 === 'flame' ? '#ffe2a0' : q.sp265 === 'cluster' ? '#3d3a2c' : '#ffffff';
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
      c.lineWidth = 2; c.strokeStyle = w.color; c.stroke();
    }
    c.restore();
  }
  function drawGround(g, t) {
    G = g;
    for (const tr of A.trails) { const k = tr.life / tr.max; g.fillStyle = `rgba(190,190,190,${.35 * k})`; g.beginPath(); g.arc(tr.x, tr.y, 4 + (1 - k) * 9, 0, Math.PI * 2); g.fill(); }
    for (const p of A.patches) {
      const k = p.life / p.max;
      for (let i = 0; i < 7; i++) {
        const a = i * 2.399 + t * .002, r = p.r * (.25 + .6 * ((i * 37) % 10) / 10), fl = 7 + 5 * Math.sin(t * .02 + i);
        g.fillStyle = i % 2 ? `rgba(255,120,30,${.55 * k})` : `rgba(255,210,80,${.6 * k})`;
        g.beginPath(); g.ellipse(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, fl, fl * .7, 0, 0, Math.PI * 2); g.fill();
      }
      g.strokeStyle = `rgba(255,90,20,${.35 * k})`; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.stroke();
    }
    for (const f of A.frost) {
      const k = f.life / f.max; g.strokeStyle = `rgba(190,240,255,${k})`; g.lineWidth = 4;
      g.beginPath(); g.arc(f.x, f.y, 20 + (1 - k) * 60, 0, Math.PI * 2); g.stroke();
      g.fillStyle = `rgba(160,220,255,${.25 * k})`; g.fill();
    }
    if (A.crate && A.on) drawCrate(g, A.crate, t);
  }
  function drawCrate(g, k, t) {
    const bob = Math.sin(t * .006) * 3, s = 30, w = W[k.type];
    g.save(); g.translate(k.x, k.y + bob);
    g.globalAlpha = .28 + .14 * Math.sin(t * .01); g.fillStyle = w.color; g.beginPath(); g.arc(0, 0, s * 1.55, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    g.fillStyle = '#2b3138'; g.fillRect(-s, -s, s * 2, s * 2);
    g.strokeStyle = w.color; g.lineWidth = 5; g.strokeRect(-s + 2, -s + 2, s * 2 - 4, s * 2 - 4);
    g.font = Math.round(s * 1.25) + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w.icon, 0, 2);
    g.restore();
  }
  function drawOver() {
    const g = G; if (!g) return; const t = performance.now();
    for (const c of cars) {
      if (c.dead > 0 || c.finished) continue;
      if (c.burn265 > 0) for (let i = 0; i < 5; i++) {
        const a = i * 1.26 + t * .004, fl = 6 + 4 * Math.sin(t * .025 + i * 2);
        g.fillStyle = i % 2 ? 'rgba(255,110,30,.75)' : 'rgba(255,220,90,.8)';
        g.beginPath(); g.ellipse(c.x + Math.cos(a) * 14, c.y + Math.sin(a) * 9 - 4, fl * .6, fl, 0, 0, Math.PI * 2); g.fill();
      }
      if (c.freeze265 > 0) {
        g.fillStyle = 'rgba(170,225,255,.42)'; g.beginPath(); g.arc(c.x, c.y, 30, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(235,250,255,.9)'; g.lineWidth = 2;
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(c.x + Math.cos(a) * 12, c.y + Math.sin(a) * 12); g.lineTo(c.x + Math.cos(a) * 30, c.y + Math.sin(a) * 30); g.stroke(); }
      }
    }
    for (const c of cars) if (c.sp265inv && alive(c)) {
      const w = W[c.sp265inv.type], bob = Math.sin(t * .008 + (c.id || 0)) * 2;
      g.save(); g.translate(c.x, c.y - 44 + bob);
      g.fillStyle = 'rgba(120,20,20,.88)'; g.beginPath(); g.arc(0, 0, 14, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#ff6a50'; g.lineWidth = 2; g.stroke();
      g.font = '16px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w.icon, 0, 1);
      g.restore();
    }
    const o = A.target;
    if (A.on && A.aim && o && isRival(o)) {
      const r = 34 + Math.sin(t * .012) * 3, spin = t * .003;
      g.save(); g.translate(o.x, o.y); g.rotate(spin); g.strokeStyle = '#ff5a3c'; g.lineWidth = 3.5;
      for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(r, -9); g.lineTo(r, -r); g.lineTo(9, -r); g.stroke(); }
      g.restore();
    }
  }

  // ---------- menu option ----------
  function menu() {
    if (document.getElementById('autoAim265')) return;
    const anchor = document.querySelector('.lit263') || (document.getElementById('racePace') || {}).closest?.('label');
    if (!anchor) return;
    const lab = document.createElement('label'); lab.className = 'pace79 aim265';
    lab.append(document.createTextNode(L('Tự ngắm ', 'Auto aim ')));
    const sel = document.createElement('select'); sel.id = 'autoAim265';
    for (const [v, t] of [['on', L('Bật', 'On')], ['off', L('Tắt', 'Off')]]) { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.append(o); }
    sel.value = A.aim ? 'on' : 'off';
    sel.addEventListener('change', () => { A.aim = sel.value === 'on'; A.target = null; try { localStorage.setItem(KEY, sel.value); } catch (_) {} });
    lab.append(sel); anchor.after(lab);
  }
  menu();

  // ---------- hooks ----------
  const origFire = fire;
  window.fire = function (c) {
    if (c !== player || demo || !A.on) {
      const before = shots.length, r = origFire.apply(this, arguments);
      try { if (A.on && A.ai && c && c !== player && c.sp265inv && shots.length > before && elapsed >= (c.spNext266 || 0)) aiLaunch(c); } catch (e) { console.error('[V266 ai special]', e); }
      return r;
    }
    A.firing = true; A.idle = 0;
    if (A.aim) ensureTarget();
    if (A.cur && A.inv[A.cur] > 0 && A.cool <= 0 && !(c.dead > 0) && !c.finished && !(typeof weaponLocked178 === 'function' && weaponLocked178(c))) launch(c, A.cur);
    const before = shots.length, r = origFire.apply(this, arguments);
    if (A.aim && shots.length > before) {
      const o = A.target && targetOk(c, A.target) ? A.target : null;
      if (o) for (let i = before; i < shots.length; i++) {
        const q = shots[i]; if (q.owner !== c || q.sp265) continue;
        const sp = Math.hypot(q.vx, q.vy), la = leadAngle(q, o, sp);
        if (Math.abs(wrapA(la - c.a)) > .75) continue;
        q.vx = Math.cos(la) * sp; q.vy = Math.sin(la) * sp;
      }
    }
    return r;
  };
  const origStep = stepShot371;
  window.stepShot371 = function (q, dt) {
    if (!q || !q.sp265 || q.life <= 0) return origStep.apply(this, arguments);
    try { steer(q, dt); } catch (e) { console.error('[V265 steer]', e); }
    const was = q.life, r = origStep.apply(this, arguments);
    if (q.life <= 0) {
      const expired = was <= dt + 1e-9;
      let hit = null; if (!expired) { hit = nearestTo(q, (typeof CAR_HIT41 === 'number' ? CAR_HIT41 : 27) + 10, q.owner); }
      try { impact(q, hit); } catch (e) { console.error('[V265 impact]', e); }
    }
    return r;
  };
  const origTracer = drawTracer78;
  window.drawTracer78 = function (c, q, alpha) {
    if (q && q.sp265) { try { drawSpecialShot(c, q, alpha); } catch (_) {} return; }
    return origTracer.apply(this, arguments);
  };
  const origGuide = checkpointGuide122;
  window.checkpointGuide122 = function (g, t) { const r = origGuide.apply(this, arguments); try { drawGround(g, t); } catch (e) { console.error('[V265 draw]', e); } return r; };
  if (typeof drawVehicles69 === 'function') {
    const origVeh = drawVehicles69;
    window.drawVehicles69 = function () { const r = origVeh.apply(this, arguments); try { drawOver(); } catch (e) { console.error('[V265 draw2]', e); } return r; };
  }
  const origCollect = collectPickups217;
  window.collectPickups217 = function () { const r = origCollect.apply(this, arguments); try { tick(); } catch (e) { console.error('[V265 tick]', e); } return r; };
  const origSetup = setup;
  window.setup = function (isDemo = false, preview = false, two = false) {
    const r = origSetup.apply(this, arguments);
    A.on = !isDemo && !preview && !two;
    A.inv = {}; A.cur = null; A.cool = 0; A.crate = null; A.crateCool = 6; A.target = null; A.idle = 9; A.lastT = null;
    A.patches = []; A.frost = []; A.bomblets = []; A.trails = [];
    A.aiClock = 10;
    try { for (const c of cars) { c.burn265 = 0; c.freeze265 = 0; c.sp265inv = null; c.spNext266 = 0; } } catch (_) {}
    menu(); hudChip(true);
    return r;
  };
  if (typeof endRace === 'function') {
    const origEnd = endRace;
    window.endRace = function () { A.crate = null; A.target = null; return origEnd.apply(this, arguments); };
  }

  window.Arsenal265 = {
    reward() { if (!A.on) return ''; const type = ORDER[Math.floor(Math.random() * ORDER.length)]; return grant(type, false); },
    give: grant, get state() { return A; }, W, ORDER
  };
})();
