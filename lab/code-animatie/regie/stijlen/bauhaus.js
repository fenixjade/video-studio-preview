// Stijl Bauhaus Poster voor de regiemotor: weet alleen hoe elk onderdeel getekend wordt.
// Gereedschap uit bauhaus-kit.js. Elk onderdeel krijgt e (plek en maten uit het script, p = 0..1 opkomst, lt = seconden sinds het begon).
window.STIJL = (function () {
  const { W, HH, C, papier, plateCtx, platen, PLATE_COLS, inkify, F, tag, pijl, tekst, schijf, kruis, ringLijn, vraag, figuur } = BK;
  const E = H.ease, cl = H.clamp, lerp = H.lerp, pop = (p) => E.back(cl(p)), na = (e, d, duur = 0.3) => cl((e.lt - d) / duur);
  const klein = (s) => s.replace(/^\p{Lu}(?=\p{Ll})/u, (m) => m.toLowerCase());   // de stijl zet alles in onderkast, afkortingen blijven
  const euro = (n) => '€ ' + Math.round(n).toLocaleString('nl-NL');
  const LABEL = { accent: [C.red, C.cream], geel: [C.yellow, C.black], licht: [C.cream, C.black] };
  return {
    lettertypen: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=block',
    fonts: ['700 40px "Space Grotesk"', '400 40px "Space Grotesk"'],
    begin(ctx, t, cam) { ctx.drawImage(papier(), 0, 0); const c = plateCtx(); c.save(); c.translate(360, 530); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); return { ctx, c, t }; },
    el: {
      tekst({ c }, e) { const s = e.soort || ''; c.save(); c.translate(0, -(1 - pop(e.p * 1.5)) * 26); tekst(c, klein(e.t), e.x, e.y, e.maat, s.startsWith('accent') ? C.red : C.black, 'left', s === 'klein' ? 400 : 700); c.restore(); },
      label({ c }, e) { const k = LABEL[e.soort] || [C.black, C.cream]; tag(c, klein(e.t), e.x, e.y, e.p, e.maat || 34, k[0], k[1]); },
      zon({ c }, e) { schijf(c, e.x, e.y + (1 - E.out(e.p)) * 50, e.r * pop(e.p), C.yellow); c.fillStyle = C.black; c.fillRect(e.x - e.r * 1.5, e.y + e.r * 0.05, e.r * 2.6 * E.out(na(e, 0.2, 0.5)), 12); },
      grond({ c }, e) { c.fillStyle = C.black; c.fillRect(e.x0, e.y, (e.x1 - e.x0) * E.out(cl(e.lt / 0.6)), 10); },
      figuur({ c }, e) { const u = e.u || 0, x = e.loop ? lerp(e.x, e.loop.naar, E.inOut(u)) : e.x, loopt = u > 0 && u < 1, spr = e.spring ? Math.abs(Math.sin(e.lt * 5.2)) * 40 : 0;
        figuur(c, x, e.y - spr, (e.s || 1) * 0.62 * pop(e.p), C.red, e.spring ? C.blue : C.black, loopt ? Math.sin(e.nu * 22) : spr > 4 ? 0.5 : 0); },
      gebouw({ c }, e) { const s = e.s || 1, gb = E.out(cl(e.lt / 0.5)), x = e.x - 110 * s, y = e.y;
        c.fillStyle = C.blue; c.fillRect(x, y - 190 * s * gb, 220 * s, 190 * s * gb);
        if (gb >= 1) { c.fillStyle = C.black; c.beginPath(); c.moveTo(x - 16 * s, y - 190 * s); c.lineTo(x + 236 * s, y - 190 * s); c.lineTo(e.x, y - (190 + 80 * pop(na(e, 0.45))) * s); c.closePath(); c.fill();
          c.fillStyle = C.cream; for (let i = 0; i < 4; i++) c.fillRect(x + (24 + i * 50) * s, y - 160 * s, 22 * s, 160 * s * E.out(na(e, 0.5 + i * 0.06))); }
        tag(c, e.label, e.x, y - 300 * s, na(e, 0.7), 40 * s, C.red, C.cream); },
      kruis({ c }, e) { kruis(c, e.x, e.y, e.s, E.out(cl(e.lt / 0.25)), C.red, 26); },
      ring({ c }, e) { ringLijn(c, e.x, e.y, e.rx, e.ry, cl(e.lt / 0.5), e.soort === 'inkt' ? C.black : C.red, 9, 0); },
      vraag({ c }, e) { const r = 95 * e.s * pop(e.p * 0.8) * (1 + 0.04 * Math.sin(e.lt * 5)); schijf(c, e.x, e.y, r, C.red); vraag(c, e.x, e.y, r / 190);
        for (let i = 0; i < 6; i++) { const a = i * 1.05 + e.lt * 0.9, rr = 150 * e.s, s = (20 + (i % 3) * 7) * pop(na(e, i * 0.07)), x = e.x + Math.cos(a) * rr, y = e.y + Math.sin(a) * rr * 0.7;
          if (i % 3 === 0) { c.fillStyle = C.yellow; c.fillRect(x - s, y - s, 2 * s, 2 * s); } else if (i % 3 === 1) { c.fillStyle = C.blue; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s, y + s); c.lineTo(x - s, y + s); c.closePath(); c.fill(); } else schijf(c, x, y, s, C.black); } },
      baan({ c }, e) { const b = E.out(cl(e.lt / 0.8)), lang = e.w * (e.open ? 0.6 + 0.16 * Math.sin(e.lt * 2.2) : 1) * b;
        c.fillStyle = C.black; c.fillRect(e.x, e.y - 48, e.w * b, 8); c.fillRect(e.x, e.y + 40, e.w * b, 8); c.fillStyle = C.yellow; c.fillRect(e.x, e.y - 32, lang, 64);
        schijf(c, e.x + 40, e.y, 26 * pop(na(e, 0.3)), C.black); if (e.lt > 0.5) tekst(c, '€', e.x + 40, e.y + 14, 38, C.yellow, 'center'); if (e.open && b > 0.9) vraag(c, e.x + lang + 40, e.y, 0.34, C.red); },
      munten({ c }, e) { const r = H.rng(e.id * 7 + 1);
        for (let i = 0; i < e.n; i++) { const kol = i % 3, rij = Math.floor(i / 3), dx = e.x - 78 + kol * 78, dy = e.y - rij * 62, a = r.range(0, 6.28), p = E.out(na(e, i * 0.11, 0.55)); if (p <= 0) continue;
          const x = lerp(e.x + Math.cos(a) * 800, dx, p), y = lerp(e.y - 100 + Math.sin(a) * 800, dy, p);
          if (i % 3 !== 1) { schijf(c, x, y, 34, C.yellow); schijf(c, x, y, 13, C.black); } else { c.fillStyle = C.blue; c.fillRect(x - 38, y - 25, 76, 50); schijf(c, x, y, 12, C.cream); } } },
      maanden({ c }, e) { for (let i = 0; i < e.n; i++) { const s = pop(na(e, i * 0.16, 0.25)); if (s <= 0) continue; const x = e.x + i * e.stap, y = e.y;
        c.fillStyle = C.black; c.fillRect(x - 40 * s, y - 40 * s, 80 * s, 80 * s); c.fillStyle = i % 2 ? C.blue : C.yellow; c.fillRect(x - 40 * s, y - 40 * s, 80 * s, 20 * s); if (s > 0.9) vraag(c, x, y + 14, 0.24, C.cream); } },
      getal({ c }, e) { const acc = e.soort === 'accent', n = e.tot * E.out(cl(e.lt / 0.7)), str = euro(n); c.save(); c.font = F(e.maat); const w = c.measureText(euro(e.tot)).width + e.maat * 0.5; c.restore();
        c.fillStyle = acc ? C.blue : C.red; c.fillRect(e.x, e.y - e.maat * 1.02, w * E.out(cl(e.lt / 0.3)), e.maat * 1.34); if (e.lt > 0.25) tekst(c, str, e.x + e.maat * 0.2, e.y, e.maat, C.cream); },
      band({ c }, e) { const bal = E.out(cl(e.lt / 0.5)), bw = e.w / e.delen;
        for (let i = 0; i < e.delen; i++) { const open = E.out(na(e, 0.7 + i * 0.12, 0.4)), x = e.x + i * bw + (i - (e.delen - 1) / 2) * 8 * open;
          c.fillStyle = C.yellow; c.fillRect(e.x + (x - e.x) * bal, e.y, bw * bal - 6 * open, e.h);
          if (e.lt > 1.2 + i * 0.13) { if (e.elk) tekst(c, e.elk, x + bw / 2 - 3, e.y + e.h * 0.62, 32, C.black, 'center'); const s = pop(na(e, 1.2 + i * 0.13, 0.25)); c.fillStyle = C.black; c.fillRect(x + bw / 2 - 3 - 24 * s, e.y - 40 - 24 * s, 48 * s, 48 * s); if (s > 0.8) tekst(c, String(i + 1), x + bw / 2 - 3, e.y - 28, 34, C.cream, 'center'); } }
        for (let i = 1; i < e.delen; i++) { const k = na(e, 0.5 + i * 0.12, 0.15), k2 = na(e, 0.7 + i * 0.12, 0.2); if (k > 0 && k2 < 1) { c.fillStyle = C.black; c.fillRect(e.x + i * bw - 3, e.y - 20, 6, (e.h + 40) * k); } } },
      berg({ c }, e) { const g = E.out(cl(e.lt / 0.7)); c.fillStyle = C.blue; c.beginPath(); c.moveTo(e.x - e.w / 2, e.y + e.h); c.lineTo(e.x, e.y + e.h * (1 - g)); c.lineTo(e.x + e.w / 2, e.y + e.h); c.closePath(); c.fill();
        c.fillStyle = C.black; c.fillRect(e.x - e.w / 2, e.y + e.h, e.w * g, 10); },
      vreugde({ c }, e) { const z = pop(e.p * 0.8); c.save(); c.translate(e.x, e.y); c.rotate(e.lt * 0.35); c.fillStyle = C.yellow; for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(-20, -e.r * 0.45); c.lineTo(20, -e.r * 0.45); c.lineTo(0, -e.r * 0.45 - e.r * z); c.closePath(); c.fill(); } c.restore(); },
      onbekend({ c }, e) { const r = H.rng(e.id * 13 + 5); for (let i = 0; i < e.n; i++) { const x = e.x + r.range(-0.5, 0.5) * e.w, y = e.y + r.range(-0.5, 0.5) * e.h, s = 56 * pop(na(e, i * 0.5, 0.4)); if (s <= 0) continue; const dy = Math.sin(e.lt * 2 + i) * 8;
        c.save(); c.translate(x, y + dy); c.rotate(Math.sin(e.lt * 3 + i * 2) * 0.12); c.fillStyle = C.black; c.fillRect(-s, -s, 2 * s, 2 * s); c.restore(); vraag(c, x, y + dy + 6, 0.38 * (s / 56), i % 2 ? C.yellow : C.cream); } },
      stenen({ c }, e) { const bw = e.w / e.n; c.fillStyle = C.black; c.fillRect(e.x - 12, e.y - 24, (e.w + 24) * E.out(cl(e.lt / 0.4)), 10);
        for (let i = 0; i < e.n; i++) { const s = E.out(na(e, i * 0.26, 0.25)); if (s <= 0) continue; c.fillStyle = C.yellow; c.fillRect(e.x + i * bw, e.y, (bw - 12) * s, 70); if (s >= 1) tekst(c, String(i + 1), e.x + i * bw + (bw - 12) / 2, e.y + 52, 44, C.black, 'center'); } },
      streep({ c }, e) { const g = E.out(cl(e.lt / 0.6)); c.fillStyle = C.black; c.fillRect(e.x, e.y - 11, e.w * g, 22); schijf(c, e.x + e.w + 30, e.y, 17 * pop(na(e, 0.6)), C.red); },
    },
    eind({ ctx, c }, t, info) {
      c.restore();
      c.fillStyle = C.cream; c.fillRect(0, 0, W, 112); c.fillStyle = C.red; c.fillRect(40, 52, 26, 26);
      tekst(c, info.kop[0], 78, 76, 32); tekst(c, info.kop[1], 680, 74, 24, C.black, 'right', 400); c.fillStyle = C.black; c.fillRect(40, 96, 640, 6);
      c.fillStyle = C.cream; c.fillRect(0, 966, W, HH - 966); c.fillStyle = C.black; c.fillRect(40, 966, W - 80, 5); c.fillRect(40, 1073, W - 80, 5);
      const g = info.groep;
      if (g) { c.save(); c.font = F(42); c.textBaseline = 'middle'; c.textAlign = 'left'; const sp = c.measureText(' ').width, ws = g.map((q) => c.measureText(q.t).width); let x = (W - ws.reduce((a, b) => a + b, 0) - sp * (g.length - 1)) / 2;
        g.forEach((q, i) => { if (t >= q.a && t < q.b) { c.fillStyle = C.yellow; c.fillRect(x - 7, 992, ws[i] + 14, 60); } c.fillStyle = C.black; c.fillText(q.t, x, 1024); x += ws[i] + sp; }); c.restore(); }
      // drukken: platen met registerverschil, inkt, vouw, korrel
      const reg = { yellow: [2, -1], red: [-1.5, 1], blue: [1, 2], black: [0, 0] }, L = H.layer(W, HH), lc = L.getContext('2d'); lc.globalCompositeOperation = 'multiply';
      platen().forEach((pl, i) => { const o = reg[PLATE_COLS[i]]; lc.drawImage(pl, o[0], o[1]); });
      inkify(L, 21, 0.22, 0.004); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(L, 0, 0); ctx.restore();
      H.grain(ctx, W, HH, 0.06, 9 + Math.floor(t * 12), true); H.vignette(ctx, W, HH, 0.18, '60,40,20');
    },
  };
})();
