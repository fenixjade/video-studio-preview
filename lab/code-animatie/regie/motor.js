// De motor van de regie: leest een regiescript (window.REGIE), de woordtijden (window.WOORDEN) en een stijl (window.STIJL).
// Het script zegt wat er te zien is en bij welk woord; de stijl weet alleen hoe iets getekend wordt.
// Elk shot kiest een tafereel en een kader (waar de camera op staat en hoe dichtbij); bij elk nieuw shot wordt geknipt.
// Ankers: "morgen" (eerste keer dat het woord valt), "geld#2" (tweede keer), "morgen+0.3" (0,3 s later), of een getal in seconden.
(function () {
  const lerp = (a, b, u) => a + (b - a) * u, cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const norm = (s) => s.toLowerCase().replace(/[.,?!:;]/g, '');
  const tijd = (anker) => {
    if (typeof anker === 'number') return anker;
    const m = /^(.+?)(?:#(\d+))?([+-]\d+(?:\.\d+)?)?$/.exec(anker), w = norm(m[1]), n = +(m[2] || 1), af = +(m[3] || 0); let k = 0;
    for (const [tk, a] of window.WOORDEN) if (norm(tk) === w && ++k === n) return a + af;
    throw new Error('anker niet gevonden in de stem: ' + anker);
  };
  const R = window.REGIE, S = window.STIJL;
  const shots = R.shots.map((s) => Object.assign({}, s, { a: tijd(s.bij) })).sort((p, q) => p.a - q.a);
  let id = 0;
  for (const naam in R.taferelen) {
    const eerste = shots.find((s) => s.tafereel === naam);
    if (!eerste) throw new Error('tafereel zonder shot: ' + naam);
    R.taferelen[naam].forEach((e) => { if (!S.el[e.wat]) throw new Error('de stijl kent dit onderdeel niet: ' + e.wat);
      e.id = ++id; e.a = e.bij == null ? eerste.a : tijd(e.bij); e.z = e.tot == null ? 1e9 : tijd(e.tot); if (e.loop) e.loop.a = tijd(e.loop.bij); });
  }
  shots.forEach((s) => { if (!R.taferelen[s.tafereel]) throw new Error('shot verwijst naar onbekend tafereel: ' + s.tafereel); });
  // ondertitels: groepjes van hooguit vier woorden
  const groepen = (() => { const w = window.WOORDEN, g = []; let cur = []; const sluit = () => { if (cur.length) { g.push(cur); cur = []; } };
    w.forEach((x, i) => { cur.push({ t: x[0], a: x[1], b: i + 1 < w.length ? Math.min(w[i + 1][1], x[1] + 1.2) : x[1] + 0.8 });
      if (/[.,?!]$/.test(x[0]) || cur.length >= 4 || cur.reduce((s, q) => s + q.t.length + 1, 0) > 20) sluit(); }); sluit(); return g; })();
  window.SHOTLIJST = shots;   // voor de regiepagina: de shots met hun begintijd
  window.DUUR = R.duur; window.SHOTS = shots.map((s) => [+s.a.toFixed(2), s.tafereel, s.kader.zoom]);
  window.teken = (ctx, t) => {
    let i = 0; while (i + 1 < shots.length && shots[i + 1].a <= t) i++;
    const s = shots[i], eind = i + 1 < shots.length ? shots[i + 1].a : R.duur, u = cl((t - s.a) / (eind - s.a));
    const k0 = s.kader, k1 = s.naar || { op: k0.op, zoom: k0.zoom * 1.05 };   // zonder opgave kruipt de camera een klein beetje naar voren
    const cam = { x: lerp(k0.op[0], k1.op[0], u), y: lerp(k0.op[1], k1.op[1], u), z: lerp(k0.zoom, k1.zoom, u) };
    const g = S.begin(ctx, t, cam);
    for (const e of R.taferelen[s.tafereel]) {
      if (t < e.a || t > e.z) continue;
      const ev = Object.assign({}, e, { p: cl((t - e.a) / (e.duur || 0.4)), lt: t - e.a, nu: t });
      if (e.loop) ev.u = cl((t - e.loop.a) / (e.loop.duur || 0.9));
      S.el[e.wat](g, ev);
    }
    S.eind(g, t, { kop: R.kop, shotTijd: t - s.a, groep: groepen.find((q) => t >= q[0].a - 0.05 && t < q[q.length - 1].b + 0.25) });
  };
})();
