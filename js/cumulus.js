// Cumulus from the Storm Band Rework: a black fair-weather cloud in two halves who floats near where you start,
// talks (out loud, with the phone's own voice) and gives you a quest: find the puffs the wind blew onto the mountain tops.
// Beta only (window.NAUTIC_BETA) for now.
const CU_PROF = [[-4.5,0.87,0.75],[-4.43,1.1,0.12],[-4.36,1.21,0.02],[-4.29,1.29,0.0],[-4.22,1.35,0.0],[-4.14,1.54,0.0],[-4.07,1.65,0.0],[-4.0,1.72,0.0],[-3.93,1.77,0.0],[-3.86,1.8,0.0],[-3.79,1.84,0.0],[-3.72,1.86,0.0],[-3.65,1.9,0.0],[-3.58,2.0,0.0],[-3.5,2.08,0.0],[-3.43,2.12,0.0],[-3.36,2.15,0.0],[-3.29,2.17,0.0],[-3.22,2.18,0.0],[-3.15,2.24,0.0],[-3.08,2.34,0.0],[-3.01,2.41,0.0],[-2.93,2.47,0.0],[-2.86,2.5,0.0],[-2.79,2.54,0.0],[-2.72,2.56,0.0],[-2.65,2.57,0.0],[-2.58,2.58,0.0],[-2.51,2.58,0.0],[-2.44,2.57,0.0],[-2.37,2.56,0.0],[-2.29,2.54,0.0],[-2.22,2.55,0.0],[-2.15,2.57,0.0],[-2.08,2.58,0.0],[-2.01,2.62,0.0],[-1.94,2.67,0.0],[-1.87,2.86,0.0],[-1.8,2.95,0.0],[-1.73,3.02,0.0],[-1.65,3.08,0.0],[-1.58,3.12,0.0],[-1.51,3.14,0.0],[-1.44,3.17,0.0],[-1.37,3.18,0.0],[-1.3,3.25,0.0],[-1.23,3.32,0.0],[-1.16,3.37,0.0],[-1.08,3.4,0.0],[-1.01,3.43,0.0],[-0.94,3.45,0.0],[-0.87,3.45,0.0],[-0.8,3.45,0.0],[-0.73,3.44,0.0],[-0.66,3.42,0.0],[-0.59,3.45,0.0],[-0.52,3.49,0.0],[-0.44,3.51,0.0],[-0.37,3.53,0.0],[-0.3,3.55,0.0],[-0.23,3.59,0.0],[-0.16,3.62,0.0],[-0.09,3.64,0.0],[-0.02,3.65,0.0],[0.05,3.64,0.0],[0.12,3.63,0.0],[0.2,3.59,0.0],[0.27,3.6,0.0],[0.34,3.63,0.0],[0.41,3.65,0.0],[0.48,3.68,0.0],[0.55,3.68,0.0],[0.62,3.68,0.0],[0.69,3.66,0.0],[0.76,3.65,0.0],[0.84,3.63,0.0],[0.91,3.59,0.0],[0.98,3.55,0.0],[1.05,3.49,0.0],[1.12,3.4,0.0],[1.19,3.32,0.0],[1.26,3.3,0.0],[1.33,3.27,0.0],[1.41,3.24,0.0],[1.48,3.19,0.0],[1.55,3.13,0.0],[1.62,3.04,0.0],[1.69,2.96,0.0],[1.76,2.93,0.0],[1.83,2.88,0.0],[1.9,2.82,0.0],[1.97,2.74,0.0],[2.05,2.61,0.0],[2.12,2.54,0.0],[2.19,2.44,0.0],[2.26,2.29,0.0],[2.33,2.22,0.0],[2.4,2.22,0.0],[2.47,2.22,0.0],[2.54,2.25,0.0],[2.61,2.28,0.0],[2.69,2.3,0.0],[2.76,2.31,0.0],[2.83,2.31,0.0],[2.9,2.31,0.0],[2.97,2.3,0.0],[3.04,2.28,0.0],[3.11,2.25,0.0],[3.18,2.22,0.0],[3.25,2.17,0.0],[3.33,2.11,0.0],[3.4,2.04,0.0],[3.47,1.93,0.0],[3.54,1.9,0.0],[3.61,1.87,0.0],[3.68,1.84,0.0],[3.75,1.79,0.0],[3.82,1.73,0.0],[3.9,1.65,0.0],[3.97,1.51,0.0],[4.04,1.33,0.0],[4.11,1.29,0.0],[4.18,1.25,0.0],[4.25,1.17,0.0],[4.32,1.06,0.04],[4.39,0.75,0.12],[4.46,0.62,0.24]];
var Cumulus = window.Cumulus = {
  on: false, p: null, yaw: 0, a: 0, aV: 0, aT: 0, sep: 0, sepV: 0, sepT: 0, bob: 0, talking: false, lines: null, li: 0, near: false, puffs: [], regionKey: null,
  // [number of the recording in voice/cumulus/, words]
  LINES: {
    meet: [[1, "Oh! Hi. I'm Cumulus. Fair-weather cloud."], [2, "No rain. No thunder. Just a sunny day."], [3, "Every storm starts out as a cumulus, you know. That's why I'm in the band."],
      [4, "But there's a problem. The wind blew my puffs right off me, and they landed on the tops of the mountains."], [5, "Could you bring five of them back? Take the elevators up and look at the very top."]],
    ask: [[6, "So, will you look for my puffs?"]], yes: [[7, "Thank you! Look on the very tops of the mountains. I'll wait right here."]],
    going: n => [n === 0 ? [8, "No puffs yet? They're up on the mountain tops. Ride the shooting elevators, then go up to the top."] : [8 + n, "You've found " + ['one', 'two', 'three', 'four'][n - 1] + " of my puffs. " + ['Four', 'Three', 'Two', 'One'][n - 1] + " to go."],
      [13, "They're small and black, like me. A bit shy, too. Look on the highest ground."]],
    done: [[14, "That's all five! I feel whole again."], [15, "Thank you. I put some coins in your bag."], [16, "And if you ever see a cumulus that keeps growing taller and taller... maybe get inside."]],
    chat: [[[17, "Nice weather today. I might have something to do with that."]], [[18, "Congestus keeps telling me to grow up. I like being small."]], [[19, "Have you seen the giant spires? I float round them sometimes. The view is great."]],
      [[20, "When the band plays, I split in half on every note. It tickles."]], [[21, "The lightning out there? Not me. I'm the friendly one."]]],
  },
  st() { try { return JSON.parse(localStorage.getItem('nautic.cu') || '{}'); } catch (e) { return {}; } },
  save(s) { try { localStorage.setItem('nautic.cu', JSON.stringify(s)); } catch (e) {} },
  init(h) {
    this.h = h; this.on = !!window.NAUTIC_BETA; if (!this.on) return;
    if (typeof QUESTS !== 'undefined' && !QUESTS.find(q => q.id === 'cumulus')) QUESTS.push({ id: 'cumulus', name: "Cumulus's lost puffs", desc: 'Find 5 cloud puffs on the mountain tops for Cumulus', stat: 'cuPuffs', goal: 5, coins: 150 });
    const css = document.createElement('style'); css.textContent = `
#cuTalk{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:22%;z-index:40;background:#fff;color:#111;border:1.5px solid #111;padding:9px 20px;font:600 15px Georgia,"Times New Roman",serif;letter-spacing:.3px;border-radius:3px}
#cuBox{position:fixed;left:0;right:0;margin:0 auto;bottom:6%;box-sizing:border-box;z-index:41;width:min(560px,86vw);background:#fff;color:#111;border:1.5px solid #111;border-radius:3px;padding:12px 16px 10px;font:16px/1.4 Georgia,"Times New Roman",serif}
#cuBox b{display:block;font-size:13px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px}
#cuBox .row{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}
#cuBox button{background:#111;color:#fff;border:0;padding:6px 14px;font:600 14px Georgia,serif;border-radius:2px}
#cuBox button.alt{background:#fff;color:#111;border:1px solid #111}`;
    document.head.append(css);
    const t = document.createElement('button'); t.id = 'cuTalk'; t.textContent = 'Talk to Cumulus'; t.className = 'hidden'; t.style.display = 'none'; t.onclick = () => this.talk(); document.body.append(t);
    const b = document.createElement('div'); b.id = 'cuBox'; b.style.display = 'none'; b.innerHTML = '<b>Cumulus</b><div class="tx"></div><div class="row"></div>'; document.body.append(b);
    this.tBtn = t; this.box = b;
  },
  // ---------- his look: flat, 2D, exactly the black cutout from the Storm Band Rework (traced from its picture) ----------
  // two halves that meet at x = 0; each is drawn as thin upright strips following the scalloped top edge, both sides
  model(gl) {
    const half = side => {
      const mb = new MeshBuilder(), col = [0.067, 0.067, 0.067, 1], pts = CU_PROF.filter(q => side < 0 ? q[0] <= 0.04 : q[0] >= -0.04);
      const q2 = (a, b, c, d) => { mb.quad(a, b, c, d, col, true); mb.quad(a, d, c, b, col, true); };
      for (let k = 0; k + 1 < pts.length; k++) { const [x0, t0, b0] = pts[k], [x1, t1, b1] = pts[k + 1]; q2([x0, b0, 0], [x1, b1, 0], [x1, t1, 0], [x0, t0, 0]); }
      // the inner edge, only seen when he splits: round bumps like the rest of him
      const top = side < 0 ? pts[pts.length - 1][1] : pts[0][1];
      for (let k = 0; k < 4; k++) { const cy = 0.32 + k * (top - 0.5) / 3.4, r = 0.34, cx = side < 0 ? -r * 0.55 : r * 0.55, n = 14;
        for (let j = 0; j < n; j++) { const a0 = j / n * 6.2832, a1 = (j + 1) / n * 6.2832, A = [cx, cy, 0], B = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, 0], C2 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, 0]; mb.tri(A, B, C2, col, true); mb.tri(A, C2, B, col, true); } }
      return mb.build(gl);
    };
    return [half(-1), half(1)];
  },
  // ---------- each frame ----------
  tick(G, dt, now) {
    if (!this.on || !G || !G.game || G.game.realm || G.game.cave) { this.show(false); return; }
    const T = G.game.T, key = (G.region || 'berekor');
    if (this.regionKey !== key || !this.p) {
      this.regionKey = key; const x = 14, z = 20; this.p = [x, Math.max(T.ground(x, z), typeof SEA === 'number' ? SEA : 0) + 1.6, z];
      this.puffs = []; this.puffsAt = now;
    }
    if (!this.puffs.length && now - (this.puffsAt || 0) > 1500) { this.puffsAt = now; this.findPuffs(G); }
    const me = G.body.p, d = Math.hypot(me[0] - this.p[0], me[2] - this.p[2], me[1] - this.p[1]);
    // turn to face you, bob, and the springy halves
        this.bob += dt;
    const k = 120, c = 11; this.sepV += (-(this.sep - this.sepT) * k - this.sepV * c) * dt; this.sep += this.sepV * dt; this.aV += (-(this.a - this.aT) * k - this.aV * c) * dt; this.a += this.aV * dt;
    if (this.wordAt && now - this.wordAt > 600) { this.wordAt = 0; this.together(); }
    this.near = d < 14; this.show(this.near && !this.talking);
    if (this.talking && d > 26) this.close();
    // the puffs: picked up when you touch them
    const s = this.st();
    if (s.q && !s.done) for (const pf of this.puffs) if (!pf.got && Math.hypot(me[0] - pf.p[0], me[1] - pf.p[1], me[2] - pf.p[2]) < 4.5) {
      pf.got = true; const h = this.h; if (h.prog.mark('cuPuffs', pf.id)) { const n = Math.min(5, h.prog.count('cuPuffs')); h.Sound.play('pickup'); h.toast(n < 5 ? "Cumulus's puff! " + n + ' of 5' : 'All 5 puffs! Go back to Cumulus', 2500); h.prog.save && h.prog.save(); h.questCheck(); if (n >= 5) { s.done = true; this.save(s); } }
    }
  },
  findPuffs(G) {
    const got = (this.h.prog.sets && this.h.prog.sets.cuPuffs) || {};
    for (const L of G.game.landmarks || []) for (const sp of (L && L.spots) || []) if (sp.kind === 'summit') { const id = (this.regionKey + ':' + L.key).slice(0, 60); this.puffs.push({ id, p: [sp.p[0] + 3, sp.p[1] + 2.5, sp.p[2] - 3], got: !!got[id] }); }
  },
  show(v) { if (!this.tBtn) return; const want = v ? '' : 'none'; if (this.tBtn.style.display !== want) this.tBtn.style.display = want; },
  // ---------- drawing (called from the game's render) ----------
  draw(game, G, vis) {
    if (!this.on || !this.p || game.realm || game.cave) return;
    if (!this.mesh) this.mesh = this.model(game.gfx);
    const e = game.cam.eye, face = (p) => Math.atan2(e[0] - p[0], e[2] - p[2]);
    G.mat(0, 0, 0); G.tex(0);
    const place = (P, yaw, sc, sep, orb, squash) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx0 = 0, cy0 = 0.9;
      for (const [i, m] of this.mesh.entries()) {
        const sd = i ? 1 : -1, ox = sd * sep * 1.3, oy = 0, ro = sd > 0 ? orb : orb, lx = cx0 + ox * Math.cos(ro) - oy * Math.sin(ro), ly = cy0 + ox * Math.sin(ro) + oy * Math.cos(ro) - cy0;
        const tilt = -sd * sep * 0.22; // the halves lean outwards as they come apart, like the band video
        const wp = [P[0] + lx * sc * cy, P[1] + ly * sc, P[2] - lx * sc * sy];
        const M = M4.model(wp, M4.mul3(M4.rotY(yaw), M4.rotZ(tilt)), sc); if (squash) { M[0] *= 1 + squash; M[1] *= 1 + squash; M[2] *= 1 + squash; M[4] *= 1 - squash; M[5] *= 1 - squash; M[6] *= 1 - squash; }
        G.draw(m, M);
      }
    };
    if (vis(this.p[0], this.p[2], 500, 8)) { const y = this.p[1] + Math.sin(this.bob * 1.6) * 0.3, sq = Math.sin(this.bob * 3.2) * 0.02 + Math.min(0.25, Math.max(-0.2, -this.sepV * 0.04)); place([this.p[0], y, this.p[2]], face(this.p), 0.62, Math.max(0, this.sep), this.a, sq); }
    // his lost puffs: little black clouds bobbing on the mountain tops
    const s = this.st(); if (!s.q || s.done || !this.puffs.length) return;
    for (const pf of this.puffs) if (!pf.got && vis(pf.p[0], pf.p[2], 1800, 10)) { const t = this.bob + pf.p[0] * 0.01; place([pf.p[0], pf.p[1] + Math.sin(t * 2) * 0.4, pf.p[2]], face(pf.p), 0.22, 0, 0, Math.sin(t * 3) * 0.05); }
  },
  // ---------- talking ----------
  talk() {
    const s = this.st(), prog = this.h.prog;
    let lines, after = null;
    if (!s.met) { lines = this.LINES.meet; after = 'offer'; }
    else if (!s.q) { lines = this.LINES.ask; after = 'offer'; }
    else if (!s.done && prog.count('cuPuffs') < 5) lines = this.LINES.going(Math.min(5, prog.count('cuPuffs')));
    else if (!s.thanked) { lines = this.LINES.done; s.thanked = true; s.done = true; this.save(s); }
    else lines = this.LINES.chat[Math.floor(Math.random() * this.LINES.chat.length)];
    s.met = true; this.save(s);
    this.lines = lines; this.li = 0; this.after = after; this.talking = true; this.show(false); this.box.style.display = ''; this.say();
  },
  say() {
    const tx = this.box.querySelector('.tx'), row = this.box.querySelector('.row'), line = this.lines[this.li], last = this.li >= this.lines.length - 1;
    tx.textContent = line[1]; row.textContent = '';
    const btn = (t, f, alt) => { const b = document.createElement('button'); b.textContent = t; if (alt) b.className = 'alt'; b.onclick = f; row.append(b); };
    if (!last) btn('Next', () => { this.li++; this.say(); });
    else if (this.after === 'offer') { btn('Not now', () => this.close(), true); btn("I'll find them", () => { const s = this.st(); s.q = true; this.save(s); this.lines = this.LINES.yes; this.li = 0; this.after = null; this.say(); }); }
    else btn('Bye', () => this.close());
    this.speak(line);
  },
  speak(line) {
    const text = line[1]; this.stopVoice();
    // his real recorded voice if it's there (voice/cumulus/01.mp3 or .wav ...), otherwise the device's own voice (Microsoft David on Windows)
    if (this.noRec !== true) {
      const name = 'voice/cumulus/' + String(line[0]).padStart(2, '0'), exts = this.ext ? [this.ext] : ['mp3', 'wav'];
      const go = i => { const a = new Audio(name + '.' + exts[i]); a.volume = Math.max(0.2, Math.min(1, (window.Sound && Sound.sfx) || 0.8)); this.rec = a;
        a.onerror = () => { if (this.rec !== a) return; if (i + 1 < exts.length) return go(i + 1); this.noRec = true; this.rec = null; this.tts(text); };
        a.oncanplay = () => { this.ext = exts[i]; };
        a.play().catch(() => { if (this.rec === a && !a.error) { this.rec = null; this.tts(text); } }); };
      go(0); return;
    }
    this.tts(text);
  },
  stopVoice() { if (this.rec) { try { this.rec.pause(); } catch (e) {} this.rec = null; } try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} },
  tts(text) {
    const S = window.speechSynthesis; if (!S) { this.fakeWords(text); return; }
    try {
      S.cancel(); const u = new SpeechSynthesisUtterance(text), vs = S.getVoices().filter(v => /^en/i.test(v.lang));
      const pick = vs.find(v => /microsoft david/i.test(v.name)) || vs.find(v => /david|daniel|male|en-us-x-iom|en-gb-x-rjs/i.test(v.name)) || vs.find(v => v.default) || vs[0]; if (pick) u.voice = pick;
      u.rate = 1.0; u.pitch = 0.95; u.volume = Math.max(0.2, Math.min(1, (window.Sound && Sound.sfx) || 0.8));
      let words = false, started = false; setTimeout(() => { if (!started && this.talking) this.fakeWords(text); }, 900); u.onboundary = e => { if (e.name === 'word' || e.name === undefined) { words = true; this.word(); } };
      u.onstart = () => { started = true; setTimeout(() => { if (!words) this.fakeWords(text, true); }, 700); };
      u.onend = () => { this.fake = null; this.together(); };
      S.speak(u);
    } catch (e) { this.fakeWords(text); }
  },
  // some phones don't say when each word starts: split on a steady beat instead
  fakeWords(text, already) { const n = text.split(/\s+/).length; let i = already ? 2 : 0; clearInterval(this.fake); this.fake = setInterval(() => { if (!this.talking || i++ >= n) { clearInterval(this.fake); this.together(); return; } this.word(); }, 330); },
  word() {}, // he doesn't dance while he talks: he just floats
  together() { this.sepT = 0; this.aT = Math.round(this.aT / (Math.PI * 2)) * Math.PI * 2; },
  close() { this.talking = false; this.box.style.display = 'none'; clearInterval(this.fake); this.stopVoice(); this.together(); },
};
