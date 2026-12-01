// Stijl Sumi-e Ink Wash voor de regiemotor: weet alleen hoe elk onderdeel getekend wordt.
// Gereedschap uit sumi-kit.js. Elk onderdeel krijgt e (plek en maten uit het script, p = 0..1 opkomst, lt = seconden sinds het begon).
window.STIJL = (function () {
  const { W, HH, VERM, brush, makePaper, inkText, pressInk, grow, seal } = SK;
  const VCOL = VERM.join(','), cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), ez = (u) => H.ease.inOut(cl(u)), lerp = (a, b, u) => a + (b - a) * u;
  const euro = (n) => '€ ' + Math.round(n).toLocaleString('nl-NL');
  let PAPIER = null, NZ = null, INKL = null, VERL = null; const STEMPELS = {};
  const cirkel = (cx, cy, r, plat = 1, n = 24, a0 = -Math.PI * 0.62, om = 1.86) => { const cp = []; for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI * om; cp.push([cx + Math.cos(a) * r * (1 + 0.04 * Math.sin(i)), cy + Math.sin(a) * r * plat, i < 3 ? 0.7 + i * 0.1 : 1 - i / n * 0.5]); } return cp; };
  const paviljoen = (g, e, x, y, s) => { const z = e.id * 20, d = e.lt;
    g.B([[x - 96 * s, y - 96 * s, 0.5], [x - 40 * s, y - 132 * s, 1], [x, y - 150 * s, 1], [x + 40 * s, y - 132 * s, 1], [x + 96 * s, y - 96 * s, 0.5]], { w: 15 * s, ink: 1.25, dry: 0.7, seed: z, p: ez(d / 0.4) });
    g.B([[x - 60 * s, y - 98 * s, 0.9], [x - 60 * s, y, 0.7]], { w: 9 * s, ink: 1.1, dry: 0.9, seed: z + 1, p: ez((d - 0.25) / 0.3) }); g.B([[x + 60 * s, y - 98 * s, 0.9], [x + 60 * s, y, 0.7]], { w: 9 * s, ink: 1.1, dry: 0.9, seed: z + 2, p: ez((d - 0.35) / 0.3) });
    g.B([[x - 90 * s, y + 2, 0.6], [x, y + 6 * s, 1], [x + 90 * s, y + 2, 0.5]], { w: 8 * s, ink: 1, dry: 1.2, seed: z + 3, p: ez((d - 0.45) / 0.3) }); };
  return {
    lettertypen: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=block',
    fonts: ['600 40px "Cormorant Garamond"', 'italic 400 40px "Cormorant Garamond"', '400 40px "Cormorant Garamond"'],
    begin(ctx, t, cam) {
      if (!PAPIER) { NZ = H.makeNoise(808); PAPIER = makePaper(W, HH, NZ, H.rng(4242), 700); INKL = H.layer(W, HH); VERL = H.layer(W, HH); }
      ctx.drawImage(PAPIER, 0, 0);
      const g = { ctx, t, IB: null, VB: null, laat: [] }, X = (x) => (x - cam.x) * cam.z + 360, Y = (y) => (y - cam.y) * cam.z + 530, z = cam.z;
      const mk = (L, key) => (cp, o) => { const pts = cp.map(([x, y, p]) => [X(x), Y(y), p]); g[key] = grow(g[key], brush(L.getContext('2d'), pts, Object.assign({}, o, { w: (o.w || 10) * z }), NZ)); };
      g.B = mk(INKL, 'IB'); g.V = mk(VERL, 'VB');
      g.T = (str, x, y, size, o = {}) => g.laat.push(() => inkText(ctx, str, X(x), Y(y), size * z, o));
      g.zon = (x, y, r) => { if (r <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.filter = 'blur(1.6px)'; ctx.fillStyle = `rgba(${VCOL},0.8)`; ctx.beginPath(); ctx.arc(X(x), Y(y), r * z, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(${VCOL},0.14)`; ctx.beginPath(); ctx.arc(X(x) + r * z * 0.12, Y(y) + r * z * 0.1, r * z * 0.8, 0, 7); ctx.fill(); ctx.restore(); };
      g.was = (x, y, w, h, a) => { if (a <= 0 || w <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.filter = 'blur(3px)'; ctx.fillStyle = `rgba(22,20,19,${a})`; ctx.fillRect(X(x), Y(y), w * z, h * z); ctx.restore(); };
      g.stempel = (txt, x, y, hoogte, p) => { if (p <= 0) return; const cv = STEMPELS[txt] || (STEMPELS[txt] = seal(txt, 62, Math.max(1, txt.length * 0.46))), k = (1 + (1 - H.ease.out(cl(p))) * 0.3) * hoogte * z / cv.height;
        g.laat.push(() => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.92 * Math.min(1, p * 1.5); ctx.translate(X(x), Y(y)); ctx.scale(k, k); ctx.drawImage(cv, -cv.width / 2, -cv.height / 2); ctx.restore(); }); };
      g.nevel = (sterkte, x, y, w, h, zaad, snel) => g.laat.push(() => { if (sterkte <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(26px)'; const mr = H.rng(zaad);
        for (let k = 0; k < 7; k++) { ctx.fillStyle = `rgba(239,231,214,${mr.range(0.5, 0.8) * sterkte})`; ctx.beginPath(); ctx.ellipse(X(x + mr.range(-0.5, 0.5) * w) + ((t * snel) % 240) - 120, Y(y + mr.range(-0.5, 0.5) * h), mr.range(200, 360) * z, mr.range(40, 80) * z, 0, 0, 7); ctx.fill(); } ctx.restore(); });
      return g;
    },
    el: {
      tekst(g, e) { const s = e.soort || '', kop = s.endsWith('kop'); g.T(e.t, e.x, e.y, e.maat * (kop ? 1 : 1.04), { italic: !kop, col: s.startsWith('accent') ? VCOL : '22,20,19', alpha: s === 'klein' ? 0.78 : 0.92, reveal: cl(e.lt / Math.min(0.9, 0.25 + e.t.length * 0.03)) }); },
      label(g, e) { g.T(e.t, e.x, e.y + 14, (e.maat || 34) * 1.45, { align: 'center', col: e.soort === 'accent' ? VCOL : '22,20,19', alpha: e.soort === 'licht' ? 0.62 : 0.92, reveal: cl(e.lt / 0.6) }); },
      zon(g, e) { g.zon(e.x, e.y + (1 - ez(e.lt / 1.0)) * 70, e.r * 0.8 * ez(e.lt / 0.8)); },
      grond(g, e) { const cp = []; for (let x = e.x0; x <= e.x1; x += 80) cp.push([x, e.y + Math.sin(x * 0.012) * 6, 0.5 + 0.5 * Math.sin(x * 0.02) ** 2]); g.B(cp, { w: 10, ink: 1.05, dry: 1.2, seed: e.id * 20, p: ez(e.lt / 1.0) }); },
      figuur(g, e) { const u = e.u || 0, x = e.loop ? lerp(e.x, e.loop.naar, H.ease.inOut(u)) : e.x, loopt = u > 0 && u < 1, s = (e.s || 1) * 2.4 * ez(e.lt / 0.3), y = e.y - 6 - (loopt ? Math.abs(Math.sin(u * 22)) * 10 : e.spring ? Math.abs(Math.sin(e.lt * 5)) * 16 : 0);
        if (s <= 0.05) return; g.B([[x, y - 22 * s, 0.8], [x - s, y - 10 * s, 1], [x - 2 * s, y - 2 * s, 1.1]], { w: 7 * s, ink: 1.4, dry: 0.2, seed: e.id * 20, pool: 0.3 }); g.B([[x + 0.5 * s, y - 29 * s, 1], [x + s, y - 27 * s, 0.9]], { w: 6 * s, ink: 1.4, dry: 0.1, seed: e.id * 20 + 1, pool: 0.6 }); },
      gebouw(g, e) { const s = (e.s || 1) * 1.15; paviljoen(g, e, e.x, e.y - 40 * s, s); g.stempel(e.label, e.x, e.y - 96 * s, 64 * s, cl((e.lt - 0.7) / 0.15)); },
      kruis(g, e) { const s = e.s * 0.8; g.V([[e.x - s, e.y - s, 1], [e.x + s, e.y + s, 0.6]], { w: 16, ink: 1.1, dry: 0.9, seed: e.id * 20, p: ez(e.lt / 0.18) }); g.V([[e.x + s, e.y - s, 1], [e.x - s, e.y + s, 0.6]], { w: 16, ink: 1.1, dry: 0.9, seed: e.id * 20 + 1, p: ez((e.lt - 0.18) / 0.18) }); },
      ring(g, e) { (e.soort === 'inkt' ? g.B : g.V)(cirkel(e.x, e.y, e.rx, e.ry / e.rx, 24, -2.2, 1.9), { w: 9, ink: 1.1, dry: 0.9, seed: e.id * 20, p: ez(e.lt / 0.45) }); },
      vraag(g, e) { const r = 68 * e.s, k = e.s / 2.06, z = e.id * 20; g.B(cirkel(e.x, e.y, r), { w: 30 * k, ink: 1.3, dry: 0.5, seed: z, p: ez(e.lt / 1.0) });
        g.B([[e.x - 42 * k, e.y - 35 * k, 0.7], [e.x - 8 * k, e.y - 73 * k, 1], [e.x + 38 * k, e.y - 45 * k, 1], [e.x + 12 * k, e.y + 9 * k, 0.8], [e.x, e.y + 49 * k, 0.5]], { w: 17 * k, ink: 1.3, dry: 0.6, seed: z + 1, p: ez((e.lt - 0.7) / 0.45) });
        g.B([[e.x - 2 * k, e.y + 79 * k, 1], [e.x + 2 * k, e.y + 85 * k, 0.9]], { w: 17 * k, ink: 1.4, dry: 0.1, seed: z + 2, pool: 0.6, p: cl((e.lt - 1.15) / 0.1) }); },
      baan(g, e) { g.B([[e.x, e.y, 1], [e.x + e.w * 0.3, e.y - 8, 0.9], [e.x + e.w * 0.64, e.y + 4, 0.7], [e.x + e.w, e.y - 4, 0.3]], { w: 26, ink: 1.15, dry: e.open ? 1.9 : 0.8, seed: e.id * 20, p: ez(e.lt / 0.8) }); if (e.open) g.T("?", e.x + e.w + 6, e.y - 16, 70, { italic: false, col: VCOL, reveal: cl((e.lt - 0.8) / 0.2) }); },
      munten(g, e) { const z = e.id * 20, rr = H.rng(z); g.B([[e.x - 100, e.y - 70, 0.6], [e.x - 74, e.y + 16, 1], [e.x, e.y + 52, 1], [e.x + 74, e.y + 16, 1], [e.x + 100, e.y - 70, 0.6]], { w: 15, ink: 1.25, dry: 0.7, seed: z, p: ez(e.lt / 0.5) });
        for (let i = 0; i < e.n; i++) { const kol = i % 4, rij = Math.floor(i / 4), dx = e.x - 62 + kol * 42 + (rij % 2) * 20, dy = e.y - rij * 40, sx = e.x + rr.range(-160, 220), u = H.ease.out(cl((e.lt - 0.3 - i * 0.15) / 0.6)); if (u <= 0) continue;
          g.B(cirkel(lerp(sx, dx, u) + Math.sin(u * 7 + i) * 18 * (1 - u), lerp(e.y - 330, dy, u), 19, 1, 14), { w: 6.5, ink: 1.2, dry: 0.6, seed: z + 2 + i, pool: 0.2 }); } },
      maanden(g, e) { for (let i = 0; i < e.n; i++) g.B(cirkel(e.x + i * e.stap, e.y, 32, 1, 18), { w: 8, ink: 1.1, dry: 0.9, seed: e.id * 20 + i, tone: 0.75, p: ez((e.lt - i * 0.2) / 0.35) }); },
      getal(g, e) { const acc = e.soort === 'accent'; g.T(euro(e.tot * H.ease.out(cl(e.lt / 0.7))), e.x, e.y, e.maat, { italic: false, col: acc ? VCOL : '22,20,19', reveal: cl(e.lt / 0.25) });
        g.B([[e.x, e.y + 26, 0.5], [e.x + e.maat * 2, e.y + 34, 1], [e.x + e.maat * 4.4, e.y + 22, 0.4]], { w: 10, ink: 1, dry: 1.4, seed: e.id * 20, p: ez((e.lt - 0.6) / 0.4) }); },
      band(g, e) { const bw = e.w / e.delen; g.was(e.x, e.y, e.w * ez(e.lt / 0.7), e.h, 0.17);
        for (let i = 1; i < e.delen; i++) g.B([[e.x + i * bw, e.y - 16, 0.9], [e.x + i * bw + 2, e.y + e.h / 2, 1], [e.x + i * bw, e.y + e.h + 16, 0.5]], { w: 8, ink: 1.2, dry: 0.8, seed: e.id * 20 + i, p: ez((e.lt - 0.5 - i * 0.14) / 0.22) });
        for (let i = 0; i < e.delen; i++) { g.B(cirkel(e.x + (i + 0.5) * bw, e.y + e.h / 2, 30, 1, 18), { w: 8, ink: 1.2, dry: 0.7, seed: e.id * 20 + 10 + i, p: ez((e.lt - 1.0 - i * 0.14) / 0.3) }); g.T(String(i + 1), e.x + (i + 0.5) * bw, e.y - 26, 40, { align: 'center', italic: false, reveal: cl((e.lt - 1.2 - i * 0.13) / 0.1) }); } },
      berg(g, e) { const hw = e.w / 2, z = e.id * 20; g.B([[e.x - hw, e.y + e.h, 0.5], [e.x - hw * 0.63, e.y + e.h * 0.74, 0.8], [e.x - hw * 0.29, e.y + e.h * 0.36, 1], [e.x, e.y, 1], [e.x + hw * 0.21, e.y + e.h * 0.28, 0.9], [e.x + hw * 0.53, e.y + e.h * 0.7, 0.8], [e.x + hw, e.y + e.h * 0.93, 0.4]], { w: 22, ink: 1.25, dry: 0.75, seed: z, p: ez(e.lt / 1.0) });
        g.B([[e.x - hw * 0.55, e.y + e.h, 0.5], [e.x - hw * 0.26, e.y + e.h * 0.7, 0.8], [e.x - hw * 0.08, e.y + e.h * 0.36, 0.5]], { w: 9, ink: 1, dry: 1.3, seed: z + 1, tone: 0.6, p: ez((e.lt - 0.5) / 0.6) }); },
      vreugde(g, e) { for (let i = 0; i < 6; i++) { const u = cl((e.lt - i * 0.22) / 3.0); if (u <= 0 || u >= 1) continue; const x = e.x - 110 + i * 46 + Math.sin(u * 5 + i) * 30, y = e.y + 60 - u * e.r * 2 - i * 14, v = 12 + 5 * Math.sin(e.lt * 9 + i);
        g.B([[x - 20, y - v, 0.3], [x, y, 1], [x + 20, y - v, 0.3]], { w: 5, ink: 1.2, dry: 0.5, seed: e.id * 20 + i, pool: 0, tone: 1 - u * 0.5 }); } },
      onbekend(g, e) { const m = ez(e.lt / 1.4); g.nevel(m * 1.2, e.x, e.y, e.w, e.h, e.id * 7 + 1, 60); g.nevel(m, e.x, e.y, e.w * 0.8, e.h * 0.7, e.id * 7 + 2, -40); g.T('?', e.x, e.y + e.h * 0.42, 110, { align: 'center', italic: false, col: VCOL, alpha: 0.55, reveal: cl((e.lt - 1.6) / 0.2) }); },
      stenen(g, e) { const bw = e.w / e.n; for (let i = 0; i < e.n; i++) { const x = e.x + i * bw; g.B([[x, e.y + 34, 0.6], [x + bw * 0.4, e.y + 28, 1], [x + bw - 26, e.y + 36, 0.5]], { w: 28, ink: 1.3, dry: 0.7, seed: e.id * 20 + i, p: ez((e.lt - i * 0.26) / 0.3) }); g.T(String(i + 1), x + bw * 0.42, e.y, 46, { align: 'center', italic: false, reveal: cl((e.lt - 0.12 - i * 0.26) / 0.1) }); } },
      streep(g, e) { g.B([[e.x, e.y + 4, 1], [e.x + e.w * 0.33, e.y - 4, 1], [e.x + e.w * 0.67, e.y + 6, 0.8], [e.x + e.w, e.y, 0.4]], { w: 24, ink: 1.3, dry: 1.1, seed: e.id * 20, p: ez(e.lt / 0.6) }); g.V([[e.x + e.w + 28, e.y, 1], [e.x + e.w + 32, e.y + 4, 0.9]], { w: 22, ink: 1.4, dry: 0.1, seed: e.id * 20 + 1, pool: 0.6, p: cl((e.lt - 0.6) / 0.1) }); },
    },
    eind(g, t, info) {
      const { ctx } = g;
      pressInk(ctx, INKL, g.IB, null); pressInk(ctx, VERL, g.VB, `rgb(${VERM})`);
      g.laat.forEach((f) => f());
      // een veeg mist bij elke knip, zodat het shot zacht begint
      const m = 1 - cl(info.shotTijd / 0.45); if (m > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(30px)'; const mr = H.rng(Math.round((t - info.shotTijd) * 10)); for (let k = 0; k < 6; k++) { ctx.fillStyle = `rgba(239,231,214,${mr.range(0.5, 0.8) * m})`; ctx.beginPath(); ctx.ellipse(mr.range(0, W), mr.range(150, 950), mr.range(240, 420), mr.range(50, 100), 0, 0, 7); ctx.fill(); } ctx.restore(); }
      inkText(ctx, info.kop[0], 56, 84, 44, { italic: false }); inkText(ctx, info.kop[1], 664, 82, 30, { align: 'right', alpha: 0.75 });
      const gr = info.groep; if (!gr) return;
      ctx.save(); ctx.font = '600 48px "Cormorant Garamond"'; const sp = ctx.measureText(' ').width, ws = gr.map((q) => ctx.measureText(q.t).width); ctx.restore();
      let x = (W - ws.reduce((a, b) => a + b, 0) - sp * (gr.length - 1)) / 2;
      gr.forEach((q, i) => { inkText(ctx, q.t, x, 1040, 48, { italic: false, col: t >= q.a && t < q.b ? VCOL : '22,20,19', alpha: t >= q.a ? 0.95 : 0.55 }); x += ws[i] + sp; });
    },
  };
})();
