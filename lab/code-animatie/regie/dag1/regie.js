// Regiescript · Starten als freelancer, dag 1 · op de korte stem (out/dag1-stem-v4-kort.m4a).
// Los van de stijl: wat er te zien is, bij welk woord, en per shot waar de camera op staat.
// Regie volgens skill/regiegids.md: ongeveer elke twee seconden een ander kader, wijd / dichtbij / detail om en om,
// één zinsdeel per shot, het belangrijkste beeld (de 4) krijgt de meeste tijd, in elk shot beweegt iets.
// Plekken zijn in beeldpunten op een vel van 720 breed; zoom 1 = het hele vel, 1.7 = dichtbij.
window.REGIE = {
  duur: 58.5, stem: 'out/dag1-stem-v4-kort.m4a',
  kop: ['dag 1', 'starten als freelancer'],
  taferelen: {
    morgen: [
      { wat: 'zon', x: 560, y: 250, r: 120, bij: 'morgen' },
      { wat: 'tekst', t: 'Als ik morgen', x: 60, y: 210, maat: 56, bij: 0 },
      { wat: 'tekst', t: 'opnieuw', x: 56, y: 340, maat: 122, soort: 'kop', bij: 'opnieuw' },
      { wat: 'tekst', t: 'beginnen', x: 56, y: 452, maat: 122, soort: 'accent-kop', bij: 'beginnen' },
      { wat: 'label', t: 'als freelancer', x: 220, y: 530, bij: 'freelancer,' },
    ],
    kvk: [
      { wat: 'grond', x0: 40, x1: 680, y: 860, bij: 'zou' },
      { wat: 'label', t: 'niet meteen', x: 200, y: 560, soort: 'accent', bij: 'niet' },
      { wat: 'gebouw', x: 540, y: 860, label: 'KVK', bij: 'naar' },
      { wat: 'figuur', x: 130, y: 860, bij: 'zou', loop: { bij: 'rennen', naar: 400, duur: 0.9 } },
      { wat: 'kruis', x: 540, y: 760, s: 100, bij: 'inschrijven.' },
      { wat: 'ring', x: 540, y: 760, rx: 175, ry: 160, soort: 'inkt', bij: 'inschrijven.+0.3' },
    ],
    vraag: [
      { wat: 'vraag', x: 360, y: 400, s: 2.1, bij: 'wat' },
      { wat: 'label', t: 'het meest belangrijke', x: 360, y: 690, bij: 'meest' },
    ],
    hoelang: [
      { wat: 'tekst', t: 'hoe lang', x: 56, y: 300, maat: 128, soort: 'kop', bij: 'hoe' },
      { wat: 'tekst', t: 'kan ik nog mee', x: 60, y: 378, maat: 62, bij: 'kan' },
      { wat: 'tekst', t: 'met het geld wat ik nu heb', x: 60, y: 436, maat: 38, soort: 'klein', bij: 'met' },
      { wat: 'baan', x: 60, y: 560, w: 600, open: true, bij: 'geld' },
    ],
    geld: [
      { wat: 'tekst', t: 'al mijn geld', x: 56, y: 230, maat: 96, soort: 'kop', bij: 'al' },
      { wat: 'tekst', t: 'bij elkaar', x: 60, y: 305, maat: 72, soort: 'accent', bij: 'bij' },
      { wat: 'munten', x: 200, y: 660, n: 10, bij: 'geld#2' },
      { wat: 'label', t: 'cash', x: 200, y: 770, bij: 'cash' },
      { wat: 'gebouw', x: 520, y: 720, s: 0.85, label: 'bank', bij: 'op' },
    ],
    maanden: [
      { wat: 'tekst', t: 'hoeveel', x: 56, y: 230, maat: 100, soort: 'kop', bij: 'Hoeveel' },
      { wat: 'tekst', t: 'maanden?', x: 60, y: 322, maat: 92, soort: 'accent', bij: 'maanden' },
      { wat: 'maanden', x: 96, y: 470, n: 6, stap: 106, bij: 'ga' },
      { wat: 'tekst', t: 'omzet', x: 60, y: 760, maat: 56, bij: 'omzet' },
      { wat: 'tekst', t: '€ 0', x: 240, y: 772, maat: 112, soort: 'accent-kop', bij: '1' },
      { wat: 'ring', x: 300, y: 735, rx: 270, ry: 92, bij: 'heb#2' },
    ],
    som: [
      { wat: 'label', t: 'stel, je hebt', x: 190, y: 170, bij: 'Stel,' },
      { wat: 'getal', tot: 10000, x: 56, y: 320, maat: 132, bij: '10.000' },
      { wat: 'label', t: 'vaste lasten', x: 200, y: 430, bij: 'vaste' },
      { wat: 'tekst', t: 'voor het gemak', x: 400, y: 440, maat: 34, soort: 'klein', bij: 'voor' },
      { wat: 'getal', tot: 2500, x: 56, y: 550, maat: 100, soort: 'accent', bij: '2.500' },
    ],
    vier: [
      { wat: 'band', x: 60, y: 330, w: 600, h: 110, delen: 4, elk: '2.500', bij: 'Dan' },
      { wat: 'label', t: 'je startkapitaal', x: 360, y: 250, soort: 'accent', bij: 'startkapitaal.' },
      { wat: 'tekst', t: '4', x: 70, y: 730, maat: 260, soort: 'kop', bij: '4' },
      { wat: 'tekst', t: 'maanden', x: 250, y: 650, maat: 92, bij: 'maanden#2' },
      { wat: 'ring', x: 140, y: 640, rx: 116, ry: 112, bij: 'geld#3' },
      { wat: 'label', t: 'geld om van te leven', x: 440, y: 716, soort: 'geel', bij: 'om' },
    ],
    berg: [
      { wat: 'zon', x: 480, y: 340, r: 118, bij: 'superveel' },
      { wat: 'berg', x: 360, y: 548, w: 760, h: 260, bij: 'ik#8' },
      { wat: 'vreugde', x: 360, y: 440, r: 190, bij: 'zin', tot: 'Maar' },
      { wat: 'figuur', x: 362, y: 548, s: 1.25, spring: true, bij: 'snap' },
      { wat: 'tekst', t: 'superveel zin', x: 56, y: 200, maat: 84, soort: 'kop', bij: 'superveel', tot: 'Maar' },
      { wat: 'tekst', t: 'om voor jezelf te beginnen', x: 60, y: 262, maat: 42, soort: 'klein', bij: 'voor#2', tot: 'Maar' },
      { wat: 'onbekend', x: 360, y: 290, w: 620, h: 300, n: 5, bij: 'Maar' },
      { wat: 'label', t: 'wat er komt', x: 360, y: 330, soort: 'licht', bij: 'komt,' },
      { wat: 'stenen', x: 84, y: 900, w: 560, n: 4, bij: 'hoe#2' },
      { wat: 'label', t: 'je runway', x: 540, y: 830, soort: 'accent', bij: 'runway' },
      { wat: 'ring', x: 360, y: 905, rx: 330, ry: 62, bij: 'is#4' },
    ],
    beurt: [
      { wat: 'tekst', t: 'Reken die', x: 56, y: 240, maat: 112, soort: 'kop', bij: 'Reken' },
      { wat: 'tekst', t: 'van jou uit', x: 60, y: 340, maat: 100, soort: 'accent', bij: 'van#2' },
      { wat: 'label', t: 'nog vandaag', x: 540, y: 410, soort: 'geel', bij: 'vandaag' },
      { wat: 'tekst', t: 'je geld : vaste lasten', x: 60, y: 540, maat: 50, bij: 'jou' },
      { wat: 'tekst', t: '= ? maanden', x: 60, y: 626, maat: 72, soort: 'kop', bij: 'uit' },
    ],
    eenzin: [
      { wat: 'zon', x: 580, y: 280, r: 76, bij: 'morgen#2' },
      { wat: 'tekst', t: 'morgen', x: 60, y: 320, maat: 96, soort: 'kop', bij: 'morgen#2' },
      { wat: 'tekst', t: 'hoe verkoop je jezelf', x: 60, y: 420, maat: 58, bij: 'hoe#3' },
      { wat: 'streep', x: 60, y: 520, w: 580, bij: 'in#3' },
      { wat: 'tekst', t: 'in één zin', x: 60, y: 640, maat: 84, soort: 'accent-kop', bij: 'één' },
    ],
  },
  shots: [
    { bij: 0, tafereel: 'morgen', kader: { op: [360, 430], zoom: 1 } },
    { bij: 'opnieuw', tafereel: 'morgen', kader: { op: [300, 380], zoom: 1.3 } },
    { bij: 'zou', tafereel: 'kvk', kader: { op: [360, 650], zoom: 1 } },
    { bij: 'KVK', tafereel: 'kvk', kader: { op: [540, 720], zoom: 1.7 } },
    { bij: 'rennen', tafereel: 'kvk', kader: { op: [230, 790], zoom: 1.8 }, naar: { op: [400, 790], zoom: 1.8 } },   // meerijden
    { bij: 'inschrijven.', tafereel: 'kvk', kader: { op: [480, 740], zoom: 1.3 } },
    { bij: 'Want', tafereel: 'vraag', kader: { op: [360, 470], zoom: 0.95 }, naar: { op: [360, 430], zoom: 1.25 } },   // langzaam naar voren
    { bij: 'hoe', tafereel: 'hoelang', kader: { op: [360, 430], zoom: 1.05 } },
    { bij: 'geld', tafereel: 'hoelang', kader: { op: [470, 680], zoom: 2 }, naar: { op: [560, 680], zoom: 2 } },   // detail: het eind van de baan
    { bij: 'ik#5', tafereel: 'geld', kader: { op: [360, 500], zoom: 1 } },
    { bij: 'cash', tafereel: 'geld', kader: { op: [200, 660], zoom: 1.8 } },
    { bij: 'bank', tafereel: 'geld', kader: { op: [520, 600], zoom: 1.5 } },
    { bij: 'Hoeveel', tafereel: 'maanden', kader: { op: [360, 420], zoom: 1.05 } },
    { bij: 'zonder', tafereel: 'maanden', kader: { op: [280, 730], zoom: 1.5 } },
    { bij: 'Stel,', tafereel: 'som', kader: { op: [360, 370], zoom: 1 } },
    { bij: '10.000', tafereel: 'som', kader: { op: [330, 280], zoom: 1.45 } },
    { bij: 'vaste', tafereel: 'som', kader: { op: [360, 400], zoom: 1.1 } },
    { bij: '2.500', tafereel: 'som', kader: { op: [260, 510], zoom: 1.6 } },
    { bij: 'Dan', tafereel: 'vier', kader: { op: [360, 380], zoom: 1.2 } },
    { bij: '4', tafereel: 'vier', kader: { op: [300, 640], zoom: 1.35 }, naar: { op: [330, 640], zoom: 1.5 } },   // het belangrijkste beeld, het langst
    { bij: 'en#4', tafereel: 'vier', kader: { op: [360, 480], zoom: 1 } },
    { bij: 'ik#8', tafereel: 'berg', kader: { op: [360, 480], zoom: 1 } },
    { bij: 'zin', tafereel: 'berg', kader: { op: [380, 430], zoom: 1.6 } },
    { bij: 'Maar', tafereel: 'berg', kader: { op: [360, 440], zoom: 1.1 }, naar: { op: [360, 380], zoom: 1.1 } },   // omhoog kantelen
    { bij: 'maar#2', tafereel: 'berg', kader: { op: [360, 760], zoom: 1.2 } },
    { bij: 'runway', tafereel: 'berg', kader: { op: [360, 860], zoom: 1.5 } },
    { bij: 'Reken', tafereel: 'beurt', kader: { op: [360, 430], zoom: 1 } },
    { bij: 'en#5', tafereel: 'eenzin', kader: { op: [360, 440], zoom: 1.05 } },
    { bij: 'in#3', tafereel: 'eenzin', kader: { op: [300, 540], zoom: 1.5 }, naar: { op: [460, 560], zoom: 1.5 } },   // meerijden met de streep
  ],
};
