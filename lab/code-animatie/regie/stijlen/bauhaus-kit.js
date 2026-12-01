// Gereedschap van de stijl Bauhaus Poster (papier, kleurplaten, inkt, label, pijl, figuur), overgenomen uit
// ../../bauhaus-dag1/film.js (oorspronkelijk uit atlas2d/styles/bauhaus-poster.js). Automatisch samengesteld; hier niet met de hand aanpassen.
window.BK = (function () {
  const W = 720, HH = 1280, E = H.ease, cl = H.clamp;
  const C = { cream: '#ece2c9', red: '#cf3a2a', yellow: '#efb526', blue: '#1f4f9b', black: '#1c1a18' };
  const fieldNoise = (w, h, seed, cell, oct, sx = 1, sy = 1) => {
    const nz = H.makeNoise(seed), gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, g = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) g[j * gw + i] = nz.fbm2(i * 0.35 * sx, j * 0.35 * sy, oct);
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { const fy = y / cell, j = fy | 0, ty = fy - j;
      for (let x = 0; x < w; x++) { const fx = x / cell, i = fx | 0, tx = fx - i, k = j * gw + i;
        const a = g[k] + (g[k + 1] - g[k]) * tx, b = g[k + gw] + (g[k + gw + 1] - g[k + gw]) * tx; out[y * w + x] = a + (b - a) * ty; } }
    return out;
  };
  const CACHE = {}, cachedField = (key, ...a) => CACHE[key] || (CACHE[key] = fieldNoise(...a));
  const inkify = (layer, seed, mottle, speck) => {
    const c = layer.getContext('2d'), w = layer.width, h = layer.height, img = c.getImageData(0, 0, w, h), d = img.data;
    const n1 = cachedField('ink1' + seed, w, h, seed, 5, 3), n2 = cachedField('ink2' + seed, w, h, seed + 9, 40, 3), r = H.rng(seed + 3);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      if (!d[i + 3]) { r(); continue; }
      let a = 1 - mottle * Math.max(0, n1[p] * 1.6 + n2[p] * 0.9);
      if (r() < speck * (0.4 + Math.max(0, n2[p]) * 3)) a *= 0.25;
      d[i + 3] *= cl(a, 0, 1);
    }
    c.putImageData(img, 0, 0);
  };
  let PAPIER = null;
  const papier = () => {
    if (PAPIER) return PAPIER;
    const cv = H.layer(W, HH), x = cv.getContext('2d'), img = x.createImageData(W, HH), pd = img.data;
    const lo = cachedField('lo', W, HH, 11, 24, 4), fib = cachedField('fib', W, HH, 12, 2, 2, 3.5, 0.5), r0 = H.rng(5);
    const base = H.hex(C.cream), tan = H.hex('#c9ab78');
    for (let y = 0, p = 0; y < HH; y++) for (let xx = 0; xx < W; xx++, p++) {
      const ex = Math.min(xx, W - xx) / W, ey = Math.min(y, HH - y) / HH;
      const edge = Math.pow(1 - cl(Math.min(ex * 2.2, ey * 3.2) + lo[p] * 0.15, 0, 1), 3);
      const k = 0.35 * edge + 0.12 * Math.max(0, lo[p]);
      const s = 1 + fib[p] * 0.035 + (r0() - 0.5) * 0.04, i = p * 4;
      pd[i] = (base[0] + (tan[0] - base[0]) * k) * s; pd[i + 1] = (base[1] + (tan[1] - base[1]) * k) * s; pd[i + 2] = (base[2] + (tan[2] - base[2]) * k) * s; pd[i + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    const rf = H.rng(77);
    for (let i = 0; i < 26; i++) { const px = rf.range(0, W), py = rf.range(0, HH), rr = rf.range(2, 10), g = x.createRadialGradient(px, py, 0, px, py, rr);
      g.addColorStop(0, 'rgba(140,90,40,0.22)'); g.addColorStop(1, 'rgba(140,90,40,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, rr, 0, 7); x.fill(); }
    return (PAPIER = cv);
  };
  // kleurplaten: elke vulling komt op zijn eigen plaat en wordt uit de andere uitgespaard (crème spaart alles uit)
  const PLATE_COLS = ['yellow', 'red', 'blue', 'black'];
  const PLATE_OF = { [C.yellow]: 0, [C.red]: 1, [C.blue]: 2, [C.black]: 3 };
  let PLATES = null;
  const plateCtx = () => {
    if (!PLATES) PLATES = PLATE_COLS.map(() => H.layer(W, HH));
    const cs = PLATES.map((pl) => { const x = pl.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, HH); return x; });
    let fill = C.black, stroke = C.black;
    const paint = (style, op) => { const k = style in PLATE_OF ? PLATE_OF[style] : style === C.cream ? -1 : 3;
      cs.forEach((x, i) => { if (i === k) op(x); else { x.globalCompositeOperation = 'destination-out'; op(x); x.globalCompositeOperation = 'source-over'; } }); };
    const DRAW = { fill: 1, fillRect: 1, fillText: 1, stroke: 2, strokeRect: 2, strokeText: 2 };
    return new Proxy({}, {
      get(_, prop) {
        if (prop === 'fillStyle') return fill; if (prop === 'strokeStyle') return stroke;
        const v = cs[0][prop];
        if (typeof v !== 'function') return v;
        if (DRAW[prop]) return (...a) => paint(DRAW[prop] === 1 ? fill : stroke, (x) => x[prop](...a));
        if (prop === 'measureText' || prop.startsWith('create') || prop.startsWith('get') || prop.startsWith('isPoint')) return (...a) => cs[0][prop](...a);
        return (...a) => { let r; cs.forEach((x) => { r = x[prop](...a); }); return r; };
      },
      set(_, prop, v) { if (prop === 'fillStyle') fill = v; else if (prop === 'strokeStyle') stroke = v; cs.forEach((x) => { x[prop] = v; }); return true; },
    });
  };

  // ---------- tekenhulpjes ----------
  const F = (size, w = 700) => `${w} ${size}px "Space Grotesk"`;
  const tag = (c, txt, x, y, p, size = 30, bg = C.black, fg = C.cream, rot = 0) => {
    if (p <= 0) return;
    c.save(); c.font = F(size); c.textBaseline = 'middle';
    const w = c.measureText(txt).width + size * 0.9, h = size * 1.5, dy = -(1 - E.back(Math.min(1, p))) * 30;
    c.translate(x, y + dy); c.rotate(rot);
    c.fillStyle = bg; c.fillRect(-w / 2, -h / 2, w, h);
    c.fillStyle = fg; c.textAlign = 'center'; c.fillText(txt, 0, 1);
    c.restore();
  };
  const pijl = (c, x0, y0, x1, y1, p, w = 10, col = C.black) => {
    if (p <= 0) return;
    const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), l = L * p;
    c.save(); c.translate(x0, y0); c.rotate(a); c.fillStyle = col;
    c.fillRect(0, -w / 2, Math.max(0, l - w * 2), w);
    c.beginPath(); c.moveTo(l, 0); c.lineTo(l - w * 2.6, -w * 1.5); c.lineTo(l - w * 2.6, w * 1.5); c.closePath(); c.fill();
    c.restore();
  };
  const tekst = (c, txt, x, y, size, col = C.black, align = 'left', w = 700) => { c.save(); c.font = F(size, w); c.textBaseline = 'alphabetic'; c.textAlign = align; c.fillStyle = col; c.fillText(txt, x, y); c.restore(); };
  const schijf = (c, x, y, r, col) => { if (r <= 0) return; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const kruis = (c, x, y, s, p, col = C.red, dik = 16) => { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillStyle = col; c.fillRect(-s * p, -dik / 2, 2 * s * p, dik); c.fillRect(-dik / 2, -s * p, dik, 2 * s * p); c.restore(); };
  const ringLijn = (c, x, y, rx, ry, p, col = C.red, dik = 9, rot = -0.06) => { if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = dik; c.beginPath(); c.ellipse(x, y, rx, ry, rot, -Math.PI * 0.6, -Math.PI * 0.6 + Math.PI * 2 * Math.min(1, p)); c.stroke(); c.restore(); };
  // vraagteken uit cirkelboog en blokjes (zoals in het voorbeeld van de stijl), s = schaal
  const vraag = (c, x, y, s, col = C.cream) => { if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
    c.beginPath(); c.arc(0, -55, 62, Math.PI, Math.PI * 2.5); c.arc(0, -55, 30, Math.PI * 2.5, Math.PI, true); c.closePath(); c.fill();
    c.fillRect(-16, -2, 32, 50); c.fillRect(-16, 66, 32, 32); c.restore(); };
  // figuur uit basisvormen: cirkel (hoofd), driehoek (lijf), twee balken (benen). (x, y) = voeten midden.
  const figuur = (c, x, y, s, kop = C.red, lijf = C.blue, stap = 0) => {
    if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = C.black; c.save(); c.translate(-22, -70); c.rotate(stap * 0.5); c.fillRect(-9, 0, 18, 70); c.restore();
    c.save(); c.translate(22, -70); c.rotate(-stap * 0.5); c.fillRect(-9, 0, 18, 70); c.restore();
    c.fillStyle = lijf; c.beginPath(); c.moveTo(0, -240); c.lineTo(78, -62); c.lineTo(-78, -62); c.closePath(); c.fill();
    schijf(c, 0, -270, 48, kop);
    c.restore();
  };
  return { W, HH, C, papier, plateCtx, platen: () => PLATES, PLATE_COLS, inkify, F, tag, pijl, tekst, schijf, kruis, ringLijn, vraag, figuur };
})();
