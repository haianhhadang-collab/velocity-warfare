// V263: "Word gates" learning prototype (LIT Education).
// During a single-player race a word is announced (voice + banner). Three picture tokens appear
// across the road ahead; drive through the matching picture for a 2 s shield and up to +30 nitro. A wrong picture slows the
// car a little and shows the right answer; it never costs HP. Uses lit-learn.js (shared SRS) and
// lit-vocab.js (shared word list). Hooks wrap existing globals; race physics and AI are unchanged.
(function () {
  'use strict';
  if (!window.LIT || typeof setup !== 'function') return;
  const AHEAD = 560, LANES = [-160, 0, 160], HIT_R = 66, COOL_FIRST = 2.5, COOL_NEXT = 3.5, MAX_LIFE = 25;
  const G = { on: false, active: null, cool: 0, lastT: null, flash: null };
  const L = (vi, en) => (typeof L28 === 'function' ? L28(vi, en) : vi);

  // ---------- banner ----------
  const banner = document.createElement('button');
  banner.type = 'button'; banner.id = 'litBanner263'; banner.hidden = true;
  banner.setAttribute('aria-live', 'polite');
  banner.addEventListener('click', () => { if (G.active) LIT.say(G.active.word); });
  document.body.appendChild(banner);
  function showBanner(w) {
    const find = LIT.lang === 'zh' ? '找' : 'Find';
    banner.innerHTML = '<span class="spk">🔊</span><span class="ask">' + find + ':</span> <b>' + (LIT.lang === 'zh' ? w.zh + '</b> <i>' + w.py + '</i>' : w.en + '</b>');
    banner.hidden = false;
  }
  function hideBanner() { banner.hidden = true; }

  // ---------- menu option ----------
  (function menu() {
    const pace = document.getElementById('racePace');
    const host = pace && pace.closest('label');
    if (!host) return;
    const lab = document.createElement('label'); lab.className = 'pace79 lit263';
    lab.append(document.createTextNode(L('Học từ ', 'Words ')));
    const sel = document.createElement('select'); sel.id = 'litLang263';
    for (const [v, t] of [['off', L('Tắt', 'Off')], ['en', 'English'], ['zh', '中文']]) { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.append(o); }
    sel.value = LIT.lang;
    sel.addEventListener('change', () => { LIT.setLang(sel.value); if (sel.value !== 'off') LIT.say(LIT.words[0]); });
    lab.append(sel); host.after(lab);
  })();

  // ---------- placement ----------
  function laneSafe(s, lane) {
    if (typeof itemSafe25 !== 'function') return true;
    const tmp = { s, lane, x: 0, y: 0, cd: 0 };
    return itemSafe25(tmp) && Math.abs(ds25(tmp.s, s)) < 1 && tmp.lane === lane;
  }
  function spawn() {
    const word = LIT.next(); if (!word) return false;
    const opts = LIT.choices(word, 3);
    for (let off = 0; off <= 900; off += 60) {
      const s = ((player.s + AHEAD + off) % len + len) % len;
      if (!LANES.every(l => laneSafe(s, l))) continue;
      const tokens = opts.map((w, i) => { const p = trackXY25(s, LANES[i]); return { w, x: p.x, y: p.y }; });
      G.active = { word, tokens, s, age: 0 };
      showBanner(word); LIT.say(word);
      return true;
    }
    LIT.skip(word); return false;
  }

  // ---------- resolve ----------
  function resolve(tok) {
    const a = G.active, w = a.word, ok = tok.w.id === w.id;
    LIT.answer(w.id, ok);
    const meaning = w.pic + ' ' + LIT.label(w) + ' = ' + w.vi;
    if (ok) {
      const gain = Math.min(30, 100 - (player.nitro || 0));
      player.nitro = Math.min(100, (player.nitro || 0) + 30);
      player.inv = Math.max(player.inv || 0, 2);
      let wpn = ''; try { wpn = window.Arsenal265?.reward?.() || ''; } catch (_) {}
      notify('✓ ' + meaning + ' · ' + L('khiên 2 giây', '2 s shield') + (gain >= 1 ? ' · +' + Math.round(gain) + ' nitro' : '') + (wpn ? ' · ' + wpn : ''));
      try { feedback132('pickupBoost'); } catch (_) {}
      try { window.gamepadRumble?.(80, .2, .5); } catch (_) {}
    } else {
      if (Number.isFinite(player.v)) player.v *= .8;
      notify('✗ ' + tok.w.pic + ' ' + L('chưa đúng. Đúng là ', 'is not it. Answer: ') + meaning);
      setTimeout(() => LIT.say(w, .7), 350);
    }
    G.flash = { tokens: a.tokens, okId: w.id, hitId: tok.w.id, until: elapsed + .9 };
    G.active = null; G.cool = COOL_NEXT; hideBanner();
  }
  function miss(reason) {
    const w = G.active.word;
    LIT.skip(w.id);
    if (reason === 'passed') notify(L('Bỏ lỡ: ', 'Missed: ') + w.pic + ' ' + LIT.label(w) + ' = ' + w.vi);
    G.flash = { tokens: G.active.tokens, okId: w.id, hitId: null, until: elapsed + .9 };
    G.active = null; G.cool = COOL_NEXT; hideBanner();
  }

  // ---------- tick (runs after car movement, inside the fixed-step update) ----------
  function tick() {
    if (!G.on) return;
    const now = elapsed, dt = G.lastT == null ? 0 : Math.max(0, Math.min(.1, now - G.lastT)); G.lastT = now;
    if (state !== 'race' || count > 0 || !player || player.finished) return;
    if (player.dead > 0) { if (G.active) miss('dead'); return; }
    if (!G.active) { G.cool -= dt; if (G.cool <= 0) { if (!spawn()) G.cool = 1; } return; }
    const a = G.active; a.age += dt;
    for (const tok of a.tokens) if (Math.hypot(player.x - tok.x, player.y - tok.y) < HIT_R) { resolve(tok); return; }
    if (ds25(player.s, a.s) > 90 || a.age > MAX_LIFE) miss('passed');
  }

  // ---------- draw (world coordinates) ----------
  function drawToken(g, tok, t, ring, glow) {
    const k = typeof pickupRenderScale83 === 'number' ? pickupRenderScale83 : 1, bob = Math.sin(t * .005 + tok.x) * 3, r = 66 * Math.min(1.2, k);
    g.save();
    g.globalAlpha = .35; g.fillStyle = '#06131c'; g.beginPath(); g.ellipse(tok.x, tok.y + 9, r * .95, r * .45, 0, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 1;
    if (glow) { g.globalAlpha = .25 + .15 * Math.sin(t * .008); g.fillStyle = ring; g.beginPath(); g.arc(tok.x, tok.y + bob, r + 16, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
    g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(tok.x, tok.y + bob, r, 0, Math.PI * 2); g.fill();
    g.lineWidth = 9; g.strokeStyle = ring; g.stroke();
    g.font = Math.round(r * 1.15) + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000';
    g.fillText(tok.w.pic, tok.x, tok.y + bob + 1);
    g.restore();
  }
  function draw(g, t) {
    if (!G.on) return;
    if (G.active) for (const tok of G.active.tokens) drawToken(g, tok, t, '#ffcf4a', true);
    else if (G.flash && elapsed < G.flash.until) {
      for (const tok of G.flash.tokens) {
        const good = tok.w.id === G.flash.okId, hit = tok.w.id === G.flash.hitId;
        if (!good && !hit) continue;
        drawToken(g, tok, t, good ? '#37d67a' : '#ff5a5a', good);
      }
    }
  }

  // ---------- hooks ----------
  const origSetup = setup;
  window.setup = function (isDemo = false, preview = false, two = false) {
    const r = origSetup.apply(this, arguments);
    G.on = !isDemo && !preview && !two && LIT.lang !== 'off';
    G.active = null; G.flash = null; G.lastT = null; G.cool = COOL_FIRST; hideBanner();
    if (G.on) LIT.startSession();
    return r;
  };
  const origCollect = collectPickups217;
  window.collectPickups217 = function (eligible) { const r = origCollect.apply(this, arguments); try { tick(); } catch (e) { console.error('[V263 word gates]', e); G.on = false; hideBanner(); } return r; };
  const origGuide = checkpointGuide122;
  window.checkpointGuide122 = function (g, t, low) { const r = origGuide.apply(this, arguments); try { draw(g, t); } catch (e) { console.error('[V263 word gates draw]', e); } return r; };
  const origEnd = endRace;
  window.endRace = function () {
    const wasOn = G.on; G.active = null; hideBanner();
    const r = origEnd.apply(this, arguments);
    if (wasOn) try { summary(); } catch (e) { console.error(e); }
    G.on = false; return r;
  };

  function summary() {
    const d = document.getElementById('dialog'); if (!d || d.hidden) return;
    const s = LIT.session, box = document.createElement('div'); box.className = 'lit263-summary';
    const missed = [...s.missed].map(id => LIT.byId.get(id)).filter(Boolean);
    box.innerHTML = '<h3 style="color:#1b2433">' + L('Học từ', 'Words') + ' · ' + (LIT.lang === 'zh' ? '中文' : 'English') + '</h3>' +
      '<p style="color:#1b2433">' + L('Đúng', 'Right') + ' <b style="color:#d9480f">' + s.right + '</b> · ' + L('Sai', 'Wrong') + ' <b style="color:#d9480f">' + s.wrong + '</b> · ' + L('Đã thuộc', 'Known') + ' <b style="color:#d9480f">' + LIT.known() + '</b>/' + LIT.words.length + '</p>' +
      (missed.length ? '<p class="miss" style="color:#1b2433">' + L('Ôn lại: ', 'Review: ') + missed.map(w => '<span style="color:#1b2433">' + w.pic + ' ' + LIT.label(w) + ' – ' + w.vi + '</span>').join(' ') + '</p>' : '');
    (document.getElementById('dialogBody') || d).appendChild(box);
  }

  window.WordGates263 = G;
})();
