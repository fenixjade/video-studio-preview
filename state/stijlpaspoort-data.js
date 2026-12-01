// Stijlpaspoort: de vragen, de atlas-stijlen en de Lemo-Opuscar-stijlen langs die vragen, en het paspoort van mijnfinn.
// Gemaakt op 21 november 2026 uit lab/code-animatie/atlas2d en atlas3d; op 22 november aangevuld met de 99 stijlen van Lemo-Opuscar (lab/code-animatie/opuscar). Met de hand bij te werken; de pagina state/stijlpaspoort.html leest dit bestand.
window.STIJLPASPOORT = {
 "bijgewerkt": "22 november 2026",
 "vragen": [
  {
   "id": "ondergrond",
   "titel": "Ondergrond",
   "vraag": "Waar speelt het zich op af?",
   "uitleg": "Het vlak of de plek waar alles op staat. Dit bepaalt meteen de sfeer: papier voelt gemaakt, donker voelt als licht of scherm.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "p",
     "label": "papier"
    },
    {
     "id": "b",
     "label": "bord of wand"
    },
    {
     "id": "d",
     "label": "donker vlak, nacht of ruimte"
    },
    {
     "id": "s",
     "label": "scherm of apparaat"
    },
    {
     "id": "k",
     "label": "egaal kleurvlak of verloop"
    },
    {
     "id": "m",
     "label": "doek, stof, hout, steen of glas"
    },
    {
     "id": "t",
     "label": "tafel of studio"
    },
    {
     "id": "r",
     "label": "ruimte of landschap"
    }
   ]
  },
  {
   "id": "materiaal",
   "titel": "Materiaal",
   "vraag": "Waar is alles van gemaakt?",
   "uitleg": "Het gereedschap of de maakwijze die je in elk onderdeel terugziet. Pijlen, labels en cijfers zijn van hetzelfde materiaal.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "ink",
     "label": "inkt of verf met penseel"
    },
    {
     "id": "droog",
     "label": "potlood, pen, krijt of stift"
    },
    {
     "id": "druk",
     "label": "drukwerk (zeefdruk, lino, loden letters, raster)"
    },
    {
     "id": "papier",
     "label": "geknipt of gevouwen papier en karton"
    },
    {
     "id": "licht",
     "label": "licht (neon, gloed, straal, film)"
    },
    {
     "id": "pixel",
     "label": "pixels, tekens, blokjes of facetten"
    },
    {
     "id": "vector",
     "label": "schone vlakke vormen uit de computer"
    },
    {
     "id": "ambacht",
     "label": "handwerk (klei, vilt, draad, glas, steentjes, hout)"
    },
    {
     "id": "echt",
     "label": "echte voorwerpen (metaal, glas, hout, plastic)"
    }
   ]
  },
  {
   "id": "kleur",
   "titel": "Kleuren",
   "vraag": "Hoeveel kleuren, en hoe verdeeld?",
   "uitleg": "De opzet van het palet. De precieze kleuren staan per stijl als staaltjes bij het beeld.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "mono",
     "label": "één kleur op de ondergrond"
    },
    {
     "id": "accent",
     "label": "één kleur plus één accentkleur"
    },
    {
     "id": "beperkt",
     "label": "klein vast palet (drie tot vijf kleuren)"
    },
    {
     "id": "vol",
     "label": "vol palet, veel kleuren"
    },
    {
     "id": "neon",
     "label": "lichtkleuren op donker"
    },
    {
     "id": "pastel",
     "label": "pastel en zacht"
    }
   ]
  },
  {
   "id": "toon",
   "titel": "Licht of donker",
   "vraag": "Is het beeld als geheel licht of donker?",
   "uitleg": "Gemeten aan het proefbeeld, dus een momentopname.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "auto",
   "keuzes": [
    {
     "id": "licht",
     "label": "licht beeld"
    },
    {
     "id": "midden",
     "label": "ertussenin"
    },
    {
     "id": "donker",
     "label": "donker beeld"
    }
   ]
  },
  {
   "id": "vorm",
   "titel": "Vormen en lijn",
   "vraag": "Hoe zien de vormen eruit?",
   "uitleg": "Vlakken of lijnen, strak of met de hand, plat of met volume.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "vlak",
     "label": "vlakke vormen zonder omtrek"
    },
    {
     "id": "omtrek",
     "label": "vlak met een donkere omtreklijn"
    },
    {
     "id": "lijn",
     "label": "alleen lijn (strak, dun of gloeiend)"
    },
    {
     "id": "hand",
     "label": "losse handlijn, vaak met arcering"
    },
    {
     "id": "veeg",
     "label": "vegen, vlekken en stippen"
    },
    {
     "id": "raster",
     "label": "opgebouwd uit veel kleine eenheden (pixels, blokjes, steken, kralen)"
    },
    {
     "id": "knip",
     "label": "geknipte silhouetten in lagen"
    },
    {
     "id": "foto",
     "label": "foto's en knipsels"
    },
    {
     "id": "letter",
     "label": "de letters zijn het beeld"
    },
    {
     "id": "vol3",
     "label": "ronde, zachte volumes"
    },
    {
     "id": "hoek3",
     "label": "strakke of hoekige volumes"
    }
   ]
  },
  {
   "id": "letter",
   "titel": "Letter",
   "vraag": "Welke letter draagt de tekst?",
   "uitleg": "Het soort lettertype, afgeleid van de lettertypen die de stijl laadt. Bij sommige stijlen zijn de letters van het materiaal zelf gemaakt.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "auto",
   "keuzes": [
    {
     "id": "strak",
     "label": "strakke schreefloze letter"
    },
    {
     "id": "schreef",
     "label": "klassieke schreefletter"
    },
    {
     "id": "smal",
     "label": "vette of smalle afficheletter"
    },
    {
     "id": "hand",
     "label": "handschrift of stift"
    },
    {
     "id": "mono",
     "label": "typemachine of codeletter"
    },
    {
     "id": "pixel",
     "label": "pixelletter"
    },
    {
     "id": "sier",
     "label": "sierletter (deco, gotisch, penseel)"
    },
    {
     "id": "rond",
     "label": "ronde vriendelijke letter"
    },
    {
     "id": "gemaakt",
     "label": "gemaakt van het materiaal zelf"
    }
   ]
  },
  {
   "id": "opkomst",
   "titel": "In beeld komen",
   "vraag": "Hoe komt iets in beeld?",
   "uitleg": "De manier waarop een onderdeel verschijnt. Dit volgt bijna altijd uit het materiaal: inkt wordt getekend, karton valt, neon springt aan.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "teken",
     "label": "wordt getekend of geschreven, streek voor streek"
    },
    {
     "id": "val",
     "label": "valt, ploft of springt erop"
    },
    {
     "id": "schuif",
     "label": "schuift in beeld"
    },
    {
     "id": "vouw",
     "label": "vouwt, klapt of bouwt zich op"
    },
    {
     "id": "licht",
     "label": "licht springt aan of gloeit op"
    },
    {
     "id": "rij",
     "label": "bouwt op per rij, blokje of steek"
    },
    {
     "id": "vloei",
     "label": "vloeit, groeit of stroomt uit"
    },
    {
     "id": "druk",
     "label": "wordt gedrukt of gestempeld"
    },
    {
     "id": "fysiek",
     "label": "rolt, valt of kantelt door zwaartekracht"
    },
    {
     "id": "camera",
     "label": "staat er al; camera of licht onthult het"
    }
   ]
  },
  {
   "id": "ritme",
   "titel": "Ritme",
   "vraag": "Hoe voelt de beweging?",
   "uitleg": "Het tempo en karakter van elke beweging in de stijl.",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "vloeiend",
     "label": "vloeiend, met zachte aanloop en uitloop"
    },
    {
     "id": "kalm",
     "label": "kalm en traag, bijna stil"
    },
    {
     "id": "veer",
     "label": "verend en springerig"
    },
    {
     "id": "stap",
     "label": "in stapjes, als stop-motion"
    },
    {
     "id": "klik",
     "label": "strak en mechanisch: klikken en tikken"
    },
    {
     "id": "gewicht",
     "label": "met echt gewicht: vallen, kantelen, rollen"
    }
   ]
  },
  {
   "id": "camera",
   "titel": "Camera en wissel",
   "vraag": "Hoe beweegt de camera en hoe wissel je van scène?",
   "uitleg": "In 2D is dit de vraag hoe je van het ene naar het volgende onderwerp komt. In 3D is het bijna altijd één doorlopende camerabeweging.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "plaat",
     "label": "schuift langs één lange plaat (vel, rol, wand, tafel)"
    },
    {
     "id": "blad",
     "label": "nieuw vel, blad of kader per scène"
    },
    {
     "id": "truc",
     "label": "wissel met een truc van het medium (veeg, schudden, flits)"
    },
    {
     "id": "vlucht",
     "label": "vliegt of zoomt door één wereld"
    },
    {
     "id": "vast",
     "label": "vast kader"
    },
    {
     "id": "rij3",
     "label": "3D: rijdt mee met de actie langs een rij of route"
    },
    {
     "id": "totaal3",
     "label": "3D: begint heel dichtbij en trekt terug tot het geheel"
    },
    {
     "id": "boog3",
     "label": "3D: kraan of boog rond één onderwerp"
    },
    {
     "id": "in3",
     "label": "3D: van het geheel naar binnen"
    }
   ]
  },
  {
   "id": "nadruk",
   "titel": "Nadruk",
   "vraag": "Hoe laat je zien wat het belangrijkste is?",
   "uitleg": "Het teken voor het sleutelmoment of de fout. Bij een deel van de stijlen noemt de maker dit niet; die staan onder \"niet benoemd\".",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "ring",
     "label": "ring, kruis of streep in een accentkleur"
    },
    {
     "id": "kleur",
     "label": "alleen wat telt krijgt de accentkleur"
    },
    {
     "id": "flits",
     "label": "lichtflits, gloed of glinstering"
    },
    {
     "id": "stempel",
     "label": "stempel of klap"
    },
    {
     "id": "uitbarsting",
     "label": "stralenkrans, confetti of knal"
    },
    {
     "id": "schud",
     "label": "schudden of trillen"
    },
    {
     "id": "licht",
     "label": "het licht wijst het aan"
    },
    {
     "id": "camera",
     "label": "camera of scherpte gaat erheen"
    },
    {
     "id": "geen",
     "label": "niet benoemd"
    }
   ]
  },
  {
   "id": "afwerking",
   "titel": "Afwerking",
   "vraag": "Welke laag ligt er over het hele beeld?",
   "uitleg": "Wat het beeld af maakt. Automatisch geteld in de code en bij 3D gelezen uit de instellingen; kan dus een enkele keer missen.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "auto",
   "keuzes": [
    {
     "id": "korrel",
     "label": "korrel"
    },
    {
     "id": "vignet",
     "label": "donkere hoeken"
    },
    {
     "id": "vezel",
     "label": "papiervezel of papiertand"
    },
    {
     "id": "register",
     "label": "verschoven kleurlagen (registerverschil)"
    },
    {
     "id": "raster",
     "label": "rasterstippen"
    },
    {
     "id": "slijtage",
     "label": "slijtage (vouwen, vlekken, krassen)"
    },
    {
     "id": "wiebel",
     "label": "lijn die licht wiebelt"
    },
    {
     "id": "gloed",
     "label": "gloed rond lichte delen"
    },
    {
     "id": "glans",
     "label": "glans of glinstering"
    },
    {
     "id": "zacht",
     "label": "zachte onscherpte in lagen"
    },
    {
     "id": "laagschaduw",
     "label": "schaduw onder losse lagen"
    },
    {
     "id": "beeldbuis",
     "label": "beeldbuis of scanlijnen"
    },
    {
     "id": "diepte",
     "label": "scherptediepte (voor en achter onscherp)"
    },
    {
     "id": "beweging",
     "label": "bewegingsonscherpte"
    },
    {
     "id": "filter",
     "label": "tekenfilter over het hele beeld"
    },
    {
     "id": "schoon",
     "label": "niets, schoon beeld"
    }
   ]
  },
  {
   "id": "geluid",
   "titel": "Geluid",
   "vraag": "Hoe klinkt het?",
   "uitleg": "De klanken die de stijl gebruikt, automatisch uit de geluidscode gehaald. Alle klanken worden door de computer gemaakt, er zijn geen opnames.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "auto",
   "keuzes": [
    {
     "id": "lijn",
     "label": "pen of penseel over papier"
    },
    {
     "id": "papier",
     "label": "papier (ritselen, plakband, wissen)"
    },
    {
     "id": "klap",
     "label": "bons, klap of stempel"
    },
    {
     "id": "hout",
     "label": "houten tik"
    },
    {
     "id": "tik",
     "label": "tikken, klikken en plopjes"
    },
    {
     "id": "bel",
     "label": "bel of heldere klank"
    },
    {
     "id": "veeg",
     "label": "veeg door de lucht"
    },
    {
     "id": "digitaal",
     "label": "computerpiepjes"
    },
    {
     "id": "brom",
     "label": "brom of zoem"
    },
    {
     "id": "ruis",
     "label": "ruis (band, regen, projector)"
    },
    {
     "id": "muziek",
     "label": "muziekbed"
    },
    {
     "id": "eigen",
     "label": "veel zelfgemaakte klanken"
    }
   ]
  },
  {
   "id": "goedvoor",
   "titel": "Goed voor",
   "vraag": "Welk soort inhoud draagt deze stijl?",
   "uitleg": "Bij 3D zegt de maker dit zelf. Bij 2D is het een inschatting: alle 2D-voorbeelden vertellen hetzelfde uitlegverhaal.",
   "soort": "meer",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "uitleg",
     "label": "een idee uitleggen met schema en pijlen"
    },
    {
     "id": "stappen",
     "label": "stappen en processen"
    },
    {
     "id": "cijfers",
     "label": "cijfers, vergelijken, lijstjes"
    },
    {
     "id": "stroom",
     "label": "iets dat door een systeem reist"
    },
    {
     "id": "opbouw",
     "label": "hoe iets in elkaar zit"
    },
    {
     "id": "verhaal",
     "label": "een verhaal vertellen"
    },
    {
     "id": "titel",
     "label": "één zin, titel of uitspraak"
    },
    {
     "id": "product",
     "label": "een product of scherm tonen"
    }
   ]
  },
  {
   "id": "sfeer",
   "titel": "Sfeer",
   "vraag": "Welke toon heeft het?",
   "uitleg": "Een inschatting, bedoeld om snel te kunnen kiezen. Handig naast de regel \"niet te speels\".",
   "soort": "een",
   "alleen3d": false,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "rustig",
     "label": "rustig en verstild"
    },
    {
     "id": "warm",
     "label": "warm en ambachtelijk"
    },
    {
     "id": "zakelijk",
     "label": "zakelijk en strak"
    },
    {
     "id": "klassiek",
     "label": "klassiek en plechtig"
    },
    {
     "id": "tech",
     "label": "technisch en futuristisch"
    },
    {
     "id": "drama",
     "label": "donker en filmisch"
    },
    {
     "id": "retro",
     "label": "retro en nostalgisch"
    },
    {
     "id": "luid",
     "label": "krachtig en luid"
    },
    {
     "id": "speels",
     "label": "speels en vrolijk"
    }
   ]
  },
  {
   "id": "licht",
   "titel": "Licht (3D)",
   "vraag": "Waar komt het licht vandaan?",
   "uitleg": "In 3D maakt het licht de stijl voor de helft. Eén duidelijke lichtbron komt het meest voor.",
   "soort": "een",
   "alleen3d": true,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "dag",
     "label": "groot zacht licht van één kant, met hemellicht"
    },
    {
     "id": "zon",
     "label": "lage warme zon, lange schaduwen"
    },
    {
     "id": "lamp",
     "label": "één warme lamp, de rest donker"
    },
    {
     "id": "spot",
     "label": "spots en lichtkringen in het donker"
    },
    {
     "id": "studio",
     "label": "donkere studio met lichtstroken"
    },
    {
     "id": "eigen",
     "label": "het onderwerp geeft zelf licht"
    },
    {
     "id": "tegen",
     "label": "tegenlicht, door het materiaal heen"
    },
    {
     "id": "hard",
     "label": "hard licht, alleen voor de vorm van de schaduw"
    }
   ]
  },
  {
   "id": "oppervlak",
   "titel": "Oppervlak (3D)",
   "vraag": "Hoe voelt het oppervlak van de voorwerpen?",
   "uitleg": "Mat of glanzend, doorzichtig of lichtgevend. Dit bepaalt hoe het licht erop valt.",
   "soort": "meer",
   "alleen3d": true,
   "afleiding": "hand",
   "keuzes": [
    {
     "id": "mat",
     "label": "mat (papier, karton, klei, verf)"
    },
    {
     "id": "natuur",
     "label": "hout, steen of beton"
    },
    {
     "id": "glans",
     "label": "glanzend (lak, vinyl, metaal)"
    },
    {
     "id": "glas",
     "label": "doorzichtig (glas, vloeistof)"
    },
    {
     "id": "gloed",
     "label": "lichtgevend"
    },
    {
     "id": "geen",
     "label": "geen textuur: vlakke kleur of filter"
    }
   ]
  }
 ],
 "stijlen": [
  {
   "bron": "atlas",
   "slug": "16-bit-pixel-odyssey",
   "naam": "16-Bit Pixel Odyssey",
   "dim": "2d",
   "familie": "Retro digitaal",
   "look": "Tussenfilmpje uit een spelcomputer van de jaren negentig: grove pixels, een vast palet van zo'n veertig kleuren en een tekstvenster onderin.",
   "beweging": "Lagen schuiven in hele pixelstappen op hun plek, het figuurtje loopt in twee standen en tekst tikt letter voor letter uit.",
   "uitleg": "Vertelt als een rollenspel: de vraag is een dialoogregel, de uitleg een gevecht in beurten, het getal telt in een venster en een fout geeft een flits en een schok.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "schud",
     "flits"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "pixel"
    ],
    "geluid": [
     "bel",
     "digitaal",
     "muziek"
    ],
    "afwerking": [
     "raster"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#9daaca",
    "#1a0c3a",
    "#6b3477",
    "#233894",
    "#f8f7fa",
    "#3450bc"
   ],
   "helderheid": 0.31,
   "lettertypen": [
    "Press Start 2P"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/16-bit-pixel-odyssey.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/16-bit-pixel-odyssey/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "1940s-film-noir",
   "naam": "1940s Film Noir",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Zwart-wit filmbeeld uit de jaren veertig: licht door lamellen, een silhouet met hoed, rook, zware filmkorrel en krassen.",
   "beweging": "Lamellen wiegen, rook krult, een scherm warmt op en de titel lost woord voor woord op onder flikkerend projectorlicht.",
   "uitleg": "Als bioscoopjournaal: draaiende krantenkoppen, irisvegen, naambordjes als label, een mechanische teller voor getallen en een stempel als nadruk.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "foto"
    ],
    "opkomst": [
     "licht",
     "schuif"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "stempel"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "smal",
     "mono",
     "sier",
     "schreef",
     "pixel"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom",
     "ruis"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "raster",
     "slijtage",
     "glans",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000000",
    "#2e2d2c",
    "#747270",
    "#cfcdc9",
    "#969491",
    "#4a4a48"
   ],
   "helderheid": 0.14,
   "lettertypen": [
    "Anton",
    "Courier Prime",
    "Limelight",
    "Oswald",
    "Playfair Display",
    "Special Elite",
    "UnifrakturMaguntia",
    "VT323"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/1940s-film-noir.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/1940s-film-noir/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "art-deco-foil",
   "naam": "Art Deco Foil",
   "dim": "2d",
   "familie": "Kunststromingen",
   "look": "Affiche uit de jaren twintig in zwart lak en goudfolie: een symmetrische trappentoren, stralenwaaiers en sierletters.",
   "beweging": "De rand tekent zichzelf, de toren rijst verdieping voor verdieping, de titel wordt letter voor letter in folie gestempeld en één glinstering trekt over het goud.",
   "uitleg": "Scènes wisselen achter gouden liftdeuren; pijlen zijn getrapte punthaken, getallen rollen op een teller en het sleutelmoment krijgt een lichtkring.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "teken",
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "flits",
     "licht"
    ],
    "goedvoor": [
     "titel",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "sier"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "glans"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0c0a06",
    "#51442d",
    "#30281a",
    "#74684d"
   ],
   "helderheid": 0.11,
   "lettertypen": [
    "Limelight",
    "Poiret One"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/art-deco-foil.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/art-deco-foil/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "artificial-intelligence",
   "naam": "Artificial intelligence",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Datagrafiek uit een deftige krant op zalmroze papier: schreefkop, haarfijn raster, één wijnrode lijn tussen grijze, en handgeschreven aantekeningen.",
   "beweging": "De kop staat er, rasterlijnen trekken over het vel, de rode lijn tekent van links naar rechts en de aantekeningen verschijnen als de lijn er is.",
   "uitleg": "Als krantenverhaal waar je doorheen schuift: handgetekende pijlen en ringen wijzen aan, een blokjesgrafiek telt en gezette cijfers lopen op.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "hand",
     "strak",
     "schreef"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "tik",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "wiebel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#fef1e5",
    "#cdc2b8",
    "#af848a",
    "#983b57"
   ],
   "helderheid": 0.91,
   "lettertypen": [
    "Caveat",
    "Inter",
    "Libre Baskerville"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/artificial-intelligence.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/artificial-intelligence/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "ascii-demoscene",
   "naam": "ASCII Demoscene",
   "dim": "2d",
   "familie": "Retro digitaal",
   "look": "Alles is opgebouwd uit lettertekens in een strak rooster, gekleurd als een computerdemo uit de jaren negentig, met kaders van lijntekens.",
   "beweging": "Het beeld wordt rij voor rij in tekens gezet achter een heldere scanregel; titel en panelen worden uitgeprint.",
   "uitleg": "Eén lang tekstdocument waar het scherm regel voor regel doorheen rolt: blokletters voor de vraag, pijlen van lijntekens en staafjes van bloktekens.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "mono",
     "pixel"
    ],
    "geluid": [
     "klap",
     "digitaal",
     "ruis",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "wiebel",
     "gloed",
     "zacht",
     "beeldbuis"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#040307",
    "#641f20",
    "#5c653c"
   ],
   "helderheid": 0.05,
   "lettertypen": [
    "IBM Plex Mono",
    "Press Start 2P"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/ascii-demoscene.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/ascii-demoscene/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "ballpoint-notebook",
   "naam": "Ballpoint Notebook",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Blauwe balpenkrabbels achter in een gelinieerd schrift: dichte arcering, inktklodders waar een lijn begint en bolle letters met schaduw.",
   "beweging": "Lijnen krassen streek voor streek op het papier en lagen arcering bouwen de schaduw op.",
   "uitleg": "De pen tekent terwijl de camera langs en omlaag over de bladzijde schuift; een rode pen markeert de fout en cijfers worden opnieuw overgetrokken.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond",
     "hand"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e7e5e0",
    "#beb9c8"
   ],
   "helderheid": 0.89,
   "lettertypen": [
    "Fredoka",
    "Gloria Hallelujah"
   ],
   "gereedschap": [
    "arcering",
    "gedeelde tekenmotor van de handgetekende stijlen",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/ballpoint-notebook.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/ballpoint-notebook/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "bauhaus-poster",
   "naam": "Bauhaus Poster",
   "dim": "2d",
   "familie": "Kunststromingen",
   "look": "Tentoonstellingsaffiche uit de jaren twintig: rood, geel, blauw en zwart op verouderd crème papier, alles gebouwd uit cirkels, vierkanten en driehoeken.",
   "beweging": "Rasterlijnen trekken uit, vormen vallen op hun plek en veren even door, letters worden blok voor blok gezet.",
   "uitleg": "Eén lang vel waar de camera langs rijdt en aan het eind van terugtrekt: dikke pijlen van balk en driehoek, labels die op hun onderwerp vallen, gestempelde tellers en een rode ring om het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "val",
     "druk"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring",
     "stempel"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register",
     "raster",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#cdbe9f",
    "#204777",
    "#eae0c6",
    "#1f2327",
    "#c28752",
    "#6a6a66"
   ],
   "helderheid": 0.73,
   "lettertypen": [
    "Space Grotesk",
    "Syne"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/bauhaus-poster.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/bauhaus-poster/s-9.png",
   "grondig": true,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "bioluminescent-deep-sea",
   "naam": "Bioluminescent Deep Sea",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Diepzee in het pikdonker waar alleen levend licht te zien is: kwallen, slierten en plankton in gloeiend blauw en groen, met een enkel roze of oranje accent.",
   "beweging": "De camera zakt terwijl dieren één voor één oplichten; woorden vormen zich uit samenklonterend plankton.",
   "uitleg": "Een afdaling: voorbeelden drijven als zwermen een kwal in, de fout golft in roze terug en een uitbarsting van plankton viert de uitkomst.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "licht",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "schreef",
     "mono",
     "strak",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "glans"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#020914",
    "#2b495c",
    "#0d2737",
    "#7798a5"
   ],
   "helderheid": 0.07,
   "lettertypen": [
    "Fraunces",
    "IBM Plex Mono",
    "Space Grotesk"
   ],
   "gereedschap": [
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/bioluminescent-deep-sea.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/bioluminescent-deep-sea/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "bitmap-paint-doodle",
   "naam": "Bitmap Paint Doodle",
   "dim": "2d",
   "familie": "Retro scherm en neon",
   "look": "Opzettelijk lomp tekenprogramma van rond 2000: kartelige potloodlijnen, emmertjesvulling die door gaten lekt en spuitbusspikkels in een grijs venster.",
   "beweging": "Lijnen verschijnen alsof iemand met de muis sleept, de vulling springt er in één keer in en de cursor knippert.",
   "uitleg": "Iemand schildert de uitleg live op één breed doek dat doorschuift; nadruk is een dikke rode kras en een cirkel.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "strak",
     "hand"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ffffff",
    "#c0c0c0",
    "#808080",
    "#ff84b0",
    "#1a3382",
    "#41669c"
   ],
   "helderheid": 0.79,
   "lettertypen": [
    "Inter",
    "Patrick Hand"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/bitmap-paint-doodle.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/bitmap-paint-doodle/s-9.png",
   "grondig": false,
   "duur": 14.61,
   "tijd": 8.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "botanical-plate",
   "naam": "Botanical Plate",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Handgekleurde gravure uit een natuurboek: fijne arcering die de vorm volgt, losse aquareltinten, genummerde figuren en Latijnse bijschriften op vlekkerig papier.",
   "beweging": "De gravurelijnen verschijnen eerst, een tel later vloeit de kleur erin; het plantje wiegt zacht.",
   "uitleg": "Drie platen uit een map, elk vers onder de pers vandaan; gegraveerde pijlen, een sierkader voor het getal en een rode wassing om het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "opbouw",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "gloed",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#dfcfb2",
    "#c3b298",
    "#9b836f",
    "#755c4f"
   ],
   "helderheid": 0.8,
   "lettertypen": [
    "Cormorant Garamond",
    "Libre Baskerville"
   ],
   "gereedschap": [
    "eigen penseel",
    "arcering",
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/botanical-plate.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/botanical-plate/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "byzantine-mosaic",
   "naam": "Byzantine Mosaic",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Wandmozaïek van duizenden handgehakte steentjes in rijen die de vorm volgen, met voegen en een glinsterende gouden achtergrond.",
   "beweging": "Strijklicht trekt over de wand zodat gouden steentjes om de beurt opflitsen; steentjes worden rij voor rij gelegd.",
   "uitleg": "Elke scène is een nieuw gelegde wand: het oude wordt losgewrikt en opnieuw gelegd, tellers zijn steentjes op een rooster en goud flitst op het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#9d947f",
    "#b09553",
    "#7a6338",
    "#51463c",
    "#2b2524"
   ],
   "helderheid": 0.45,
   "lettertypen": [
    "Cormorant Garamond",
    "Libre Baskerville"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/byzantine-mosaic.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/byzantine-mosaic/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "cathedral-glass",
   "naam": "Cathedral Glass",
   "dim": "2d",
   "familie": "Geschilderd",
   "look": "Gotisch glas-in-loodraam: stukken gekleurd glas in dikke loodlijnen, met licht dat erdoorheen een schemerige ruimte in valt.",
   "beweging": "Daglicht schuift langzaam over het raam zodat stukken om de beurt oplichten; stof zweeft in de stralen.",
   "uitleg": "Drie ramen langs een kerkschip waar de camera langs loopt; pijlen zijn stroken glas in lood, labels staan op bleek banierglas en nadruk is een robijnrode ring en opvlammend licht.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "flits",
     "ring"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef",
     "sier"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#4d413a",
    "#475385",
    "#33266f",
    "#d2bea2",
    "#7e6f5d",
    "#241d3b"
   ],
   "helderheid": 0.36,
   "lettertypen": [
    "Cormorant Garamond",
    "UnifrakturMaguntia"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/cathedral-glass.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/cathedral-glass/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "chalkboard-lesson",
   "naam": "Chalkboard Lesson",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Stoffig krijt op een groen schoolbord: korrelige, haperende lijnen, een paar kleurkrijtjes, wolkige veegresten en een houten lijst.",
   "beweging": "Krijtlijnen krassen op het bord terwijl er wat stof valt; oude veegwolken drijven langzaam weg.",
   "uitleg": "Een les op één lang bord: het krijtje schrijft en tekent terwijl de camera meeschuift, getallen worden opnieuw gekrijt en roze krijt omcirkelt het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "zacht"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#344d40",
    "#9ca392",
    "#64645e"
   ],
   "helderheid": 0.28,
   "lettertypen": [
    "Kalam",
    "Patrick Hand"
   ],
   "gereedschap": [
    "gedeelde tekenmotor van de handgetekende stijlen",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/chalkboard-lesson.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/chalkboard-lesson/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "claymation-set",
   "naam": "Claymation Set",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Stop-motion in boetseerklei: mollige, met de hand geknepen figuren met vingerafdrukken, op een kleidecor met onscherpe achtergrond.",
   "beweging": "In stapjes: het figuurtje trilt licht tussen de beelden en armen springen van stand naar stand.",
   "uitleg": "Elk onderdeel is een klomp klei die erop ploft, over tafel schuift of eraf wordt getikt; pijlen zijn gerolde kleislierten en de teller wordt bij elk getal opnieuw geboetseerd.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "vast"
    ],
    "nadruk": [
     "stempel",
     "schud"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "wiebel",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#75a09d",
    "#b96139",
    "#335156",
    "#8a4629",
    "#e08391",
    "#5d807e"
   ],
   "helderheid": 0.46,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/claymation-set.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/claymation-set/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "constructivist-propaganda",
   "naam": "Constructivist Propaganda",
   "dim": "2d",
   "familie": "Kunststromingen",
   "look": "Russisch affiche uit de jaren twintig: alleen rood, zwart en crème, een fotomontage met megafoon, stralen, schuine balken en zware smalle letters.",
   "beweging": "Hortend: de rode schijf rolt binnen, stralen stoten in twee beelden naar buiten en woorden slaan op de tel neer.",
   "uitleg": "Een rode wig schuift tussen de scènes over het vel, leuzen slaan op schuine balken, pijlen zijn zware balken met een wig en het sleutelmoment krijgt een rood kruis of een stralenbundel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "stempel",
     "uitbarsting"
    ],
    "goedvoor": [
     "titel",
     "uitleg"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "tik",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "raster",
     "slijtage"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#baa987",
    "#ac2215",
    "#746b5b",
    "#322d25",
    "#d6c5a2",
    "#9d866f"
   ],
   "helderheid": 0.59,
   "lettertypen": [
    "Anton",
    "Oswald",
    "Russo One"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/constructivist-propaganda.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/constructivist-propaganda/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "cosmic-star-chart",
   "naam": "Cosmic Star Chart",
   "dim": "2d",
   "familie": "Kosmisch en psychedelisch",
   "look": "Diepe ruimte met nevels in groenblauw, paars en goud, met daaroverheen het fijne lijnwerk van een oude sterrenkaart.",
   "beweging": "De hemel komt ster voor ster op, de camera drijft naar voren en de kaart graveert zichzelf eroverheen.",
   "uitleg": "Eén sterrenkaart over de ruimte: voorbeelden komen als kometen, een lichtstreep wisselt de scène en getallen staan groot boven een schaalverdeling.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "licht",
     "teken"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "ring",
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef",
     "strak"
    ],
    "geluid": [
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#050615",
    "#215075",
    "#26193a",
    "#5e5070",
    "#8c8c99"
   ],
   "helderheid": 0.13,
   "lettertypen": [
    "Cormorant Garamond",
    "Libre Baskerville",
    "Syne"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/cosmic-star-chart.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/cosmic-star-chart/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "cross-stitch-sampler",
   "naam": "Cross-Stitch Sampler",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Pixeltekening in echte kruissteek op crème borduurstof: elk hokje een kruisje van glanzend garen, strak gespannen in een houten ring.",
   "beweging": "Het patroon vult zich steek voor steek, de naald springt van rij naar rij met de draad erachteraan.",
   "uitleg": "Eén lange lap schuift door de ring van motief naar motief; pijlen zijn stiksteken, getallen worden opnieuw geborduurd en de fout krijgt een rode rijgsteek eromheen.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "glans",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#7f7667",
    "#cdc4b2",
    "#c38f7c",
    "#e8e1cf",
    "#90a096",
    "#9f5952"
   ],
   "helderheid": 0.67,
   "lettertypen": [],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/cross-stitch-sampler.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/cross-stitch-sampler/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "cut-paper-diorama",
   "naam": "Cut-Paper Diorama",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Kijkdoos van gelaagd karton: elke vorm een apart geknipt vel met vezel, een lichte snijrand en een zachte schaduw op het vel erachter.",
   "beweging": "Lagen schuiven met diepteverschil in beeld zoals in een pop-upboek; stukjes vallen erop en veren na.",
   "uitleg": "Eén lange kijkdoos waar de camera langs schuift; pijlen zijn papierstroken die groeien, labels zijn kaartjes die op hun onderwerp vallen en cijfers zijn losse tegeltjes die gewisseld worden.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "uitbarsting",
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "smal",
     "gemaakt"
    ],
    "geluid": [
     "papier",
     "klap",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#615971",
    "#2c2a4c",
    "#eda4aa",
    "#cb9081",
    "#dcd5c7",
    "#94877c"
   ],
   "helderheid": 0.39,
   "lettertypen": [
    "Archivo Black"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/cut-paper-diorama.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/cut-paper-diorama/s-9.png",
   "grondig": true,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "data-line",
   "naam": "Data Line",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Metrokaart: dikke gekleurde lijnen in hoeken van 45 en 90 graden, haltes als streepjes, overstappunten als ringen en een strakke schreefloze letter.",
   "beweging": "Elke lijn tekent zich vanaf het eindpunt uit, haltes tikken aan en daarna glijden treintjes over het net.",
   "uitleg": "De les is een rit over het net: de camera rijdt mee langs de lijnen en een vertrekbord met oranje stippen telt en klapt aan het eind om naar de conclusie.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "stroom",
     "stappen"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak",
     "schreef",
     "pixel"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "gloed"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f7f5ef",
    "#dc2521",
    "#ea9d99",
    "#18284a",
    "#e14f4b",
    "#8d95a3"
   ],
   "helderheid": 0.88,
   "lettertypen": [
    "Inter",
    "Libre Baskerville",
    "VT323"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/data-line.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/data-line/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "ebru-paper-marbling",
   "naam": "Ebru Paper Marbling",
   "dim": "2d",
   "familie": "Patroon en letter",
   "look": "Turks gemarmerd papier: verf die op water drijft en met kam en stift tot vlammen en tulpen wordt getrokken.",
   "beweging": "Kleurdruppels vallen en bloeien uit, de kam trekt het patroon tot vlammen en een natte glans glijdt over het bad.",
   "uitleg": "Het bad is het model: voorbeelden vallen als druppels, de correctie is een haal met de kam; een scène wisselt door het bedrukte vel van het bad te lichten.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "vezel",
     "gloed"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#a57621",
    "#182147",
    "#68869d",
    "#cfc4aa",
    "#a99264",
    "#f4e9d3"
   ],
   "helderheid": 0.55,
   "lettertypen": [
    "Libre Baskerville"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/ebru-paper-marbling.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/ebru-paper-marbling/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "editorial-essay-collage",
   "naam": "Editorial Essay Collage",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "Collage zoals in geanimeerde essays: warm korrelig papier, oude foto's met gescheurde witte rand, krantenknipsels, plakband en grote uitgeknipte koppen.",
   "beweging": "Knipsels vallen en schuiven in stapjes van twaalf per seconde, terwijl de camera vloeiend door de lagen naar voren beweegt.",
   "uitleg": "Scènes hangen aan elkaar met een snelle cameraveeg; pijlen zijn dunne inktlijnen, getallen zijn uitgeknipte cijfers en nadruk is een gele markeerstreep of een rode ring.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "foto"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "smal",
     "schreef"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "raster",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#b9976c",
    "#e3dac7",
    "#4d4943",
    "#ab4234",
    "#7c7367",
    "#c2b9a6"
   ],
   "helderheid": 0.72,
   "lettertypen": [
    "Anton",
    "Libre Baskerville",
    "Oswald"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "lagen op verschillende diepte",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/editorial-essay-collage.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/editorial-essay-collage/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "engineering-blueprint",
   "naam": "Engineering Blueprint",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Blauwdruk: wit lijnwerk dat licht uitvloeit in vlekkerig, verbleekt blauw papier, met aanzichten, maatlijnen, een titelblok en vouwen.",
   "beweging": "Hulplijnen trekken eerst over het vel, dan worden de aanzichten ingeinkt en springen maten en letters erbij.",
   "uitleg": "Eén groot tekenvel: een plotterkop zet het lijnwerk terwijl de camera over het vel rijdt; pijlen zijn aanhaallijnen en getallen tikken om in maatkaders.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "opbouw",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "mono"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#16386c",
    "#46638f",
    "#7086a9"
   ],
   "helderheid": 0.23,
   "lettertypen": [
    "IBM Plex Mono",
    "Space Mono"
   ],
   "gereedschap": [
    "arcering",
    "gedeelde tekenmotor van de handgetekende stijlen",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/engineering-blueprint.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/engineering-blueprint/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "etch-a-sketch-toy",
   "naam": "Etch A Sketch Toy",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Het bekende rode tekenspeelgoed: glanzend plastic, twee witte draaiknoppen en een zilvergrijs scherm waarop alles één doorlopende dunne lijn is.",
   "beweging": "Schudden wist de vorige tekening, daarna kruipt de ene lijn versneld over het scherm terwijl de knoppen meedraaien.",
   "uitleg": "Elk woord en plaatje is één doorlopende lijn; de scènewissel is schudden, labels zitten aan dezelfde lijn vast en getallen groeien terwijl ze geschreven worden.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "glans",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#de383a",
    "#cecdc7",
    "#b2b1ab",
    "#b7131a",
    "#2c2b2d",
    "#6e3d3e"
   ],
   "helderheid": 0.57,
   "lettertypen": [],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/etch-a-sketch-toy.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/etch-a-sketch-toy/s-9.png",
   "grondig": false,
   "duur": 17.22,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "felt-patchwork",
   "naam": "Felt & Patchwork",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Lappendeken van katoenen lapjes met vilten figuren erop, festonsteek langs de rand, knopen als knooppunten en rijgdraad ertussen.",
   "beweging": "Draad stikt zich steek voor steek tussen de knopen en viltstukjes vallen erop met een zachte deuk.",
   "uitleg": "De camera schuift langs één lange deken; pijlen en ringen zijn gestikte draad, labels zijn geweven etiketjes en de teller bestaat uit vilten cijfers die gewisseld worden.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "val",
     "teken"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "rond",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#938976",
    "#776147",
    "#bfad99",
    "#643c2c",
    "#e7dfd3",
    "#5a646b"
   ],
   "helderheid": 0.49,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/felt-patchwork.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/felt-patchwork/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "flat-vector-science",
   "naam": "Flat-Vector Science",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "Vlakke wetenschapsillustratie: donkerblauwe tot paarse ruimte, mollige vormen zonder omtrek met kleurverloop, zachte gloed, planeten met ringen en ronde figuurtjes met grote ogen.",
   "beweging": "Vloeiend met een lichte doorveer: de camera trekt terug door schalen heen, planeten drijven en figuurtjes deinen.",
   "uitleg": "Grote vloeiende camerabewegingen door schaal; een planeet veegt als wissel door beeld, pijlen zijn dikke stippelbogen en getallen staan groot en rond.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "vloei",
     "schuif"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond"
    ],
    "geluid": [
     "klap",
     "hout",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#401e78",
    "#fbe3e5",
    "#465385",
    "#3585b2",
    "#4dd0d5",
    "#141146"
   ],
   "helderheid": 0.28,
   "lettertypen": [
    "Fredoka",
    "Nunito"
   ],
   "gereedschap": [
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/flat-vector-science.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/flat-vector-science/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "flow-field",
   "naam": "Flow Field",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Duizenden haarfijne stroomlijnen die om een onzichtbare kern buigen en samen lichtende vlechten vormen op een donkere ondergrond.",
   "beweging": "Deeltjes worden in een golf losgelaten en trekken hun lijnen tot de vlechten gloeien; daarna ademt het veld langzaam.",
   "uitleg": "Het model is de donkere kern: deeltjes spiralen erin als data, een koraalrode tegenstroom draagt de fout terug en leren is het rommelige veld dat glad kamt.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "uitleg"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "mono"
    ],
    "geluid": [
     "klap",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#15202e",
    "#49494f",
    "#6c6a6a"
   ],
   "helderheid": 0.17,
   "lettertypen": [
    "Space Mono"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/flow-field.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/flow-field/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "glassmorphism-ui",
   "naam": "Glassmorphism UI",
   "dim": "2d",
   "familie": "Met diepte",
   "look": "Schermontwerp van matglas: doorschijnende panelen die de kleurvlekken erachter echt vervagen, met dunne lichte randen en een scherpe schreefloze letter.",
   "beweging": "Kleurvlekken bloeien op onder het glas, kaarten rijzen in beeld en tekst typt zich regel voor regel uit.",
   "uitleg": "De camera glijdt en zoomt over één groot dashboard; verbindingen zijn gloeiende lijnen met reizende lichtpuntjes, labels zijn glazen pillen en getallen tellen groot en vet.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "product",
     "uitleg"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "gloed",
     "glans"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#ab4450",
    "#ae42be",
    "#4f4090",
    "#e22bd1",
    "#801f6d",
    "#1f3f86"
   ],
   "helderheid": 0.33,
   "lettertypen": [
    "Inter"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/glassmorphism-ui.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/glassmorphism-ui/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "guilloch-security-print",
   "naam": "Guilloché Security Print",
   "dim": "2d",
   "familie": "Patroon en letter",
   "look": "Lijnwerk van bankbiljetten: haarfijne rozetten en geweven golfbanden in verlopende inkten op vezelpapier, met gegraveerde letters en rode serienummers.",
   "beweging": "Een machine plot de plaat lijn voor lijn, serienummers worden cijfer voor cijfer gestempeld en de patronen draaien langzaam tegen elkaar in.",
   "uitleg": "Vijf biljetten op één vel waar de camera langs schuift; het model is een rozet die bij elke correctie beter in register komt, met rode nummertellers en afstempelingen.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "druk"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "stempel"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef",
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register",
     "slijtage",
     "glans"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#d5c6b2",
    "#a7af9f",
    "#9b8478"
   ],
   "helderheid": 0.78,
   "lettertypen": [
    "Cormorant Garamond",
    "Courier Prime",
    "Inter",
    "Libre Baskerville",
    "Playfair Display"
   ],
   "gereedschap": [
    "arcering"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/guilloch-security-print.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/guilloch-security-print/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "halftone-pop-panel",
   "naam": "Halftone Pop Panel",
   "dim": "2d",
   "familie": "Drukwerk",
   "look": "Uitvergroot stripplaatje in popart: dikke zwarte penseellijnen, velden van rasterstippen in rood en blauw, vlak geel en een handgeletterde tekstballon.",
   "beweging": "Stippen springen in een golf aan, het hoofd veert in beeld en bijschrift en ballon slaan woord voor woord neer.",
   "uitleg": "Als strip die de camera plaatje voor plaatje leest: dikke gele pijlen, ballonnen, tellers die uit een knalwolk barsten en een uitroep met schok als nadruk.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val",
     "rij"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "uitbarsting",
     "schud"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "tik",
     "bel",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "register",
     "raster"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#bac8d4",
    "#ece5d1",
    "#4a3c30",
    "#f6d43c",
    "#647384",
    "#f4b09d"
   ],
   "helderheid": 0.67,
   "lettertypen": [
    "Bangers"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/halftone-pop-panel.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/halftone-pop-panel/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "hidden-line-wireframe",
   "naam": "Hidden-Line Wireframe",
   "dim": "2d",
   "familie": "Met diepte",
   "look": "Draadmodel van een landschap in perspectief met lichtblauwe lijnen op donkerblauw, een draadmaan en meetlabels zoals op een cockpitscherm.",
   "beweging": "Het landschap wordt rij voor rij ingescand achter een helder scanfront, markeringen klikken vast en labels typen uit.",
   "uitleg": "De camera vliegt over het landschap en volgt een oranje markering heuvelaf; labels zijn tags tussen haken die uittypen en getallen zijn grote uitlezingen.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "rij",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "uitleg"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "mono"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "digitaal",
     "brom",
     "ruis",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#1b3559",
    "#070d2c",
    "#62636a",
    "#342137"
   ],
   "helderheid": 0.12,
   "lettertypen": [
    "IBM Plex Mono",
    "Space Mono"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/hidden-line-wireframe.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/hidden-line-wireframe/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "holographic-foil-card",
   "naam": "Holographic Foil Card",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Verzamelkaart en sticker met regenboogfolie die van kleur verschiet als de kaart kantelt, met reliëf en glitters, op een bureau.",
   "beweging": "De kaart wordt uitgedeeld en komt tot rust, de sticker klapt erop en de kaart kantelt langzaam naar het licht.",
   "uitleg": "Voorbeelden worden als kaarten op een stapel gedeeld, pijlen zijn foliestickers, scènes wisselen door de kaart om te draaien en een glinstering geeft nadruk.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "strak",
     "smal"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "glans",
     "zacht"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#1e1e26",
    "#e3dfd5",
    "#63677d",
    "#c5bcb8",
    "#323a4e",
    "#a28494"
   ],
   "helderheid": 0.27,
   "lettertypen": [
    "Inter",
    "Russo One"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/holographic-foil-card.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/holographic-foil-card/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "illuminated-manuscript",
   "naam": "Illuminated Manuscript",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Bladzijde uit een middeleeuws getijdenboek: perkament, gotisch schrift, rode kopregels, een versierde beginletter op bladgoud en figuurtjes in de marge.",
   "beweging": "De schrijver werkt de pagina af: bladgoud wordt gelegd en gepoetst, kleur vloeit in de penlijnen en de ganzenveer schrijft regel voor regel.",
   "uitleg": "Drie bladen waarvan het blad omslaat; voorbeelden stromen langs een penpijl, de fout wordt in rood verbeterd en het eindgetal wordt gepoetst goud.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "flits",
     "ring"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "sier",
     "schreef"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "brom",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "vezel",
     "gloed",
     "glans",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#b9a87e",
    "#e7d4ad",
    "#9c7450",
    "#223a7e",
    "#5f4145"
   ],
   "helderheid": 0.71,
   "lettertypen": [
    "Grenze Gotisch",
    "IM Fell English",
    "UnifrakturMaguntia"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/illuminated-manuscript.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/illuminated-manuscript/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "impasto-night",
   "naam": "Impasto Night",
   "dim": "2d",
   "familie": "Geschilderd",
   "look": "Dikke olieverf in korte streken die een kolkend patroon volgen, als een nachtlucht van een postimpressionist; elke streek heeft een lichtrand en een schaduwkant.",
   "beweging": "De streken draaien langzaam mee met de kolk en de kransen rond maan en sterren kloppen ring voor ring.",
   "uitleg": "De camera reist langs één lang doek; pijlen, ringen, labels en getallen zijn dikke verfklodders in geel en vermiljoen tegen het blauw.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef",
     "gemaakt"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "wiebel",
     "zacht"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#2b494f",
    "#2b4b8c",
    "#5176a7",
    "#bd9567",
    "#ede2bc",
    "#a7aeb1"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Fraunces"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/impasto-night.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/impasto-night/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "international-typographic-style",
   "naam": "International Typographic Style",
   "dim": "2d",
   "familie": "Kunststromingen",
   "look": "Zwitsers affiche uit de jaren zestig: streng raster van twaalf kolommen, enorme strakke letters links uitgelijnd, een rode schijf met ringen; alleen rood, zwart en wit.",
   "beweging": "Lijnen trekken langs het raster, ringen draaien in en klikken vast, de kop rijst regel voor regel op.",
   "uitleg": "Op hetzelfde raster: de kop krimpt tot een vaste kopregel, pagina's wisselen met een rode veeg per kolom en het resultaat krijgt een rood blok erachter.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "schuif",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "stempel",
     "kleur"
    ],
    "goedvoor": [
     "cijfers",
     "titel"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "vezel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ceb1ab",
    "#e8e4de",
    "#946d68"
   ],
   "helderheid": 0.88,
   "lettertypen": [
    "Inter"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/international-typographic-style.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/international-typographic-style/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "isotype-pictograms",
   "naam": "ISOTYPE Pictograms",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Beeldstatistiek uit de Weense school: rijen identieke vlakke pictogrammen waarbij elk symbool een vast aantal is, in drie gedempte inkten op een streng raster.",
   "beweging": "Symbolen worden rij voor rij gestempeld in stapjes; het papier ademt licht.",
   "uitleg": "Eén lang grafiekvel waar de camera langs schuift; cijfers worden gestempeld en opnieuw gestempeld en het resultaat wordt geteld in rijen streepjes, met halve symbolen voor de rest.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#eee6d3",
    "#4e332b",
    "#c9a879",
    "#945b49",
    "#d6c9b5",
    "#a2856d"
   ],
   "helderheid": 0.82,
   "lettertypen": [
    "Space Grotesk"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/isotype-pictograms.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/isotype-pictograms/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "kawaii-anime",
   "naam": "Kawaii Anime",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "Schattige Japanse tekenstijl: figuurtjes met grote glanzende ogen en blosjes, ronde vormen in pastel, zachte paarse omtrek, op stippen- en sterpatronen.",
   "beweging": "Alles springt in stapjes in beeld met veel rek en stuiter; sterretjes twinkelen.",
   "uitleg": "Een robotje speelt de les na met stripreacties (draaiogen bij een fout, sterogen en confetti bij succes); scènes wisselen door een ster- of hartvormige veeg.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "pastel"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "uitbarsting"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond"
    ],
    "geluid": [
     "klap",
     "hout",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ddf6ec",
    "#f1f3c0",
    "#f8b7c3",
    "#a09ba4",
    "#c2c0c9",
    "#9c617f"
   ],
   "helderheid": 0.9,
   "lettertypen": [
    "Fredoka",
    "Zen Maru Gothic"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/kawaii-anime.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/kawaii-anime/s-9.png",
   "grondig": false,
   "duur": 15.51,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "light-painting",
   "naam": "Light Painting",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Foto met lange sluitertijd in een donker veld: tekeningen in de lucht met een lichtstaaf, met hete kernen, gekleurde nagloed en sterren.",
   "beweging": "De staaf trekt knooppunt na knooppunt, een lichtbuis zwaait er een lint omheen en het woord wordt als laatste geschreven.",
   "uitleg": "Elke stap is een nieuwe lange opname: de staaf tekent krabbels, pijlen en handschrift, nadruk is een getrokken ring met vonken en tussendoor veegt de camera alles tot strepen.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "uitbarsting",
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "hand",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "wiebel",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#05050a",
    "#56485c",
    "#1d2337",
    "#9d93a0"
   ],
   "helderheid": 0.08,
   "lettertypen": [
    "Caveat"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/light-painting.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/light-painting/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "linocut-relief-print",
   "naam": "Linocut Relief Print",
   "dim": "2d",
   "familie": "Drukwerk",
   "look": "Handgesneden linodruk in twee kleuren: witte gutssneden uit dicht zwart, een rode laag, ongelijke inkt op crème papier, gesigneerd in potlood.",
   "beweging": "De afdruk wordt twee keer getrokken: het rode vel pelt schuin weg, dan het zwarte; daarna komen nummer en handtekening in potlood.",
   "uitleg": "Elke stap is een nieuw gesneden blok dat als verse afdruk over de vorige pelt; pijlen zijn gegutste geulen, de fout is rood gedrukt en nadruk is een potloodcirkel van de drukker.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "smal",
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register",
     "zacht"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#ede4d0",
    "#23201d",
    "#5b554e",
    "#83756a",
    "#ac9f91",
    "#cac1b0"
   ],
   "helderheid": 0.46,
   "lettertypen": [
    "Archivo Black",
    "Caveat",
    "Kalam"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/linocut-relief-print.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/linocut-relief-print/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "low-poly-faceted",
   "naam": "Low-Poly Faceted",
   "dim": "2d",
   "familie": "Met diepte",
   "look": "Landschap van driehoekige facetten met vlakke kleur per vlak, mist in de verte, kegelbomen en een raket onder een ochtendlucht.",
   "beweging": "Facetten klappen van dichtbij tot de horizon op hun plek, bomen springen op en de camera rijdt naar voren.",
   "uitleg": "Eén doorlopende vlucht door een vallei: van overzicht naar een rivier van kaartjes, naar een kristal als model, naar een staafgrafiek op een plateau; pijlen zijn hoekige linten.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "stroom",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "glans"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#172d32",
    "#625680",
    "#efccdc",
    "#467c63",
    "#2f544a",
    "#967a9e"
   ],
   "helderheid": 0.43,
   "lettertypen": [
    "Space Grotesk"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/low-poly-faceted.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/low-poly-faceted/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "macpaint-1984",
   "naam": "MacPaint 1984",
   "dim": "2d",
   "familie": "Retro digitaal",
   "look": "Zuiver zwart-wit zonder grijs op de grove korrel van een computer uit 1984: stippenpatronen voor tinten, gestreepte titelbalken en bitmapletters.",
   "beweging": "Het beeld scant rij voor rij binnen, daarna zet elk gereedschap zijn sporen in harde stappen zonder overgang.",
   "uitleg": "Het bureaublad zelf legt uit: een melding stelt de vraag, pictogrammen worden naar het model gesleept terwijl een teller loopt, en een waarschuwing met flits meldt de fout.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "strak",
     "schreef",
     "pixel"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "ruis",
     "eigen"
    ],
    "afwerking": [
     "raster",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ffffff",
    "#808080",
    "#c8c8c8",
    "#616161",
    "#aaaaaa",
    "#121212"
   ],
   "helderheid": 0.85,
   "lettertypen": [
    "Inter",
    "Libre Baskerville",
    "Silkscreen"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/macpaint-1984.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/macpaint-1984/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "manga-page",
   "naam": "Manga Page",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Zwart-witte mangapagina: schuine kaders, penseellijnen, snelheidsstrepen, rasterstippen als grijstint en geluidswoorden in Japans schrift.",
   "beweging": "Kaders slaan één voor één neer met een cameraschok; de strepen trillen om de paar beelden.",
   "uitleg": "Drie pagina's: kaders knallen erin, het blad slaat om, dikke pijlen en geluidswoorden tonen oorzaak en gevolg en een stralenkrans raakt het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "uitbarsting",
     "schud"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "smal",
     "hand",
     "pixel"
    ],
    "geluid": [
     "papier",
     "klap",
     "tik",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "raster",
     "wiebel",
     "glans"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f5f2e9",
    "#aaa8a2",
    "#d2d0c9",
    "#807e7a",
    "#31302f"
   ],
   "helderheid": 0.73,
   "lettertypen": [
    "Archivo Black",
    "Patrick Hand",
    "VT323"
   ],
   "gereedschap": [
    "eigen penseel",
    "arcering"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/manga-page.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/manga-page/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "manim-style-math",
   "naam": "Manim-Style Math",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "De bekende wiskunde-uitleg op zwart: scherpe dunne lijnen, een ingetogen palet van blauw, groenblauw, geel, rood en groen, formules in schreefletter, assen en accolades.",
   "beweging": "Formules schrijven zich (eerst de omtrek, dan de vulling), assen en krommen tekenen zich en een geel kader pulseert om de kern.",
   "uitleg": "Eén bewegend kader: de vraag vervormt tot kopregel, een netwerk tekent zich, de fout krijgt een rood kader, de camera schuift naar een kromme en het eindgetal licht op.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "ring",
     "flits"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000000",
    "#592420",
    "#373d3f",
    "#301412",
    "#9f9e92",
    "#d2d1d1"
   ],
   "helderheid": 0.03,
   "lettertypen": [
    "STIX Two Text"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/manim-style-math.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/manim-style-math/s-9.png",
   "grondig": false,
   "duur": 16,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "memphis-group",
   "naam": "Memphis Group",
   "dim": "2d",
   "familie": "Kunststromingen",
   "look": "Uitbundigheid uit de jaren tachtig: pastelvlakken tegen felle kleuren, dikke zwarte omtrek met harde schaduw, kronkels, zigzags, stippen en confetti.",
   "beweging": "In stapjes: vormen springen er één voor één op met doorveer, kronkels tekenen zichzelf en alles deint na.",
   "uitleg": "Voorbeelden springen een trechter in, scènes wisselen met een gestreepte band die door beeld veegt, tellers zijn stickers en het sleutelmoment krijgt een draaiende ster.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val",
     "teken"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "uitbarsting"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond",
     "smal"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#cbb8f4",
    "#fdf0a6",
    "#fefbef",
    "#fedf64",
    "#695249",
    "#262629"
   ],
   "helderheid": 0.75,
   "lettertypen": [
    "Fredoka",
    "Rubik Mono One"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/memphis-group.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/memphis-group/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "multi-scale-truchet",
   "naam": "Multi-scale Truchet",
   "dim": "2d",
   "familie": "Patroon en letter",
   "look": "Vet patroon van kwartcirkeltegels in twee inkten, op drie schalen door elkaar; een derde inkt vult alleen de vormen binnen de letters, zodat het woord uit de doolhof opduikt.",
   "beweging": "Grote tegels worden schuin over het vlak gelegd, dan verdeelt elke schaal zich en schuift de accentkleur in register.",
   "uitleg": "Het model is een doolhof van tegels: twee tegels draaien een kwartslag om de route te verleggen; scènes wisselen door de tegels opnieuw te leggen en de grafiek is van gestapelde tegels.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "rij",
     "druk"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "klap",
     "hout",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#d9d1bf",
    "#918f8e",
    "#131c37",
    "#3e3f50",
    "#f6edd7",
    "#62656f"
   ],
   "helderheid": 0.69,
   "lettertypen": [
    "Rubik Mono One"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/multi-scale-truchet.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/multi-scale-truchet/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "nail-thread-string-art",
   "naam": "Nail & Thread String Art",
   "dim": "2d",
   "familie": "Patroon en letter",
   "look": "Strak gespannen katoendraad tussen koperen spijkers op een donkere notenhouten plank; elke kromme bestaat uit rechte draden, met ingebrande letters.",
   "beweging": "Spijkers worden erin getikt, de draad wordt slag voor slag gewonden en de titel wordt met een gloeiende punt ingebrand.",
   "uitleg": "Het netwerk is echt gespannen: spijkers zijn knooppunten en leren is opnieuw winden; labels zijn kartonnen kaartjes, tellers zijn cijfers van spijkers en draad, nadruk is een rode draad om een ring spijkers.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "val"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "hand",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "glans"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#7f5333",
    "#b1926c",
    "#593821",
    "#ad402d",
    "#c8b191"
   ],
   "helderheid": 0.35,
   "lettertypen": [
    "Caveat"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/nail-thread-string-art.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/nail-thread-string-art/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "napkin-sketch",
   "naam": "Napkin Sketch",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Een idee op een servetje in zwarte stift: inkt die uitvloeit in het zachte papier, vouwen en een koffiekring, op een houten cafétafel.",
   "beweging": "De stift krabbelt elk vak en elke pijl in snelle streken terwijl de inkt langzaam uitvloeit.",
   "uitleg": "De camera begint dicht op de vraag en trekt terug; als een servet vol is, wordt er een nieuw bovenop gelegd, en de fout en de uitkomst staan in rode stift.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#57371f",
    "#d9d6d1",
    "#b8b3ad",
    "#8f8b88",
    "#f3f1ec",
    "#8f605a"
   ],
   "helderheid": 0.74,
   "lettertypen": [
    "Permanent Marker"
   ],
   "gereedschap": [
    "gedeelde tekenmotor van de handgetekende stijlen",
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/napkin-sketch.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/napkin-sketch/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "neon-sign-at-night",
   "naam": "Neon Sign at Night",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Handgebogen neonbuizen op een oude bakstenen muur na regen: witte kern, gekleurde gloed, en licht dat over de stenen en het natte plaveisel valt.",
   "beweging": "Buizen springen letter voor letter aan met een hapering, één letter blijft flikkeren.",
   "uitleg": "Eén lange muur waar de camera snel langs veegt: elke stap is een nieuw bord dat aangaat, pijlen zijn looplichten, getallen worden opnieuw ontstoken en nadruk is een knipperende rode buis.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "flits",
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "hand",
     "sier",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "brom",
     "ruis",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "slijtage",
     "gloed",
     "zacht"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0c090e",
    "#672430",
    "#baa3a1",
    "#964157",
    "#302124",
    "#9c6c77"
   ],
   "helderheid": 0.13,
   "lettertypen": [
    "Gloria Hallelujah",
    "Poiret One"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/neon-sign-at-night.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/neon-sign-at-night/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "origami-studio",
   "naam": "Origami Studio",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Gevouwen papieren modellen op een naadloze studiotafel: vlakke facetten met vouwschaduw, scherpe vouwlijnen, papier in twee tinten en zachte schaduw.",
   "beweging": "Modellen vouwen zich vouw voor vouw open terwijl het hoofdlicht langzaam om de tafel draait.",
   "uitleg": "De camera rijdt langs één lange tafel: alles vouwt op uit plat papier, pijlen liggen als gevouwen papier op tafel, getallen staan op tentkaartjes en de fout krijgt een camerabeweging naar voren.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "camera",
     "flits"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "geluid": [
     "papier",
     "klap",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#d2d7d1",
    "#d67d6d",
    "#bab7ae",
    "#9f4f43",
    "#6c534b",
    "#909187"
   ],
   "helderheid": 0.74,
   "lettertypen": [
    "Space Grotesk",
    "Space Mono"
   ],
   "gereedschap": [
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/origami-studio.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/origami-studio/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "oscilloscope-vector-art",
   "naam": "Oscilloscope Vector Art",
   "dim": "2d",
   "familie": "Retro digitaal",
   "look": "Eén groene lichtstraal op het scherm van een meetapparaat tekent alles: fel waar hij vertraagt, zwak op snelle stukken, met nagloed achter een rooster.",
   "beweging": "Het apparaat gaat aan, de stip wordt een golf en vouwt zich tot een cirkel, en de straal schrijft de letters.",
   "uitleg": "Wissels zijn die van het apparaat zelf (het beeld klapt in tot een stip en weer open); pijlen en letters zijn streken van de straal en de fout trilt oranje.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "schud",
     "flits"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "strak",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "beeldbuis"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#aeaa9d",
    "#0a100c",
    "#8d8c83",
    "#374c2f",
    "#616c52",
    "#cdd99a"
   ],
   "helderheid": 0.31,
   "lettertypen": [
    "Inter",
    "Space Grotesk"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/oscilloscope-vector-art.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/oscilloscope-vector-art/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "papercraft-models",
   "naam": "Papercraft Models",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "Bouwplaten van bedrukt karton: hoekige figuren met vouwstippellijnen, lijmstrookjes en naden, onder warm licht op een groene snijmat.",
   "beweging": "Platte bouwplaten vouwen zich in stapjes op tot modellen en stukjes springen op hun plek.",
   "uitleg": "Eén lange snijmat waar de camera langs glijdt; pijlen zijn papierstroken die uitrollen, labels zijn tentkaartjes en de fout krijgt een rood vlaggetje dat later groen wordt.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw",
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "camera",
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond",
     "strak",
     "mono"
    ],
    "geluid": [
     "klap",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "slijtage",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#355d42",
    "#9a6b42",
    "#989ea2",
    "#c13f31",
    "#f2ede0",
    "#d0c9bf"
   ],
   "helderheid": 0.41,
   "lettertypen": [
    "Fredoka",
    "Space Grotesk",
    "Space Mono"
   ],
   "gereedschap": [
    "rekent zelf diepte uit",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/papercraft-models.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/papercraft-models/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "pointillist-afternoon",
   "naam": "Pointillist Afternoon",
   "dim": "2d",
   "familie": "Geschilderd",
   "look": "Stippelschilderij: elke vorm bestaat uit kleine toetsen pure verf, met tegengestelde kleuren naast elkaar, het doek zichtbaar ertussen en een gestippelde rand.",
   "beweging": "De stippen flonkeren doordat ze elk beeld opnieuw hun tint kiezen, als licht op water.",
   "uitleg": "Eén vast veld van stippen dat elke scène opnieuw inkleurt; een wissel is het doek dat schuin opnieuw gestippeld wordt en letters, pijlen en ringen zijn ook fijne stippen.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "rij"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#8a97b3",
    "#aaaa69",
    "#d8c1b7",
    "#64837e",
    "#5a5580",
    "#d0a891"
   ],
   "helderheid": 0.62,
   "lettertypen": [
    "Playfair Display"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/pointillist-afternoon.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/pointillist-afternoon/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "psychedelic-poster",
   "naam": "Psychedelic Poster",
   "dim": "2d",
   "familie": "Kosmisch en psychedelisch",
   "look": "Concertaffiche uit de jaren zestig: volle inkten in schurende kleurparen, vloeibare ringen, stralen, een gespiegelde oogbloem en bolle smeltende letters.",
   "beweging": "Kleur golft vanuit het midden, blaadjes ontrollen en de letters smelten op hun plek.",
   "uitleg": "Het model is een oogbloem; bij een fout botsen en trillen de inkten, de correctie vouwt alles tot een symmetrisch patroon en scènes wisselen door te draaien of te smelten.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "uitbarsting",
     "schud"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "sier"
    ],
    "geluid": [
     "klap",
     "eigen"
    ],
    "afwerking": [
     "vignet"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#db166e",
    "#94ca19",
    "#c7181f",
    "#ddd78f",
    "#861133",
    "#725a3a"
   ],
   "helderheid": 0.39,
   "lettertypen": [
    "Righteous",
    "Shrikhand"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/psychedelic-poster.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/psychedelic-poster/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "punk-zine-collage",
   "naam": "Punk Zine Collage",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Gekopieerd knip-en-plakblad: gescheurde rasterfoto's, losse letters uit tijdschriften, plakband en nietjes, in hard zwart met één fluorroze steunkleur die verschoven is gedrukt.",
   "beweging": "Snippers slaan één per tel op de pagina met een kopieerflits; letters trillen en de toner ruist.",
   "uitleg": "In acht beelden per seconde: elke stap is een nieuw gekopieerd vel dat op het vorige wordt geslagen; pijlen zijn stiftkrassen en de fout wordt doorgehaald in roze.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "schreef",
     "smal",
     "mono",
     "strak",
     "sier",
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "register",
     "raster",
     "wiebel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#edece7",
    "#c0beba",
    "#141313",
    "#6c5258",
    "#938b8a"
   ],
   "helderheid": 0.81,
   "lettertypen": [
    "Abril Fatface",
    "Anton",
    "Archivo Black",
    "Bebas Neue",
    "Black Ops One",
    "Courier Prime",
    "DM Serif Display",
    "Fraunces",
    "Inter",
    "Limelight",
    "Oswald",
    "Permanent Marker",
    "Playfair Display",
    "Rubik Mono One",
    "Shrikhand",
    "Special Elite",
    "UnifrakturMaguntia"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/punk-zine-collage.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/punk-zine-collage/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "ridgeline",
   "naam": "Ridgeline",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Zestig gestapelde golflijnen, dun wit op zwart, waarbij elke lijn de lijn erachter afdekt, in een strak gecentreerd blok met een klein bijschrift.",
   "beweging": "De lijnen worden één voor één van links naar rechts geplot als door een schrijver; daarna rimpelen de pieken.",
   "uitleg": "Elke lijn is één oefenronde: drie uitvergrote lijnen spelen raden, controleren en bijstellen, dan trekt de camera terug en vallen zestig rondes samen tot één nette kam.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "mono"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "ruis",
     "eigen"
    ],
    "afwerking": [
     "korrel"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0e0c09",
    "#383631",
    "#67645e"
   ],
   "helderheid": 0.06,
   "lettertypen": [
    "Space Mono"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/ridgeline.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/ridgeline/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "shadow-puppet-theatre",
   "naam": "Shadow Puppet Theatre",
   "dim": "2d",
   "familie": "Papier en ambacht",
   "look": "Zwarte uitgeknipte silhouetten met kantachtig snijwerk en scharnierende ledematen aan stokjes, tegen een doek dat van achteren oranje wordt verlicht.",
   "beweging": "De olielamp gaat aan, poppen schuiven en huppen binnen aan hun stokjes, kaartjes zakken aan touwtjes en de vlam laat het doek ademen.",
   "uitleg": "Een schimmenspel: een uil krijgt kaartjes aangereikt en raadt op een hangend label; wissels zijn die van het medium (de schaduw vult het doek, de lamp dimt, gordijnen sluiten).",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#24120b",
    "#a25120",
    "#ca7830",
    "#62210e",
    "#e3b463"
   ],
   "helderheid": 0.36,
   "lettertypen": [
    "IM Fell English",
    "Libre Baskerville"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/shadow-puppet-theatre.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/shadow-puppet-theatre/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "silkscreen-grid",
   "naam": "Silkscreen Grid",
   "dim": "2d",
   "familie": "Drukwerk",
   "look": "Hetzelfde portret acht keer gezeefdrukt: een korrelig zwart fotoraster over losse vlakken in schreeuwende kleurcombinaties, telkens net verschoven.",
   "beweging": "De vakken worden één voor één gedrukt: eerst de ondergrond, dan de kleurvlakken, dan trekt de rakel het zwart eroverheen.",
   "uitleg": "Elke stap is een eigen gedrukt vak terwijl de camera het rooster afreist; zwarte pijlen lopen over de tussenruimtes en aan het eind blijken alle vakken samen één wand.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "register"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ece6da",
    "#fce001",
    "#872627",
    "#8ccfa6",
    "#e9e2a8",
    "#c6917d"
   ],
   "helderheid": 0.82,
   "lettertypen": [
    "Anton"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/silkscreen-grid.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/silkscreen-grid/s-9.png",
   "grondig": false,
   "duur": 16,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "sketchbook-graphite",
   "naam": "Sketchbook Graphite",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Potloodstudie in een ringbandschetsboek: vage hulpcirkels onder stevige contouren, arcering die breekt op de papierkorrel, veegtonen en gumhooglichten.",
   "beweging": "Hulplijnen komen eerst vaag op, de contour wordt eroverheen aangezet en arcering veegt over de schaduwkant.",
   "uitleg": "Een potlood werkt over een dubbele pagina terwijl de camera volgt; daarna slaat het blad echt om naar een vers vel voor de grafiek, en getallen worden steeds opnieuw geschreven.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat",
     "blad"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "hand",
     "mono"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "wiebel",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#cac0ac",
    "#e4dbc7"
   ],
   "helderheid": 0.8,
   "lettertypen": [
    "Caveat",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "arcering",
    "gedeelde tekenmotor van de handgetekende stijlen",
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/sketchbook-graphite.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/sketchbook-graphite/s-9.png",
   "grondig": true,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "soft-3d-clay",
   "naam": "Soft 3D Clay",
   "dim": "2d",
   "familie": "Met diepte",
   "look": "Bolle 3D-pictogrammen van matte klei in pastel: dikke ronde vormen, zachte schaduw, lichte randen en een glimmend plekje, op een naadloze pastelachtergrond.",
   "beweging": "Pictogrammen vallen één voor één in beeld en veren na terwijl hun schaduw groeit; alles deint op een eigen diepte.",
   "uitleg": "De camera rijdt langs één brede set met scherptediepte; pijlen zijn bolle kleibuizen, labels zijn zachte pillen die op voorwerpen veren en getallen tellen in gele kleibadges.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "pastel"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "uitleg",
     "product"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "wiebel",
     "zacht",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f0e7f7",
    "#f2bdb0",
    "#c9bcf0",
    "#9d7dc9",
    "#dc8185",
    "#c99fc4"
   ],
   "helderheid": 0.86,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "lagen op verschillende diepte"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/soft-3d-clay.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/soft-3d-clay/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "sticky-note-wall",
   "naam": "Sticky-Note Wall",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Prikbord van een brainstorm: krullende plakbriefjes met stifthandschrift, een opgeplakte kaart, punaises en rood garen tussen de ideeën.",
   "beweging": "Briefjes klappen één voor één op het bord met een klein stuitertje, daarna rolt rood garen van punaise naar punaise.",
   "uitleg": "De camera reist over één grote kurkwand als bij een speurdersbord; stiftpijlen en garen tonen de stroom, getallen worden doorgestreept en herschreven en rode stift omcirkelt het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "val",
     "teken"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "bel",
     "digitaal",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "zacht"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#987349",
    "#c89b66",
    "#adce85",
    "#9abdb5",
    "#e2d8a9"
   ],
   "helderheid": 0.58,
   "lettertypen": [
    "Caveat",
    "Gloria Hallelujah",
    "Kalam",
    "Permanent Marker",
    "Rock Salt"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/sticky-note-wall.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/sticky-note-wall/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "sumi-e-ink-wash",
   "naam": "Sumi-e Ink Wash",
   "dim": "2d",
   "familie": "Geschilderd",
   "look": "Japanse inktschildering op vezelig rijstpapier: dunne grijze wassingen die in mist oplossen, een paar trefzekere penseelstreken die droog uitlopen, veel leegte en een rood zegel.",
   "beweging": "Mist drijft opzij terwijl elke penseelstreek in één haal wordt gezet en onderweg droogloopt.",
   "uitleg": "Langs een rol die de camera afrolt, met mist tussen de scènes; pijlen en grafiek zijn enkele penseelstreken, getallen worden ter plekke geschreven en rode streken en zegels geven nadruk.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "stempel",
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#efe8d7",
    "#c7b7a9",
    "#7f685f"
   ],
   "helderheid": 0.86,
   "lettertypen": [
    "Cormorant Garamond",
    "Noto Serif JP"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/sumi-e-ink-wash.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/sumi-e-ink-wash/s-9.png",
   "grondig": true,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "synthwave-outrun",
   "naam": "Synthwave Outrun",
   "dim": "2d",
   "familie": "Retro scherm en neon",
   "look": "Poster uit de jaren tachtig: een neonraster als snelweg naar een gestreepte zonsondergang, draadbergen, een chroomtitel en roze neonschrift, alles in gloed.",
   "beweging": "Sterren gaan aan, het raster raast naar de camera, de zon komt op en de titel slaat erin met een flits.",
   "uitleg": "Een nachtrit: kaartjes rijden over de neonweg een kern in, een dashboard houdt de teller bij en de camera kantelt omhoog naar een gloeiende grafiek in de lucht.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "licht",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "uitleg",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "hand",
     "sier"
    ],
    "geluid": [
     "klap",
     "ruis",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "glans",
     "beeldbuis"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0d071b",
    "#2b0942",
    "#71226f",
    "#884484",
    "#b25299",
    "#cd7ab7"
   ],
   "helderheid": 0.19,
   "lettertypen": [
    "Caveat",
    "Orbitron"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/synthwave-outrun.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/synthwave-outrun/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "tarot-card",
   "naam": "Tarot Card",
   "dim": "2d",
   "familie": "Illustratie",
   "look": "Oude tarotkaart in jugendstil op fluweel: gelijkmatige omtrek, gedempte steendrukkleuren, goudfolie in kransen en randen, hemeltekens en versleten hoeken.",
   "beweging": "De kaart wordt gedeeld en draait om; een lichtglans glijdt over het goud.",
   "uitleg": "Als kaartlezing: kaarten worden gedeeld, omgedraaid en weer verzameld als wissel, gouden sierpijlen verbinden de kaarten, koperen plaatjes tellen en een gouden lichtflits geeft nadruk.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "flits"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "slijtage",
     "glans",
     "zacht"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#200815",
    "#3a3846",
    "#ae966c",
    "#78644c",
    "#ccb283",
    "#48142c"
   ],
   "helderheid": 0.19,
   "lettertypen": [
    "Cormorant Garamond"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/tarot-card.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/tarot-card/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "tech-glow-explainer",
   "naam": "Tech Glow Explainer",
   "dim": "2d",
   "familie": "Bekende uitlegstijlen",
   "look": "De gepolijste look van techvideo's: diepblauwe ruimte met drijvende gloed en een perspectiefraster, tegels met lijnpictogrammen, donkere kaarten met dunne neonrand en gloed op alles wat licht is.",
   "beweging": "Vloeiende opbouw: tegels springen erin met een lichte doorveer, verbindingen tekenen zich en dragen lichtpulsen, de kop rijst woord voor woord.",
   "uitleg": "Eén doorlopende camera: de titel krimpt tot kopregel, voorbeelden rijden over lichtbanen het model in, een rode foutpuls loopt terug en getallen tellen op met gloed.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "val",
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits",
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "stroom"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#1a195a",
    "#2b2f92",
    "#4e5caf",
    "#0a0d2e",
    "#7b92c5"
   ],
   "helderheid": 0.15,
   "lettertypen": [
    "Inter",
    "Space Grotesk"
   ],
   "gereedschap": [
    "rekent zelf diepte uit"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/tech-glow-explainer.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/tech-glow-explainer/s-9.png",
   "grondig": true,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "thermal-camera",
   "naam": "Thermal Camera",
   "dim": "2d",
   "familie": "Licht en lens",
   "look": "Beeld van een warmtecamera in geel, oranje en paars: zachte, grove warmtevlekken, ruis en de eigen meetgegevens van de camera in beeld.",
   "beweging": "De camera klikt door zijn ijking, de belichting stelt zich in en warmte stijgt op terwijl de uitlezing live meetikt.",
   "uitleg": "Alles is gefilmd door de warmtecamera: warmte is activiteit, een koude golf is het foutsignaal, de wissel is de ijkklik en het meetkader van de camera wijst aan.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "foto"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "ruis",
     "eigen"
    ],
    "afwerking": [
     "vignet"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#830c86",
    "#d25a3b",
    "#45067c",
    "#a61967",
    "#10033a",
    "#d39357"
   ],
   "helderheid": 0.16,
   "lettertypen": [
    "IBM Plex Mono",
    "Inter"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/thermal-camera.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/thermal-camera/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "topographic-survey",
   "naam": "Topographic Survey",
   "dim": "2d",
   "familie": "Data en informatie",
   "look": "Oude stafkaart: bruine hoogtelijnen, zachte reliëfschaduw, groen bos, een blauw meer, een rood gestippeld pad en een volledige kaartrand met schaal en noordpijl.",
   "beweging": "De kaart wordt plaat voor plaat gedrukt en schuift in register; daarna loopt het rode pad zelf de bochten af.",
   "uitleg": "Het landschap is de kaart: meetpunten duwen het terrein op, een rode wandelaar stapt het pad af terwijl de camera meeschuift en het eindgetal staat in een kaartkader.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "druk",
     "teken"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "strak",
     "schreef"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e2d6bb",
    "#c1b197",
    "#8f7d67"
   ],
   "helderheid": 0.75,
   "lettertypen": [
    "Inter",
    "Libre Baskerville"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/topographic-survey.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/topographic-survey/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "vaporwave",
   "naam": "Vaporwave",
   "dim": "2d",
   "familie": "Retro scherm en neon",
   "look": "Droomlandschap in pastel en neon: gestreepte zon, gloeiend raster, een marmeren buste, palmen en Japanse tekens, afgewerkt als een versleten videoband.",
   "beweging": "De band start op een blauw scherm, de zon komt op, palmen schuiven in en de buste verschijnt strook voor strook met storing.",
   "uitleg": "Op een versleten videoband: scènes wisselen met een bandsnede en doorspoelen, de teller is die van de recorder en foto's schuiven over de neonvloer naar de buste.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "pastel"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "rij"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "strak",
     "schreef",
     "pixel"
    ],
    "geluid": [
     "klap",
     "brom",
     "ruis",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "register",
     "slijtage",
     "wiebel",
     "gloed",
     "laagschaduw"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#100327",
    "#2b104c",
    "#ddd2ef",
    "#9f8fb1",
    "#745d88",
    "#beb5ca"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Inter",
    "Noto Serif JP",
    "VT323"
   ],
   "gereedschap": [],
   "video": "../lab/code-animatie/atlas2d/build/klein/vaporwave.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/vaporwave/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "vector-arcade-1980",
   "naam": "Vector Arcade 1980",
   "dim": "2d",
   "familie": "Retro digitaal",
   "look": "Speelkast met lijnenscherm: haardunne lichtstralen op puur zwart, heldere punten op de hoeken, draadmodellen in perspectief en een zelfgebouwde lijnletter.",
   "beweging": "De straal tekent horizon en bergen, draadmodellen bouwen zich rand voor rand op en titel en score worden letter voor letter getrokken.",
   "uitleg": "Als spelscherm: de vraag krimpt tot een rode uitlezing in de hoek, kaartjes stromen een draaiende kern in, een sprong door de ruimte wisselt de scène en het eindgetal knippert.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "flits",
     "kleur"
    ],
    "goedvoor": [
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "brom",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "wiebel",
     "gloed",
     "zacht",
     "beeldbuis"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#060c09",
    "#814132",
    "#1e3122",
    "#3b6d42",
    "#c8dacc",
    "#779f7d"
   ],
   "helderheid": 0.15,
   "lettertypen": [],
   "gereedschap": [
    "rekent zelf diepte uit"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/vector-arcade-1980.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/vector-arcade-1980/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "vintage-newsprint",
   "naam": "Vintage Newsprint",
   "dim": "2d",
   "familie": "Drukwerk",
   "look": "Voorpagina van een krant uit de jaren vijftig: gotische titel, smalle vette kop, dichte kolommen en een grove rasterfoto, dun gedrukt op vergeeld papier.",
   "beweging": "De krant tolt uit het donker omhoog en klapt plat in beeld; daarna kruipt de camera naar de kop.",
   "uitleg": "De kijker leest de krant: de camera zakt van de kop naar een cijferkader, het blad slaat om naar een binnenpagina met schema en grafiek, en nadruk is een rode vetkrijtring van de lezer.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat",
     "blad"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "schreef",
     "smal",
     "sier"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "raster",
     "slijtage",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e5d7b3",
    "#968c76",
    "#3d3932",
    "#c5b597",
    "#6c5e50"
   ],
   "helderheid": 0.72,
   "lettertypen": [
    "Libre Baskerville",
    "Oswald",
    "Playfair Display",
    "UnifrakturMaguntia"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/vintage-newsprint.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/vintage-newsprint/s-9.png",
   "grondig": false,
   "duur": 15.51,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "voxel-diorama",
   "naam": "Voxel Diorama",
   "dim": "2d",
   "familie": "Met diepte",
   "look": "Zwevend eilandje van blokjes met een zwaaiende robot, bomen en een vijver, in warme speelgoedkleuren met zachte schaduw in de hoeken.",
   "beweging": "Blokjes regenen neer en stapelen laag voor laag terwijl de camera eromheen draait; de titel valt blok voor blok.",
   "uitleg": "Eén lang eiland waar de camera langs rijdt terwijl elke zone uit vallende blokjes wordt opgebouwd; pijlen zijn kettingen van blokjes en getallen tikken op blokkaartjes.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "rond",
     "pixel",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "laagschaduw"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#a1b552",
    "#f9e5d0",
    "#b39f94",
    "#e3b69b",
    "#777f53",
    "#9d6245"
   ],
   "helderheid": 0.69,
   "lettertypen": [
    "Fredoka",
    "Silkscreen"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/voxel-diorama.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/voxel-diorama/s-9.png",
   "grondig": false,
   "duur": 14.51,
   "tijd": 8.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "watercolor-wash",
   "naam": "Watercolor Wash",
   "dim": "2d",
   "familie": "Geschilderd",
   "look": "Aquarel in tientallen dunne lagen op ruw papier: donkere randen waar het water opdroogde, uitlopers, bloemkoolvlekken en wit papier voor het licht, over een vage potloodschets.",
   "beweging": "Elke wassing vloeit vanuit de potloodlijn naar binnen, randen worden donkerder en de titel wordt streek voor streek gepenseeld.",
   "uitleg": "Eén lang schetsvel waar de camera langs schuift; pijlen zijn volle penseelstreken, labels en teller worden geschreven en herschreven en rode cirkels geven nadruk.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "vloei",
     "teken"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "ring"
    ],
    "goedvoor": [
     "uitleg",
     "verhaal"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "vezel",
     "gloed",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#bfd2d5",
    "#f7efdf",
    "#a89369",
    "#7893ab",
    "#e7c485",
    "#93afc4"
   ],
   "helderheid": 0.8,
   "lettertypen": [
    "Caveat"
   ],
   "gereedschap": [
    "eigen penseel",
    "bewerkt het beeld pixel voor pixel",
    "inkt die in de ondergrond trekt"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/watercolor-wash.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/watercolor-wash/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "whiteboard-explainer",
   "naam": "Whiteboard Explainer",
   "dim": "2d",
   "familie": "Handgetekend",
   "look": "Stift op een glanzend whiteboard: streperige lijnen met donkere randjes, wiebelige dubbel getrokken vakken en pijlen, en een schim van de vorige les.",
   "beweging": "Elke lijn wordt op volgorde getekend alsof een hand het live doet; labels worden letter voor letter geschreven.",
   "uitleg": "Een stift tekent het schema terwijl de camera over één groot bord volgt; de wisser veegt ruimte vrij voor de grafiek en getallen worden opnieuw gekrabbeld.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat",
     "truc"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal"
    ],
    "afwerking": [
     "korrel",
     "vezel",
     "wiebel",
     "glans",
     "zacht"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e3e7e6",
    "#b9acb2",
    "#aa8488"
   ],
   "helderheid": 0.9,
   "lettertypen": [
    "Kalam",
    "Permanent Marker"
   ],
   "gereedschap": [
    "gedeelde tekenmotor van de handgetekende stijlen"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/whiteboard-explainer.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/whiteboard-explainer/s-9.png",
   "grondig": false,
   "duur": 15.02,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "wood-type-letterpress",
   "naam": "Wood Type Letterpress",
   "dim": "2d",
   "familie": "Drukwerk",
   "look": "Affiche van houten drukletters in twee inkten op crème papier: gemengde letters blok voor blok gezet, houtnerf in de vlakken en de vorm in het papier gebeten.",
   "beweging": "De drukvorm wordt blok voor blok afgedrukt: eerst lijnen, dan landt elke letter met een zware kus van de pers, om en om rood en zwart.",
   "uitleg": "Elke stap is een nieuwe proefdruk: het vel wordt van de pers getild en een vers erop gelegd; pijlen zijn gezet uit korte lijnstukjes en de fout krijgt een rood stempel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "stempel"
    ],
    "goedvoor": [
     "titel",
     "cijfers"
    ],
    "sfeer": [
     "warm"
    ],
    "letter": [
     "schreef",
     "smal"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "bel",
     "digitaal"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "vezel",
     "register",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e6d9bc",
    "#a6937f",
    "#201d1b",
    "#bd6f58",
    "#70695d",
    "#673b30"
   ],
   "helderheid": 0.78,
   "lettertypen": [
    "Abril Fatface",
    "Anton",
    "Bebas Neue",
    "Rubik Mono One"
   ],
   "gereedschap": [
    "bewerkt het beeld pixel voor pixel"
   ],
   "video": "../lab/code-animatie/atlas2d/build/klein/wood-type-letterpress.mp4",
   "beeld": "../lab/code-animatie/atlas2d/build/wood-type-letterpress/s-9.png",
   "grondig": false,
   "duur": 15.51,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "blueprint-build",
   "naam": "Blueprint Build",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een echte blauwdruk met wit lijnwerk, maatpijlen en een titelblok; de tekening blijkt een draadmodel en wordt daarna een echt voorwerp dat op zijn eigen plattegrond staat.",
   "beweging": "Lijnen plotten zichzelf, en terwijl de camera kantelt rijst elk onderdeel uit zijn plattegrond; genummerde notities laten los van het papier en draaien naar de lens.",
   "goed": "Plannen, opstellingen en hoe iets gemaakt wordt: eerst plat als tekening, dan als voorwerp, met maten en twee of drie genummerde aanwijzers.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "opbouw"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#31231f",
    "#1d4fa2",
    "#051d4e",
    "#0c3476",
    "#d4cece",
    "#575a6e"
   ],
   "helderheid": 0.26,
   "lettertypen": [],
   "gereedschap": [
    "letters uit één lijn (voor buis, pen of plotter)",
    "eigen materiaal of filter (shader)",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/blueprint-build.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/blueprint-build.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "circuit-city",
   "naam": "Circuit City",
   "dim": "3d",
   "familie": "Ruimtes en reizen",
   "look": "Een echte printplaat gefilmd als stad bij nacht: zwarte chips als gebouwen, gouden banen als straten en witte opdruk als wijknamen.",
   "beweging": "Een lichtpuls raast over de gouden banen van halte naar halte en elk onderdeel licht op als hij aankomt; de camera vliegt er laag achteraan.",
   "goed": "Reizen en ketens: iets gaat door een systeem en elke halte doet zijn deel. De puls en de camera dragen de volgorde.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "stroom"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "glans"
    ],
    "letter": [
     "mono"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#243c50",
    "#05060a",
    "#9d6c33",
    "#734825",
    "#3a2215",
    "#cca461"
   ],
   "helderheid": 0.15,
   "lettertypen": [
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "spiegelende vloer",
    "glas of lak",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/circuit-city.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/circuit-city.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "data-skyline",
   "naam": "Data Skyline",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een staafgrafiek als maquette: torens van gestapelde lichte steenblokken op een bedrukte sokkel, één toren in vermiljoen, met boompjes en mensjes voor de schaal.",
   "beweging": "Torens duwen zich één voor één omhoog, veren even door en komen tot rust terwijl hun waarde op het dak optelt; hoge torens doen er langer over.",
   "goed": "Elke lijst met waarden: een vergelijking, een ranglijst of een reeks in de tijd. Eén accentkleur markeert de staaf waar het om gaat.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "natuur"
    ],
    "letter": [
     "schreef",
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#dcd6ca",
    "#9e9085",
    "#80756d",
    "#6c4136",
    "#c3b6aa"
   ],
   "helderheid": 0.62,
   "lettertypen": [
    "Fraunces",
    "IBM Plex Mono",
    "Space Grotesk"
   ],
   "gereedschap": [
    "veel dezelfde voorwerpen tegelijk",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/data-skyline.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/data-skyline.jpg",
   "grondig": false,
   "duur": 8.51,
   "tijd": 7.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "device-hero",
   "naam": "Device Hero",
   "dim": "3d",
   "familie": "Producten en schermen",
   "look": "Een telefoon gefilmd als bij een productlancering: titanium op zwarte glans in een donkere studio, het scherm als felste punt; daarna vult het scherm het beeld en zweven de onderdelen als witte kaarten boven het glas.",
   "beweging": "De telefoon draait naar de lens terwijl lichtstroken over het glas glijden; de camera rijdt het scherm in en de interface pelt in lagen los.",
   "goed": "Een app, een functie of een moment op een scherm: eerst het apparaat tonen, dan erin gaan en twee of drie onderdelen laten voordoen wat de functie doet.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "in3"
    ],
    "nadruk": [
     "camera"
    ],
    "goedvoor": [
     "product"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glans",
     "glas"
    ],
    "letter": [
     "schreef",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#010101",
    "#f3f2ee",
    "#bfbdb9",
    "#f45e36",
    "#28231c",
    "#a5a19b"
   ],
   "helderheid": 0.59,
   "lettertypen": [
    "Fraunces",
    "Inter"
   ],
   "gereedschap": [
    "spiegelende vloer",
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/device-hero.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/device-hero.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "dithered",
   "naam": "Dithered",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Een belichte 3D-scène in één bit: twee kleuren, grote vierkante pixels, elke tint als stippenpatroon, met bitmapletters in vensters zoals op een vroege thuiscomputer.",
   "beweging": "Strakke stappen zonder onscherpte: dingen tikken, klikken en ratelen; de camera glijdt terwijl het onderwerp zijn pixels houdt.",
   "goed": "Een voorwerp of kleine opstelling als stilleven, met vensters voor de getallen. Goed voor routines, cycli, stappen en alles met een klok erin.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "stappen",
     "cijfers"
    ],
    "sfeer": [
     "retro"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "hout",
     "tik",
     "digitaal",
     "ruis"
    ],
    "afwerking": [
     "filter"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f3e8cc",
    "#39150e",
    "#b09c88",
    "#937b6b",
    "#67493d",
    "#d8c6b0"
   ],
   "helderheid": 0.66,
   "lettertypen": [
    "Archivo Black"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/dithered.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/dithered.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "domino-chain",
   "naam": "Domino Chain",
   "dim": "3d",
   "familie": "Machines die uitleggen",
   "look": "Een rij handgemaakte dominostenen op een gepolijste notenhouten tafel, elk gegraveerd met één stap van het verhaal, de laatste in rood.",
   "beweging": "Elke steen aarzelt, kantelt, versnelt en raakt de volgende; kleine gaan in snelle tikken, grote vallen traag, tot één zware eindklap.",
   "goed": "Oorzaak en gevolg, kettingreacties en stappenplannen: elke steen is één stap met een woord of getal, en de val draagt het verhaal van begin tot eind.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "fysiek"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stappen"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "natuur",
     "glans"
    ],
    "letter": [
     "smal",
     "schreef"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#5d2a15",
    "#7d492a",
    "#22120c",
    "#e0c8ac",
    "#978073",
    "#b7a08e"
   ],
   "helderheid": 0.27,
   "lettertypen": [
    "Anton",
    "Fraunces",
    "Oswald"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "glas of lak",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/domino-chain.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/domino-chain.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "embossed",
   "naam": "Embossed",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Woorden en één klein merkteken diep in dik katoenpapier gedrukt en van heel dichtbij gefilmd, met een koperen foliestempel, op een donker persbed.",
   "beweging": "Je ziet het gemaakt worden: een koperen plaat zakt, perst het vel en komt omhoog; daarna wordt folie gelegd, gestempeld en teruggepeld.",
   "goed": "Een citaat, naam, getal of eenvoudig logo dat als tastbaar, blijvend voorwerp moet aankomen. Het best voor één regel, met één klein teken in folie.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "flits",
     "licht"
    ],
    "goedvoor": [
     "titel"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat",
     "glans"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e0d8c7",
    "#584a39",
    "#cabba3",
    "#201810",
    "#9c8e7e",
    "#74685a"
   ],
   "helderheid": 0.65,
   "lettertypen": [
    "Fraunces"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/embossed.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/embossed.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "exploded-view",
   "naam": "Exploded View",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een voorwerp hangt boven een lichte naadloze vloer, valt langs zijn as uiteen in onderdelen en elk onderdeel krijgt een genummerd bijschrift in inktblauw.",
   "beweging": "Het voorwerp schroeft los en schuift uiteen; elk onderdeel veert door en houdt een eigen kanteling. Daarna keert alles om en klikt het weer dicht.",
   "goed": "Hoe iets gebouwd is of wat erin zit. Elk onderdeel is één benoemd ding, en het weer in elkaar zetten laat zien waar alles hoort.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "camera"
    ],
    "goedvoor": [
     "opbouw"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "glans",
     "glas"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg"
    ],
    "afwerking": [
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f6f2e9",
    "#383951",
    "#656879",
    "#999aa5",
    "#b8b9bf"
   ],
   "helderheid": 0.84,
   "lettertypen": [
    "IBM Plex Mono",
    "Space Grotesk"
   ],
   "gereedschap": [
    "glas of lak",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/exploded-view.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/exploded-view.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "factory-line",
   "naam": "Factory Line",
   "dim": "3d",
   "familie": "Machines die uitleggen",
   "look": "Een speelgoedachtige productielijn op een schone studiovloer: stevige kobaltblauwe machines met grote witte labels, oranje bewegende delen en één wit vel op een oranje blad.",
   "beweging": "De band schuift door: het blad stopt bij een station, de machine doet één zwaar ding (persen, scannen, stempelen), een lampje wordt groen en de band gaat verder.",
   "goed": "Elk proces in stappen: de grondstof rijdt over een band, elk station is één stap die het ding zichtbaar verandert, en het resultaat wordt aan het eind getoond.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "glans",
     "mat"
    ],
    "letter": [
     "rond",
     "strak"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "digitaal",
     "brom"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#b3a793",
    "#0a1c64",
    "#0a37a3",
    "#958671",
    "#f46844",
    "#19171c"
   ],
   "helderheid": 0.5,
   "lettertypen": [
    "Fredoka",
    "Inter"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/factory-line.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/factory-line.jpg",
   "grondig": false,
   "duur": 9,
   "tijd": 8.1,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "floating-screens",
   "naam": "Floating Screens",
   "dim": "3d",
   "familie": "Producten en schermen",
   "look": "Schermen als voorwerpen: witte kaarten met een echte interface, elk op een blok helder glas, achter elkaar hangend in een lichte, warme kamer.",
   "beweging": "Een kaart zwaait binnen als een zware deur en komt tot rust; knoppen zakken in bij een druk en een dun snoer tekent zich naar de volgende kaart.",
   "goed": "Alles wat uit stappen of schermen bestaat: een route door een app, een werkwijze, een reeks cijfers of citaten. Eén kaart per stap, met een snoer naar de volgende.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "camera",
     "flits"
    ],
    "goedvoor": [
     "stappen",
     "product"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat",
     "glas"
    ],
    "letter": [
     "schreef",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "muziek"
    ],
    "afwerking": [
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#eed8c1",
    "#f6f3ee",
    "#d8bca2",
    "#7c9d82"
   ],
   "helderheid": 0.85,
   "lettertypen": [
    "Fraunces",
    "Inter"
   ],
   "gereedschap": [
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/floating-screens.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/floating-screens.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "glass-and-light",
   "naam": "Glass and Light",
   "dim": "3d",
   "familie": "Materiaalwerelden",
   "look": "Echt glaswerk op een donkere stenen tafel voor een gloeiende achtergrond: dunne potten en flessen met gekleurde vloeistof, die elk een plas gekleurd licht op tafel werpen.",
   "beweging": "Kalm en met gewicht: flessen kantelen en schenken een dunne straal, niveaus stijgen langs de maatstreepjes en lagen bezinken.",
   "goed": "Recepten, mengsels, verhoudingen en hoeveelheden: alles wat vult, schenkt, lagen vormt of van kleur verandert. Hoeveelheden zijn niveaus, ingrediënten zijn kleuren.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "in3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stappen",
     "cijfers"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "tegen"
    ],
    "oppervlak": [
     "glas",
     "natuur"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#b0ada7",
    "#8b8981",
    "#25313f",
    "#c7a628",
    "#4e4940",
    "#a18a36"
   ],
   "helderheid": 0.42,
   "lettertypen": [
    "Inter"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "glas of lak",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/glass-and-light.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/glass-and-light.jpg",
   "grondig": false,
   "duur": 12.01,
   "tijd": 10.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "inflated",
   "naam": "Inflated",
   "dim": "3d",
   "familie": "Materiaalwerelden",
   "look": "Alles is een glanzend opblaasding in een felle eenkleurige studio: een luchtballon, pijlen, wolken en buisletters, slap en gekreukt zonder lucht en strak en spiegelglad als het vol is.",
   "beweging": "Lucht is de animatie: dingen vullen zich in pompslagen, schieten strak, wiebelen en komen tot rust; pijlen en bijschriften blazen op en lopen leeg.",
   "goed": "Uitleg of verhaal met een paar eenvoudige opblaasvoorwerpen. Het sterkst waar druk, groei, drijven of te veel en te weinig het punt is.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "glans"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "eigen"
    ],
    "afwerking": [
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#df8589",
    "#4355f1",
    "#bd2c7d",
    "#e1d5e0",
    "#1938e2",
    "#8682c9"
   ],
   "helderheid": 0.38,
   "lettertypen": [],
   "gereedschap": [
    "letters uit één lijn (voor buis, pen of plotter)",
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "glas of lak",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/inflated.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/inflated.jpg",
   "grondig": false,
   "duur": 12.01,
   "tijd": 10.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "ink-and-toon",
   "naam": "Ink and Toon",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Echte 3D die leest als een met inkt getekende animatie: vlakke kleur in twee tinten, een penseellijn om elke vorm, rasterstippen op de overgang naar schaduw, gedrukt op warm papier in een kader.",
   "beweging": "Klikken in plaats van glijden: voorwerpen springen in stapjes van houding naar houding, met snelheidsstrepen en stoomkrullen van twee of drie beelden.",
   "goed": "Stappen, recepten en handleidingen met een paar herkenbare voorwerpen: elke stap is één duidelijke handeling, met een groot geletterd woord en een handgeschreven bijschrift.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad"
    ],
    "nadruk": [
     "uitbarsting"
    ],
    "goedvoor": [
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "letter": [
     "smal",
     "hand"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "filter",
     "vezel"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#29998b",
    "#f6e3c4",
    "#236965",
    "#ceb790",
    "#bf7433",
    "#4b2e21"
   ],
   "helderheid": 0.56,
   "lettertypen": [
    "Anton",
    "Caveat"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/ink-and-toon.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/ink-and-toon.jpg",
   "grondig": true,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "layer-stack",
   "naam": "Layer Stack",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een systeem als stapel dunne glasplaten, elk met een eigen schema in wit, zwevend boven een donkere sokkel; de randen gloeien zeegroen en één oranje is bewaard voor het antwoord.",
   "beweging": "De stapel begint dicht; platen komen één voor één los en zweven naar hun plek, daarna valt een lichtdruppel door alle platen en klimt in oranje terug.",
   "goed": "Alles wat in lagen is gebouwd: een techniekstapel, of hoe een verzoek door een systeem reist. Eén plaat per laag met een naam, en een puls die de volgorde toont.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "licht",
     "kleur"
    ],
    "goedvoor": [
     "opbouw",
     "stroom"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glas",
     "gloed"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#010101",
    "#6f6e6d",
    "#a69b91",
    "#59514d",
    "#25282f",
    "#d8b395"
   ],
   "helderheid": 0.23,
   "lettertypen": [
    "IBM Plex Mono",
    "Inter",
    "Space Grotesk"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "glas of lak",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/layer-stack.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/layer-stack.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "led-wall",
   "naam": "LED Wall",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Een reusachtig buitenscherm van echte lampjes bij nacht: van ver een helder plaatje, van dichtbij losse gloeiende lampen in zwarte kasten op een stalen frame.",
   "beweging": "De wand speelt een pixelanimatie met één pixel per lamp en een lichtkrant onderin; de camera doet het omgekeerde en trekt in één trage beweging terug van één lamp naar de hele wand.",
   "goed": "Elke 2D-animatie, grafiek of elk verhaal dat op lampresolutie te tekenen is: een fabel met twee figuren, een route op een kaart, een grafiek die groeit.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed",
     "glans"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#102157",
    "#6f3111",
    "#7c5b35",
    "#341c07",
    "#1f4a1b",
    "#dea573"
   ],
   "helderheid": 0.25,
   "lettertypen": [],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "spiegelende vloer",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/led-wall.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/led-wall.jpg",
   "grondig": false,
   "duur": 12.01,
   "tijd": 10.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "low-poly",
   "naam": "Low-Poly",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Een miniatuurwereld van vlakke facetten, als gevouwen papier of gekapte steen: elke driehoek één tint, in een kort palet van zand, koraal en crème tegen groenblauw water.",
   "beweging": "Dingen groeien door zich facet voor facet uit te vouwen of springen met een stuiter uit de grond; water deint en wolken drijven.",
   "goed": "Processen die op een plek gebeuren: kringlopen, reizen, ketens. Elke stap is een plek in het landschap met een papieren vlaggetje, en de camera reist de route.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "vouw",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "stroom",
     "stappen"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "ruis",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#7e984f",
    "#62a9a3",
    "#b1a195",
    "#766c69",
    "#e9d5c1",
    "#bec6b3"
   ],
   "helderheid": 0.66,
   "lettertypen": [
    "Oswald"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/low-poly.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/low-poly.jpg",
   "grondig": false,
   "duur": 8.51,
   "tijd": 7.7,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "marble-run",
   "naam": "Marble Run",
   "dim": "3d",
   "familie": "Machines die uitleggen",
   "look": "Een handgemaakte houten knikkerbaan: een notenhouten plank met esdoorn rails, koperen wisselklepjes, glazen knikkers en drie glazen potten met ingebrande labels.",
   "beweging": "Knikkers worden één voor één losgelaten, versnellen, tikken tegen kleppen die ze sorteren en vallen in hun pot; de snelheid komt van de hoogte, niet van de animator.",
   "goed": "Sorteren en filteren: veel dingen die langs dezelfde regels verschillende wegen nemen. Elke klep is een regel, elke pot een uitkomst met een teller.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "fysiek"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers",
     "stroom"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "natuur",
     "glas",
     "glans"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#94551b",
    "#592502",
    "#f6ca8e",
    "#aa7a4e",
    "#9c9f8b",
    "#728a79"
   ],
   "helderheid": 0.48,
   "lettertypen": [
    "Oswald"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/marble-run.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/marble-run.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "monument-type",
   "naam": "Monument Type",
   "dim": "3d",
   "familie": "Ruimtes en reizen",
   "look": "Woorden als bouwwerk: een korte zin staat als reusachtige letters op de terrassen van een donker betonnen monument in een ondergelopen zoutvlakte bij zonsondergang.",
   "beweging": "De woorden bewegen niet. De camera begint op ooghoogte tegen één letter en zakt terug over het water; daarna klimt de avondschaduw omhoog en blijft alleen het sleutelwoord in de zon.",
   "goed": "Een korte uitspraak van twee tot vijf woorden waarin één woord het punt is: een principe, motto, oordeel of titel.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "licht",
     "kleur"
    ],
    "goedvoor": [
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "natuur"
    ],
    "letter": [
     "smal",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "veeg",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#a3a0c3",
    "#1e1129",
    "#a74535",
    "#625e79",
    "#462b33",
    "#a0838b"
   ],
   "helderheid": 0.44,
   "lettertypen": [
    "Archivo Black"
   ],
   "gereedschap": [
    "dikke 3D-letters uit een lettertype",
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "spiegelende vloer",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/monument-type.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/monument-type.jpg",
   "grondig": false,
   "duur": 9,
   "tijd": 8.1,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "museum-gallery",
   "naam": "Museum Gallery",
   "dim": "3d",
   "familie": "Ruimtes en reizen",
   "look": "Een donkere museumzaal bij nacht: affiches in vergulde lijsten op een diepgroene wand, elk in een eigen warme lichtkring, met een koperen bordje ernaast en een spiegelende stenen vloer.",
   "beweging": "Eén ononderbroken rit: de lampen van elk stuk klikken aan vlak voordat de blik erheen gaat, en wat al gezien is zakt terug tot een gloed.",
   "goed": "Lijsten en tijdlijnen van drie tot vijf punten: elk punt is één ingelijst affiche met een bordje, in volgorde bezocht, met het laatste als conclusie.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "cijfers",
     "stappen"
    ],
    "sfeer": [
     "klassiek"
    ],
    "licht": [
     "spot"
    ],
    "oppervlak": [
     "glans",
     "natuur"
    ],
    "letter": [
     "schreef",
     "smal",
     "mono"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#010101",
    "#eee4d4",
    "#c89c54",
    "#2c3723",
    "#d8c19a",
    "#1f9761"
   ],
   "helderheid": 0.23,
   "lettertypen": [
    "DM Serif Display",
    "Oswald",
    "Space Mono"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "glas of lak",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/museum-gallery.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/museum-gallery.jpg",
   "grondig": false,
   "duur": 9,
   "tijd": 8.1,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "neon-sign",
   "naam": "Neon Sign",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Een lijntekening van echte glasbuis op een geverfde bakstenen muur bij nacht: felle kern, gekleurd gas, en elke gedoofde buis wachtend als melkglas.",
   "beweging": "Neon vervaagt en schuift nooit: een deel springt aan, valt uit en springt weer aan. Beweging ontstaat door te wisselen tussen sets buizen en door stukjes na elkaar te ontsteken.",
   "goed": "Hoe iets werkt, als schema dat aangaat in de volgorde waarin het gebeurt: stroom, signalen, water, geld, een reis. Kleur draagt betekenis.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "stroom",
     "stappen"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed",
     "glas"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [],
   "helderheid": 0,
   "lettertypen": [],
   "gereedschap": [
    "letters uit één lijn (voor buis, pen of plotter)",
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "spiegelende vloer",
    "glas of lak",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/neon-sign.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/neon-sign.jpg",
   "grondig": false,
   "duur": 11.52,
   "tijd": 10.4,
   "beeldleeg": true
  },
  {
   "bron": "atlas",
   "slug": "node-network",
   "naam": "Node Network",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een tastbaar model van een netwerk op een geverfde wand: geglazuurde porseleinen schijfjes in koperen ringen, verbonden door dunne koperen staafjes.",
   "beweging": "Het wordt schakel voor schakel gebouwd: een staafje schuift uit, een schijfje valt met een klik in de ring en draait om naar zijn gekleurde kant als het nieuws aankomt.",
   "goed": "Alles wat dingen en hun verbindingen is: verspreiding, doorverwijzingen, teams, stromen. Een puls langs een verbinding is het verhaal.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "cijfers"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "spot"
    ],
    "oppervlak": [
     "glans",
     "mat"
    ],
    "letter": [
     "schreef",
     "smal"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#6b3115",
    "#2742a3",
    "#e38560",
    "#676ba2",
    "#a25737",
    "#dec7b8"
   ],
   "helderheid": 0.43,
   "lettertypen": [
    "Fraunces",
    "Oswald"
   ],
   "gereedschap": [
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/node-network.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/node-network.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "painted",
   "naam": "Painted",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Een filter over een 3D-scène: alles wordt een olieverfschilderij op doek, met dikke penseeltoetsen, verfruggen en linnen dat door de dunne plekken schijnt.",
   "beweging": "Dingen gebeuren in het schilderij en elk veroorzaakt het volgende; de toetsen zitten vast aan de dingen en reizen mee in plaats van te flikkeren.",
   "goed": "Verhalen, reizen en processen die op een plek gebeuren, verteld als prentenboek: hoe iets gemaakt wordt, waar iets vandaan komt, een dag uit een leven.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "verhaal",
     "stroom"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "geen"
    ],
    "letter": [
     "hand"
    ],
    "geluid": [
     "lijn",
     "klap",
     "hout",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "gloed",
     "beweging",
     "filter",
     "vezel"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#be4104",
    "#613a4b",
    "#020629",
    "#d8ceb9",
    "#f09e6c",
    "#6b1e0a"
   ],
   "helderheid": 0.32,
   "lettertypen": [
    "Caveat"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/painted.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/painted.jpg",
   "grondig": false,
   "duur": 12.01,
   "tijd": 10.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "paper-pop-up",
   "naam": "Paper Pop-Up",
   "dim": "3d",
   "familie": "Materiaalwerelden",
   "look": "Een pop-upboek open op een houten tafel in lamplicht: elke scène is van vlak gestanst karton in een paar kleuren, staand in lagen op echte vouwmechanieken.",
   "beweging": "Alleen de bladzijden bewegen: bij het omslaan wordt de oude scène platgedrukt en de volgende laag voor laag uit de vouw omhooggetrokken; een treklipje verandert één ding.",
   "goed": "Een verhaal of proces in een paar stappen: één dubbele pagina per stap, met één groot onderwerp in het midden en één korte regel op een papieren lint.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#3a1b06",
    "#f19776",
    "#f8dcb2",
    "#f59835",
    "#dc440b",
    "#ddbd93"
   ],
   "helderheid": 0.58,
   "lettertypen": [
    "Fraunces"
   ],
   "gereedschap": [
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/paper-pop-up.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/paper-pop-up.jpg",
   "grondig": false,
   "duur": 9,
   "tijd": 8.1,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "particle-swarm",
   "naam": "Particle Swarm",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Zestigduizend glazen kraaltjes voor een matte papieren wand: ze hopen zich op tot bolle modellen van dingen, veranderen van kleur en vliegen dan door naar de volgende vorm.",
   "beweging": "Kralen komen als stroom aan, schieten door en komen tot rust; een vorm staat nooit stil, en bij het loslaten krullen de kralen in linten weg.",
   "goed": "Processen waarin iets stroomt, samenkomt, splitst, groeit of opwarmt, en dingen die uit veel eenheden bestaan (cellen, mensen, korrels, gegevens).",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "stroom",
     "opbouw"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "glas"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "eigen"
    ],
    "afwerking": [
     "vignet",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#396c6b",
    "#0e3938",
    "#ac957e",
    "#e4d1bc"
   ],
   "helderheid": 0.4,
   "lettertypen": [
    "Inter"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "glas of lak",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/particle-swarm.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/particle-swarm.jpg",
   "grondig": false,
   "duur": 10.01,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "pencil-sketch",
   "naam": "Pencil Sketch",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Een echte 3D-scène die leest als potloodtekening in een ontwerpschetsboek: arcering die het licht volgt, lijnen die hun hoek voorbijschieten, hulplijnen, handletters en één rood accent.",
   "beweging": "De tekening maakt zichzelf: eerst hulplijnen, dan contouren streek voor streek, dan arcering in één richting en gekruist in een tweede.",
   "goed": "Hoe iets gebouwd of in elkaar gezet is, stap voor stap: onderdelen worden op volgorde getekend, elk met een genummerde notitie.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "opbouw",
     "stappen"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "lijn",
     "hout",
     "tik"
    ],
    "afwerking": [
     "filter",
     "vezel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e8ab96",
    "#e9e5d9",
    "#b9b4aa",
    "#af9185"
   ],
   "helderheid": 0.85,
   "lettertypen": [],
   "gereedschap": [
    "letters uit één lijn (voor buis, pen of plotter)",
    "eigen materiaal of filter (shader)",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/pencil-sketch.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/pencil-sketch.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "pin-wall",
   "naam": "Pin Wall",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Speldenkussen-speelgoed zo groot als een wand: tienduizenden stalen pennen met ronde kop in een donker frame; de hoogtes vormen een landschap en groepen pennen krijgen een tint.",
   "beweging": "Het reliëf staat nooit stil: deining trekt erdoor, vormen duwen van onderen op, en elke pen volgt een moment later met een kleine veer.",
   "goed": "Alles wat als bewegend reliëf kan: terrein, golven, groei, grafieken die stijgen, vormen die in elkaar overgaan.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "vloei"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "cijfers",
     "stroom"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glans"
    ],
    "letter": [
     "strak",
     "smal"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "veeg"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#010101",
    "#5c7ea3",
    "#1f1e22",
    "#84604a",
    "#3b577f",
    "#0f2955"
   ],
   "helderheid": 0.29,
   "lettertypen": [
    "Inter",
    "Oswald"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "scherpe 2D-laag voor bijschriften",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/pin-wall.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/pin-wall.jpg",
   "grondig": false,
   "duur": 10.01,
   "tijd": 9,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "shadow-box",
   "naam": "Shadow Box",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Een lichtbak van geknipt papier: silhouetten achter elkaar in een diepe notenhouten lijst; achterin gloeit het warm en elk vel dichterbij is donkerder.",
   "beweging": "Vellen komen één voor één en elk anders: één zakt van boven, één schuift van opzij. Bij elk vel gaat er een licht aan in de gleuf erachter, zodat het licht naar voren loopt.",
   "goed": "Reeksen met een natuurlijke volgorde in de diepte: tijdlijnen, tijdperken, lagen van een systeem, voor en na.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "schuif",
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "stappen",
     "cijfers"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "tegen"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#824326",
    "#d89756",
    "#eabe81",
    "#180a09",
    "#efd8ab",
    "#563f41"
   ],
   "helderheid": 0.4,
   "lettertypen": [
    "Anton"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/shadow-box.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/shadow-box.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "soft-clay",
   "naam": "Soft Clay",
   "dim": "3d",
   "familie": "Materiaalwerelden",
   "look": "Alles is van boetseerklei en gefilmd als stop-motion op een klein tafelblad: mollige, iets scheve vormen met vingerafdrukken, in een paar kleuren uit één doos, voor een papieren achtergrond.",
   "beweging": "In stapjes van vijftien per seconde: een bol klei springt in een boog over, landt als dikke schijf en veert terug; alleen de camera beweegt vloeiend.",
   "goed": "Alles wat met een paar vriendelijke voorwerpen op tafel te vertellen is: hoeveelheden als stapels, groei en vergelijking. Goed voor warme, niet-technische onderwerpen.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "rond",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "diepte"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#ce8922",
    "#209897",
    "#076c6c",
    "#f0dab6",
    "#013539",
    "#2c3d4b"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "dikke 3D-letters uit een lettertype",
    "eigen materiaal of filter (shader)",
    "glas of lak",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/soft-clay.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/soft-clay.jpg",
   "grondig": true,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "split-flap-board",
   "naam": "Split-Flap Board",
   "dim": "3d",
   "familie": "Plat beeld tastbaar gemaakt",
   "look": "Een mechanisch vertrekbord: rijen zwarte klepjes met witte letters in een donker stalen frame, verlicht als een stationshal bij nacht, met één oranje rij voor wat telt.",
   "beweging": "Elk teken ratelt door het alfabet tot het landt, kolom na kolom, zodat woorden uit een waas van klepjes opdoemen.",
   "goed": "Lijsten, ranglijsten en getallen: elke rij is één feit, van boven naar beneden onthuld, met de belangrijkste rij in kleur.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "rij"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "cijfers",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "smal",
     "gemaakt"
    ],
    "geluid": [
     "klap",
     "hout",
     "bel",
     "brom"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#080809",
    "#302925",
    "#514b4b",
    "#74685f",
    "#d0c5bc",
    "#aba095"
   ],
   "helderheid": 0.16,
   "lettertypen": [
    "Oswald"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/split-flap-board.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/split-flap-board.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "spotlight-stage",
   "naam": "Spotlight Stage",
   "dim": "3d",
   "familie": "Ruimtes en reizen",
   "look": "Een speelgoedtheater bij nacht: rood fluweel, een versleten houten toneel en een geschilderde wereld van vlakke kartonnen figuren in lagen, uitgelicht door lichtbundels in de nevel.",
   "beweging": "Het speelt als een voorstelling: decorstukken schuiven uit de coulissen, stukken zakken van boven aan dunne staafjes en figuren worden door gleuven in de vloer geduwd.",
   "goed": "Verhalen, geschiedenis en scènes in stappen. Eén scène per stap, de wissel gebeurt in beeld, de volgspot zegt waar je moet kijken en een kaart op een ezel benoemt de scène.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "licht"
    ],
    "goedvoor": [
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "spot"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "letter": [
     "smal",
     "schreef"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#432a12",
    "#2d0103",
    "#e6decc",
    "#2a313a",
    "#936d42",
    "#caa26f"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Oswald",
    "Playfair Display"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "glas of lak",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/spotlight-stage.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/spotlight-stage.jpg",
   "grondig": true,
   "duur": 12.01,
   "tijd": 10.8,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "studio-product",
   "naam": "Studio Product",
   "dim": "3d",
   "familie": "Producten en schermen",
   "look": "Eén product in een bijna zwarte studio, gefilmd als een topmodel: uit het donker gesneden door lichtstroken, op een zwarte spiegelvloer, met één ingetogen regel tekst ernaast.",
   "beweging": "Het product staat stil en het licht beweegt: een lichtstrook glijdt telkens over de oppervlakken terwijl de lens eerst van heel dichtbij langs de details gaat.",
   "goed": "Eén product en één belofte. De opnames van dichtbij tonen waar het van gemaakt is, het bewegende licht en een teller spelen de belofte uit.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "goedvoor": [
     "product"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glans"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#010101",
    "#36383e",
    "#146277",
    "#585d63",
    "#d1d8dd",
    "#558a99"
   ],
   "helderheid": 0.14,
   "lettertypen": [
    "Inter",
    "Space Grotesk"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "spiegelende vloer",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/studio-product.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/studio-product.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "tiny-diorama",
   "naam": "Tiny Diorama",
   "dim": "3d",
   "familie": "Ruimtes en reizen",
   "look": "Een heel wereldje op één zwevende tegel, als een maquette op een bureau: mollige ronde gebouwtjes, een speelgoedbusje en pionnen in een paar matte kleuren.",
   "beweging": "Klein leven op kleine schaal: één voertuig rijdt de route met gewicht, deuren zwaaien, en het bordje van elke halte klapt om naar de accentkleur als zijn deel klaar is.",
   "goed": "Plekken, systemen en reizen: alles met een paar haltes en iets dat ertussen reist (een keten, een woon-werkrit, hoe een verzoek door een bedrijf gaat).",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vol3"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "rond"
    ],
    "geluid": [
     "papier",
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "muziek"
    ],
    "afwerking": [
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#597b9d",
    "#94a159",
    "#85a6cb",
    "#6a3006",
    "#aa591f",
    "#3c5960"
   ],
   "helderheid": 0.5,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "veel dezelfde voorwerpen tegelijk",
    "glas of lak",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/tiny-diorama.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/tiny-diorama.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "toy-blocks",
   "naam": "Toy Blocks",
   "dim": "3d",
   "familie": "Materiaalwerelden",
   "look": "Houten blokken uit een designwinkel op een zonnige speelkamervloer: esdoorn kubussen met ronde randen, krijtachtige verf die op de hoeken is weggesleten, en letters en cijfers op de vlakken. De stapels zijn de grafiek.",
   "beweging": "Blokken vallen van boven met echt gewicht: één hoek raakt eerst, het blok stuitert, wiebelt en komt met een tik tot rust.",
   "goed": "Lijsten, vergelijkingen, verhoudingen, stappen en de bouwstenen van iets. Eén kubus is één eenheid en een toren is een staaf.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "fysiek"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers",
     "stappen"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "natuur",
     "mat"
    ],
    "letter": [
     "schreef",
     "rond",
     "gemaakt"
    ],
    "geluid": [
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#a26c34",
    "#4f5853",
    "#c3bea1",
    "#ecc085",
    "#888b7c",
    "#5b8472"
   ],
   "helderheid": 0.46,
   "lettertypen": [
    "Fraunces",
    "Fredoka"
   ],
   "gereedschap": [
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/toy-blocks.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/toy-blocks.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "voxel",
   "naam": "Voxel",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Alles is van kleine kubusjes, als een handgemaakt blokjesmodel op een voetstuk: een kort palet, elk blokje een tint anders dan zijn buren, en het label gespeld in blokjes.",
   "beweging": "De blokjes doen het animeren: dingen vallen kolom voor kolom, groeien laag voor laag en worden eraf getikt, elk met een kleine stuiter. Niets schuift of vervaagt.",
   "goed": "Alles wat als klein model in fasen kan opbouwen: hoe iets groeit, gemaakt of in elkaar gezet wordt. Eén voetstuk, één onderwerp, één woord per fase.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "opkomst": [
     "rij",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "opbouw",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "gemaakt"
    ],
    "geluid": [
     "hout",
     "tik",
     "bel",
     "veeg",
     "digitaal",
     "ruis",
     "muziek"
    ],
    "afwerking": [
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#95c2db",
    "#ece3d3",
    "#82b433",
    "#794716",
    "#72a4c4",
    "#483a0e"
   ],
   "helderheid": 0.61,
   "lettertypen": [],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/voxel.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/voxel.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "white-model",
   "naam": "White Model",
   "dim": "3d",
   "familie": "Schema's met diepte",
   "look": "Een presentatiemaquette van een architect: alles is mat wit karton en schuim op een witte plaat, en één felle accentkleur is bewaard voor wat uitgelegd wordt.",
   "beweging": "In het model beweegt niets. Alleen de accentkleur beweegt: hij reist langs dunne leidingen door het model en zet elk onderdeel aan, met een genummerd label bij elke halte.",
   "goed": "Hoe iets door een systeem stroomt: energie, water, geld, gegevens, mensen. Bouw het systeem wit en laat de kleur de route in de goede volgorde afleggen.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "camera",
     "licht"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "totaal3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "geluid": [
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#dad6d1",
    "#a4a7ae",
    "#f2f1f2",
    "#eeb4a2",
    "#f3733e",
    "#79787b"
   ],
   "helderheid": 0.78,
   "lettertypen": [
    "IBM Plex Mono",
    "Inter"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "veel dezelfde voorwerpen tegelijk",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen",
    "veren"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/white-model.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/white-model.jpg",
   "grondig": true,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "atlas",
   "slug": "x-ray",
   "naam": "X-Ray",
   "dim": "3d",
   "familie": "Filter over 3D",
   "look": "Een röntgenfoto waar je omheen kunt bewegen: het voorwerp wordt gloeiende film op een donker bed, het helderst waar je door het meeste materiaal kijkt, met één warm accent.",
   "beweging": "Het voorwerp begint massief; een scanvlak veegt erlangs, de snede gloeit op en alles erachter wordt doorzichtig. Daarna lichten de binnendelen één voor één op.",
   "goed": "Wat ergens in zit en hoe het werkt: anatomie, machines, producten, gebouwen. Tot drie binnendelen, elk om de beurt belicht en benoemd.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "licht",
     "rij"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3"
    ],
    "nadruk": [
     "kleur",
     "licht"
    ],
    "goedvoor": [
     "opbouw"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed",
     "glans"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "geluid": [
     "klap",
     "hout",
     "tik",
     "bel",
     "veeg",
     "brom"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "diepte",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#020307",
    "#2f4150",
    "#cbb5b4",
    "#8e96a6",
    "#c28e75",
    "#545d69"
   ],
   "helderheid": 0.3,
   "lettertypen": [
    "IBM Plex Mono",
    "Space Grotesk"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "scherpe 2D-laag voor bijschriften",
    "getekende texturen"
   ],
   "video": "../lab/code-animatie/atlas3d/build/klein/x-ray.mp4",
   "beeld": "../lab/code-animatie/atlas3d/build/klein/x-ray.jpg",
   "grondig": false,
   "duur": 8,
   "tijd": 7.2,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-caption-news",
   "naam": "Caption News",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Echte beelden, foto's en brondocumenten in één warme kleurcorrectie, met enorme ondertitels in wit en één kernwoord op een geel blok.",
   "beweging": "Harde knippen op de maat; tekst ploft er in brokken op, kaarten schieten van rechts binnen en een korte inzoom wijst de schuldige aan.",
   "uitleg": "Leest zonder geluid: elke beeldwissel brengt één nieuw feit, eerst het gevoel in beeld, dan het getal op een kaart en daarna de gemarkeerde regel in de bron.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "strak",
     "smal"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc",
     "blad"
    ],
    "nadruk": [
     "kleur",
     "flits"
    ],
    "afwerking": [
     "korrel"
    ],
    "geluid": [
     "klap",
     "tik",
     "veeg",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "verhaal"
    ],
    "sfeer": [
     "luid"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#151612",
    "#716d5e",
    "#bdb9a8",
    "#9b9787",
    "#3e362e",
    "#dbd8c6"
   ],
   "helderheid": 0.24,
   "lettertypen": [],
   "gereedschap": [
    "tellers die naar hun waarde rollen",
    "markeerstift over het brondocument",
    "bronlabel bij elk getal"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/caption-news.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/caption-news.jpg",
   "grondig": false,
   "duur": 59.52,
   "tijd": 29.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-newsreel",
   "naam": "1920s Newsreel",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Zilvergrijze archieffilm in een afgerond beeldvenster op zwart, met krassen, stof en flikkering, en art-deco-titels in glanzend zilver.",
   "beweging": "Kranten draaien de lens in en slaan neer, irissen en wissers sluiten verhalen af en een bevroren beeld schokt op de clou.",
   "uitleg": "Eén verhaal per plek met een opgewekte omroeper: kranten, kaarten en documenten worden gefilmd en onderstreept, en de band stopt dood voor de pointe.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "sier",
     "smal"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "camera",
     "schud"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "slijtage",
     "wiebel"
    ],
    "geluid": [
     "muziek",
     "ruis",
     "klap",
     "papier"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#020202",
    "#35322b",
    "#68645b",
    "#cdc7b8",
    "#a9a498"
   ],
   "helderheid": 0.24,
   "lettertypen": [
    "Limelight",
    "Noto Serif SC",
    "Oswald",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "filmlook met beeldwiebel en flikkering",
    "draaiende krant",
    "plaatkaartjes met plaats en datum"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/newsreel.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/newsreel.jpg",
   "grondig": false,
   "duur": 54.58,
   "tijd": 27.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-countdown",
   "naam": "Live Countdown Split-screen",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Echte beelden van één gebeurtenis in harde rechthoekige cellen op bijna zwart, met een grote klok en alleen oranje als accent.",
   "beweging": "De klok tikt elke seconde, cellen openen vanaf hun linkerrand en het scherm splitst steeds verder tot alles op nul samensmelt tot één beeld.",
   "uitleg": "Vertelt in echte tijd naar een bekend nulpunt: het aantal cellen is de spanningsboog en elke indelingswissel valt op een gesproken moment.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "smal",
     "mono",
     "strak"
    ],
    "opkomst": [
     "schuif",
     "vouw"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "kleur",
     "flits"
    ],
    "afwerking": [
     "korrel",
     "vignet"
    ],
    "geluid": [
     "tik",
     "brom",
     "muziek",
     "klap"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "drama"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0a0f11",
    "#5a5f61",
    "#31312d",
    "#837a72",
    "#e6ded8",
    "#b0a79b"
   ],
   "helderheid": 0.27,
   "lettertypen": [
    "Barlow Condensed",
    "Barlow",
    "Noto Sans SC",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "aftellende klok in vaste cijfervakken",
    "gesplitst scherm dat meegroeit",
    "live transcript als ondertitel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/countdown.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/countdown.jpg",
   "grondig": false,
   "duur": 59.52,
   "tijd": 29.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-city-symphony",
   "naam": "City Symphony",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Echte stadsbeelden in een warme filmkopie-look met zwarte balken, waarin versneld verkeer en wolken lichtstrepen worden, en natriumoranje als enige accent.",
   "beweging": "Tijd wordt gebogen: versnellen tot strepen, één ding vertraagd tot bijna stil, knippen die dichter worden met de muziek en een harde knip naar zwart.",
   "uitleg": "Zonder verteller: de muziek is het script, een paar grote getallen geven de maat van de plek en één citaat sluit af.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "strak"
    ],
    "opkomst": [
     "camera",
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "blad",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed",
     "beweging"
    ],
    "geluid": [
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#928c86",
    "#090a0c",
    "#5b5856",
    "#b9a69d",
    "#33302e",
    "#d4d0c9"
   ],
   "helderheid": 0.35,
   "lettertypen": [
    "Michroma",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "frame-blending tot lichtstrepen",
    "raster van gesplitste beelden",
    "knippen op de maat uit één tijdlijn"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/city-symphony.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/city-symphony.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-visual-investigation",
   "naam": "Visual Investigation",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Een koude onderzoekstafel in grijs en zwart: beelden, foto's, documenten en kaarten als bewijsstukken, met rood voor de beslissende regel.",
   "beweging": "Stukken knippen erin met een korte witte flits, cirkels en lijnen worden getekend en een speelkop loopt met de klok mee; de camera zelf staat stil.",
   "uitleg": "Laat twee of meer onafhankelijke bronnen op hetzelfde moment uitkomen, één bevinding per indeling, met onzekerheid zichtbaar getekend.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "strak",
     "mono",
     "schreef"
    ],
    "opkomst": [
     "licht",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "blad",
     "vast"
    ],
    "nadruk": [
     "ring",
     "kleur"
    ],
    "afwerking": [
     "korrel"
    ],
    "geluid": [
     "tik",
     "papier",
     "ruis",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "drama"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0b0d0e",
    "#e1e1e1",
    "#7f7f80",
    "#a5a5a5",
    "#48494a"
   ],
   "helderheid": 0.21,
   "lettertypen": [
    "Noto Sans SC",
    "IBM Plex Mono",
    "Source Serif 4",
    "Noto Serif SC"
   ],
   "gereedschap": [
    "één gedeelde klok over alle bronnen",
    "stopwatch over de beslissende seconden",
    "gemarkeerde regel in een gescand document"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/visual-investigation.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/visual-investigation.jpg",
   "grondig": false,
   "duur": 60.01,
   "tijd": 30,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-kino-montage",
   "naam": "Constructivist Montage",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Archiefbeeld en foto's gedrukt als één affiche in inkt op papier, met rood als enige kleur in schuine banden, blokken en cirkels.",
   "beweging": "Schuine banden slaan in beeld, uitgeknipte figuren stapelen zich op en het tempo verdubbelt op een machinale maat.",
   "uitleg": "Het betoog komt uit de montage: twee beelden samen maken een idee, getallen worden balken en tellers, documenten krijgen een rode markering.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "smal"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc"
    ],
    "nadruk": [
     "kleur",
     "ring"
    ],
    "afwerking": [
     "korrel",
     "vezel"
    ],
    "geluid": [
     "klap",
     "muziek",
     "papier",
     "veeg"
    ],
    "goedvoor": [
     "cijfers",
     "verhaal"
    ],
    "sfeer": [
     "luid"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#e9dfc8",
    "#1d1b17",
    "#676258",
    "#d76e5d",
    "#bbac9b",
    "#48413a"
   ],
   "helderheid": 0.55,
   "lettertypen": [
    "Noto Sans SC",
    "Oswald",
    "Space Mono"
   ],
   "gereedschap": [
    "mensen uitgeknipt uit foto's met witte rand",
    "alles in één tweetonige drukcorrectie",
    "tekst op schuine banden"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/kino-montage.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/kino-montage.jpg",
   "grondig": false,
   "duur": 60,
   "tijd": 30,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-telestrator",
   "naam": "Sports Telestrator",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Echte wedstrijdbeelden waarop gekleurde stiftlijnen worden gezet: geel voor wie we volgen, cyaan voor de tegenstander en rood voor de lege ruimte.",
   "beweging": "Eerst op volle snelheid, dan terugspoelen, bevriezen met een witte flits en een kleine inzoom, lijnen trekken en weer verder spelen.",
   "uitleg": "Neemt één actie stap voor stap uit elkaar: elke bevroren stop geeft één bevinding met een ring, een pijl en één label.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "strak",
     "smal"
    ],
    "opkomst": [
     "teken",
     "licht"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc",
     "blad"
    ],
    "nadruk": [
     "ring",
     "flits",
     "licht"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "gloed"
    ],
    "geluid": [
     "tik",
     "veeg",
     "muziek",
     "klap"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "luid"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0b1411",
    "#557a11",
    "#374425",
    "#737c50",
    "#adb85a",
    "#799929"
   ],
   "helderheid": 0.23,
   "lettertypen": [
    "Noto Sans SC",
    "Barlow Condensed",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "ringen onder de voeten in perspectief",
    "spotlicht dat de rest donker maakt",
    "stopwatch op bronbeelden"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/telestrator.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/telestrator.jpg",
   "grondig": false,
   "duur": 54.4,
   "tijd": 27.2,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-news-package",
   "naam": "Broadcast News Package",
   "dim": "2d",
   "familie": "Montage en documentaire",
   "look": "Een strak nieuwsbulletin in bijna zwart met citroengeel: een zender-tag, een balk onderin die blijft staan en grafieken van vaste bouwstenen.",
   "beweging": "Elke halve tel gebeurt er iets: tekst klapt om, tellers lopen op, stempels slaan neer en wissers in geel schuiven het volgende verhaal binnen.",
   "uitleg": "Volgt de vaste orde van een bulletin, met per scherm één feit: wat, hoe groot, wie het raakt en dan het oordeel met een stempel.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "letter": [
     "strak",
     "smal",
     "mono"
    ],
    "opkomst": [
     "schuif",
     "druk",
     "vouw"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc",
     "blad"
    ],
    "nadruk": [
     "stempel",
     "kleur"
    ],
    "afwerking": [
     "schoon"
    ],
    "geluid": [
     "muziek",
     "klap",
     "tik",
     "veeg"
    ],
    "goedvoor": [
     "cijfers",
     "verhaal"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#131518",
    "#494527",
    "#f7f5ed",
    "#c7be8f",
    "#958e67"
   ],
   "helderheid": 0.22,
   "lettertypen": [
    "Noto Sans SC",
    "Barlow Condensed",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "omklappende tekstbalk",
    "agenda die wordt afgevinkt",
    "stempel als oordeel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/news-package.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/news-package.jpg",
   "grondig": false,
   "duur": 53.5,
   "tijd": 26.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-crayon-book",
   "naam": "Crayon Picture Book",
   "dim": "2d",
   "familie": "Schilderen en illustratie",
   "look": "Een prentenboekpagina in waskrijt op warm gebroken wit papier met grove tand, een doos van een tiental kleuren en hooguit één waterverf.",
   "beweging": "Lijnen en arceringen worden live getekend en trillen zacht op twaalf beelden per seconde, terwijl de camera vloeiend over de pagina glijdt.",
   "uitleg": "Vertelt als een kinderboek op één grote pagina: tekeningen wisselen per pose op de tel en een waterverfwas onthult wat het krijt verborg.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "afwerking": [
     "vezel",
     "wiebel",
     "vignet"
    ],
    "geluid": [
     "lijn",
     "muziek",
     "bel",
     "papier"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#bfb9ae",
    "#474c6f",
    "#caa04e",
    "#e3dfd3",
    "#dfc06b",
    "#82464a"
   ],
   "helderheid": 0.62,
   "lettertypen": [
    "Patrick Hand",
    "Gaegu"
   ],
   "gereedschap": [
    "was die alleen op de toppen van het papier hecht",
    "wasafstoting onder waterverf",
    "arcering die over de lijn schiet"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/crayon-book.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/crayon-book.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-watercolor",
   "naam": "Watercolor Brush",
   "dim": "2d",
   "familie": "Schilderen en illustratie",
   "look": "Een dagboekpagina op warm vezelig papier, met doorschijnende penseelstreken die donkerder worden waar ze elkaar kruisen, en handgeschreven notities ernaast.",
   "beweging": "Alles schildert zichzelf streek voor streek in, eerst de structuur en dan het detail; mist wist en de camera glijdt langs één doorlopend vel.",
   "uitleg": "Als een veldboek: een geschilderd onderwerp met een pennenlijn naar een geschreven label, een gemeten waarde en een rustige titel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "veeg"
    ],
    "letter": [
     "schreef",
     "hand",
     "mono"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "geen"
    ],
    "afwerking": [
     "vezel",
     "vignet",
     "korrel"
    ],
    "geluid": [
     "lijn",
     "muziek",
     "papier"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#c1b090",
    "#e9e2d4"
   ],
   "helderheid": 0.83,
   "lettertypen": [
    "Cormorant Garamond",
    "Caveat",
    "IBM Plex Mono",
    "Noto Serif SC"
   ],
   "gereedschap": [
    "penseelstreken met droge randen",
    "was in drie lagen met donkere rand",
    "papierkleurige mist als gum"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/watercolor.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/watercolor.jpg",
   "grondig": false,
   "duur": 113.6,
   "tijd": 56.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-impasto",
   "naam": "Impasto Oil Painting",
   "dim": "2d",
   "familie": "Schilderen en illustratie",
   "look": "Dikke olieverf met het paletmes: grote platte vlakken met scherpe randen en zichtbare richels in strijklicht, warm licht tegen koele schaduw.",
   "beweging": "Alleen wat het verhaal beweegt beweegt, vloeiend en zonder te koken; titels worden met het mes ingezet en weer weggekrabd.",
   "uitleg": "Vertelt met kleur als gebeurtenis: een grijze wereld met één gekleurde uitzondering, of een wereld die van grijs naar kleur wordt overgeschilderd.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "veeg"
    ],
    "letter": [
     "schreef"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "glans",
     "korrel"
    ],
    "geluid": [
     "veeg",
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#9a9da2",
    "#66686e",
    "#333439",
    "#963a49",
    "#ccc8b0"
   ],
   "helderheid": 0.4,
   "lettertypen": [
    "Cormorant"
   ],
   "gereedschap": [
    "messtreken met richel en lip",
    "strijklicht over de verf",
    "grijze en gekleurde versie per streek"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/impasto.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/impasto.jpg",
   "grondig": false,
   "duur": 39.67,
   "tijd": 19.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-urban-sketch",
   "naam": "Urban Sketch · Pen & Wash",
   "dim": "2d",
   "familie": "Schilderen en illustratie",
   "look": "Een schetsboekpagina ter plekke: dunne sepia fineliner die wiebelt en doorschiet, met losse waterverf die net naast de lijn valt.",
   "beweging": "Figuren trillen op twaalf beelden per seconde, kleur bloeit vanuit een punt open en de camera volgt een onderwerp met lichte vertraging.",
   "uitleg": "Reportagetekening: eerst de lijn, dan de kleur, die ook achterwege kan blijven tot één voorwerp kleur krijgt, met handgeschreven datum en plaats.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "vezel",
     "wiebel",
     "register"
    ],
    "geluid": [
     "lijn",
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#babb7c",
    "#f0ead8",
    "#cdcdb3",
    "#8b935c"
   ],
   "helderheid": 0.78,
   "lettertypen": [
    "Reenie Beanie",
    "Caveat"
   ],
   "gereedschap": [
    "was die verschoven naast de lijn valt",
    "kleur die via een natte rand aankomt",
    "lijnen die doorschieten en openblijven"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/urban-sketch.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/urban-sketch.jpg",
   "grondig": false,
   "duur": 33.43,
   "tijd": 16.7,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-colored-pencil",
   "naam": "Colored-Pencil Science Illustration",
   "dim": "3d",
   "familie": "Schilderen en illustratie",
   "look": "Een echte 3D-doorsnede van landschap en bodem, elk beeld opnieuw getekend in vier lagen kleurpotlood op getand crèmepapier met een wiebelende grafietlijn.",
   "beweging": "Oppervlakken worden streek voor streek ingekleurd, groeiende dingen komen van hun basis naar buiten en de camera zakt als een kraan door de lagen.",
   "goed": "Doorsneden en wat verborgen ligt: bodemlagen, holen, wortels en leidingen, met een getekende loep die inzoomt op één detail.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "in3",
     "vlucht"
    ],
    "nadruk": [
     "camera",
     "ring"
    ],
    "afwerking": [
     "vezel",
     "wiebel",
     "filter"
    ],
    "geluid": [
     "lijn",
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "opbouw",
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#84664d",
    "#c09067",
    "#deb289",
    "#f1e6d4"
   ],
   "helderheid": 0.6,
   "lettertypen": [
    "LXGW WenKai",
    "Klee One"
   ],
   "gereedschap": [
    "tekenfilter over een 3D-scène",
    "vier potloodlagen per oppervlak",
    "getekende loep"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/colored-pencil.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/colored-pencil.jpg",
   "grondig": false,
   "duur": 50.79,
   "tijd": 25.4,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-one-line",
   "naam": "One-line Drawing",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Eén doorlopende inktlijn op warm wit papier, zonder vlakken of schaduw, met hooguit één accentkleur die één keer terugkomt.",
   "beweging": "De pen gaat nooit van het papier: scènes knippen niet maar vervormen in elkaar, en de camera volgt de penpunt met een kleine vertraging.",
   "uitleg": "Vertelt in één gebaar: de lijn tekent wereld en figuur tegelijk, en elke vervorming van de lijn is de grap of de overgang.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "vezel",
     "vignet"
    ],
    "geluid": [
     "lijn",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "stroom"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f3f0e5",
    "#9e948a"
   ],
   "helderheid": 0.9,
   "lettertypen": [
    "Caveat",
    "Sacramento"
   ],
   "gereedschap": [
    "lijndikte uit pensnelheid",
    "de hele film als één puntenreeks",
    "schaduw van de pen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/one-line.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/one-line.jpg",
   "grondig": false,
   "duur": 47.5,
   "tijd": 23.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-whiteboard",
   "naam": "Whiteboard Explainer",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Eén glanzend whiteboard met spookresten van oude lessen, drie stiftkleuren met een vaste betekenis en handschrift dat echt wordt geschreven.",
   "beweging": "Stiften zweven zonder hand en schrijven traag-snel-traag, magneten vallen en schuiven, en de camera reist over het bord van idee naar idee.",
   "uitleg": "Het bord is een kaart: elk idee heeft zijn eigen plek, één zin is één tekening, en een woord verschijnt precies als de verteller het zegt.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "val"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "glans",
     "slijtage"
    ],
    "geluid": [
     "lijn",
     "tik",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f1f0ed",
    "#c1bbbc",
    "#8f8989"
   ],
   "helderheid": 0.92,
   "lettertypen": [
    "EMS Tech",
    "Architects Daughter"
   ],
   "gereedschap": [
    "zwevende stift met schaduw",
    "gum die terugspoelt",
    "magneten die schuiven"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/whiteboard.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/whiteboard.jpg",
   "grondig": false,
   "duur": 111.02,
   "tijd": 55.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-chalkboard",
   "naam": "Chalkboard",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Een vers gewist schoolbord in diep inktgroen met houten lijst, wit krijt voor de structuur en één accentkrijt voor het onderdeel dat telt.",
   "beweging": "Krijt schrijft zichzelf in de juiste streekvolgorde met druk op begin en hoeken; panelen schuiven en de camera beweegt recht voor het bord.",
   "uitleg": "Leert zoals een leraar: opschrijven wat mensen denken, met één veeg wissen en het onderdeel dat telt in de accentkleur volgen.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "beweging"
    ],
    "geluid": [
     "lijn",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#12241c",
    "#62482e",
    "#919285"
   ],
   "helderheid": 0.16,
   "lettertypen": [
    "EMS"
   ],
   "gereedschap": [
    "streekvolgorde per teken",
    "schuivende bordpanelen",
    "krijtkorrel uit de bordstructuur"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/chalkboard.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/chalkboard.jpg",
   "grondig": false,
   "duur": 49.26,
   "tijd": 24.6,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-sketchnote",
   "naam": "Sketchnote",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Eén pagina visuele aantekeningen op warm wit stippenpapier: zwarte fineliner, een grijze stift voor volume en één gele stift voor wat telt.",
   "beweging": "Alles wordt op pentempo getekend: eerst de omtrek, dan de stift, dan de woorden; alleen de lijn trilt en de camera glijdt over de pagina.",
   "uitleg": "De film is een affiche dat wordt gemaakt: banners, kaders, genummerde stappen en dikke pijlen, met geel alleen voor het ene belangrijke punt.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "vezel",
     "wiebel"
    ],
    "geluid": [
     "lijn",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#fbfaf7",
    "#cfcdca",
    "#a09685",
    "#5e5850",
    "#e6bf6a",
    "#272422"
   ],
   "helderheid": 0.9,
   "lettertypen": [
    "Kalam",
    "Patrick Hand"
   ],
   "gereedschap": [
    "stift in schuine halen die bij overlap donkerder worden",
    "stippenraster dat meeschaalt",
    "letters met kleine kanteling"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/sketchnote.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/sketchnote.jpg",
   "grondig": false,
   "duur": 51.01,
   "tijd": 25.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-stick-explainer",
   "naam": "Stick-figure Explainer",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Eenvoudige stokpoppetjes in één lijndikte op warm papier, zonder gezicht, met één warme rood-oranje accentkleur.",
   "beweging": "Figuren veren uit de grond op, bewegen op zachte veren met naijlende onderarmen, en een puls loopt langs de grondlijn of door vastgehouden handen.",
   "uitleg": "De mensen zijn het schema: wie verandert, wie reageert en wie verbonden is, met één grote uitspraak of getal en een bronregel ernaast.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "strak"
    ],
    "opkomst": [
     "val",
     "vloei"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "schoon"
    ],
    "geluid": [
     "bel",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "stroom"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f3f1e9",
    "#bcb9b3",
    "#eacac0",
    "#8a7b75"
   ],
   "helderheid": 0.93,
   "lettertypen": [
    "Jost"
   ],
   "gereedschap": [
    "handen die één doorlopende lijn worden",
    "veren per gewricht",
    "puls door een rij mensen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/stick-explainer.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/stick-explainer.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-ipad-sketch",
   "naam": "Tablet Sketch Explainer",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Een crème tekencanvas op een tablet: korrelige potloodlijnen eerst, daarna platte kleurblokken die verschoven en niet helemaal gevuld onder de lijn liggen.",
   "beweging": "Een stylus rijdt mee met elk streepje; de camera is twee vingers op het glas die pannen, knijpen en een paar graden draaien.",
   "uitleg": "Tekent en legt uit op één pagina die volloopt: koraal voor pijlen en het getal dat telt, mosterd als markering onder het kernwoord.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "vezel",
     "register"
    ],
    "geluid": [
     "lijn",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ebe4d3",
    "#a99276"
   ],
   "helderheid": 0.88,
   "lettertypen": [
    "Caveat"
   ],
   "gereedschap": [
    "potloodlijn door de papiertand gefilterd",
    "kleur verschoven onder de lijn",
    "zwevende stylus zonder hand"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/ipad-sketch.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/ipad-sketch.jpg",
   "grondig": false,
   "duur": 51.01,
   "tijd": 25.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-marker-paper",
   "naam": "Marker on Paper",
   "dim": "2d",
   "familie": "Schets en bord (uitleg)",
   "look": "Een vel mat wit papier met één dikke zwarte stift, blauw voor wat gegeven is en rood voor wat gezocht wordt.",
   "beweging": "Tekeningen trillen op twee, streken gaan in één veeg, en een nieuw vel wordt afgescheurd of je duikt door een cijfer het volgende vel in.",
   "uitleg": "Lost een vraag per vel op zoals een wiskundeleraar: de vraag linksboven, zwart bouwt, blauw geeft, en rood is altijd de laatste streek.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad",
     "truc"
    ],
    "nadruk": [
     "kleur",
     "ring"
    ],
    "afwerking": [
     "wiebel"
    ],
    "geluid": [
     "lijn",
     "papier",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#faf9f6",
    "#c0b6be",
    "#7d6974"
   ],
   "helderheid": 0.95,
   "lettertypen": [
    "Kalam",
    "LXGW Marker Gothic"
   ],
   "gereedschap": [
    "inkt die bij kruisingen donkerder wordt",
    "letters langs hun middenlijn geschreven",
    "vel dat wordt afgescheurd"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/marker-paper.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/marker-paper.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-ink-wash",
   "naam": "Chinese Ink Wash",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Inktschildering op warm rijstpapier in vijf grijstonen, met veel lege ruimte en één vermiljoen zegel als enige kleur.",
   "beweging": "Streken verschijnen in tekenvolgorde en vloeien uit in het papier; figuren stappen op twaalf beelden per seconde en de camera glijdt langs de rol.",
   "uitleg": "Leeg papier is ruimte en één streek is een berg, een golf of een gebaar; titels staan in kolommen met een getekend zegel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "veeg"
    ],
    "letter": [
     "schreef",
     "sier"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "stempel"
    ],
    "afwerking": [
     "vezel",
     "korrel",
     "vignet"
    ],
    "geluid": [
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#8d877d",
    "#ece3d0",
    "#443f38",
    "#bbb4a7"
   ],
   "helderheid": 0.8,
   "lettertypen": [
    "Cormorant Garamond"
   ],
   "gereedschap": [
    "inkt die in het rijstpapier uitloopt",
    "penseel met droge haren",
    "zegel door code getekend"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/ink-wash.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/ink-wash.jpg",
   "grondig": false,
   "duur": 48,
   "tijd": 24,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-shadow-puppet",
   "naam": "Shadow Puppetry",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Doorschijnende gekleurde poppen van huid, uitgesneden als kant, tegen een katoenen scherm met warm olielamplicht van achteren.",
   "beweging": "Poppen glijden mee met de stok, trillen licht in de hand, benen en kwastjes zwaaien na, en titels worden tegen het scherm gedrukt en weer weggetild.",
   "uitleg": "Vertelt als schimmenspel: kleur komt door het licht, figuren spelen in profiel en een verteller zet het verhaal op een bordje.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "letter": [
     "schreef",
     "gemaakt"
    ],
    "opkomst": [
     "schuif",
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vast",
     "plaat"
    ],
    "nadruk": [
     "licht"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "zacht"
    ],
    "geluid": [
     "klap",
     "hout",
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ffffff",
    "#eadaca",
    "#452913",
    "#d5b87f",
    "#fbed9e",
    "#987a4d"
   ],
   "helderheid": 0.75,
   "lettertypen": [
    "Cormorant Garamond"
   ],
   "gereedschap": [
    "licht door gekleurde huid",
    "flakkerende lamp",
    "slingerende ledematen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/shadow-puppet.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/shadow-puppet.jpg",
   "grondig": false,
   "duur": 54.4,
   "tijd": 27.2,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-ukiyoe",
   "naam": "Ukiyo-e",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Een houtsnedeprent op warm washipapier: vlakke kleurblokken iets uit register, een zwarte sleutellijn, verlopen luchten en een rood zegel.",
   "beweging": "De prent staat stil op één of twee kleine bewegingen na; elk kleurblok wordt erin gedrukt met een schuine wrijfveeg en de camera rolt als een handrol.",
   "uitleg": "Elk beeld is een complete prent met een cartouche als titel; één vast onderwerp komt in steeds andere gezichten terug.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "schreef",
     "sier"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat",
     "blad"
    ],
    "nadruk": [
     "stempel"
    ],
    "afwerking": [
     "vezel",
     "register",
     "slijtage",
     "korrel"
    ],
    "geluid": [
     "muziek",
     "hout",
     "eigen"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "klassiek"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e0d4b3",
    "#9ea3a0",
    "#4e5454",
    "#9a8368"
   ],
   "helderheid": 0.7,
   "lettertypen": [
    "Shippori Mincho",
    "Yuji Syuku"
   ],
   "gereedschap": [
    "houtnerf en wrijfstrepen per kleurblok",
    "kleurblokken iets uit register",
    "verloop in de lucht"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/ukiyoe.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/ukiyoe.jpg",
   "grondig": false,
   "duur": 44.01,
   "tijd": 22,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-papercut-red",
   "naam": "Red Paper-cut",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Rode knipsels met scharnieren op papieren ondergronden, waarin het knippen zelf de tekening is en de gaten het licht doorlaten.",
   "beweging": "Figuren poseren in stappen van twaalf per seconde met een korte overschot, terwijl camera, vlammen en vliegende stukjes vloeiend bewegen.",
   "uitleg": "Vertelt met gelaagd knipwerk: diepte door papiertinten die een stap verschillen, en goudfolie bewaard voor één laat moment.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "knip"
    ],
    "letter": [
     "schreef",
     "gemaakt"
    ],
    "opkomst": [
     "val",
     "vouw"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "licht"
    ],
    "afwerking": [
     "laagschaduw",
     "vezel"
    ],
    "geluid": [
     "papier",
     "muziek",
     "eigen"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#e35347",
    "#5d0f22",
    "#434470",
    "#6870a6",
    "#c8b196",
    "#0c1127"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Fraunces"
   ],
   "gereedschap": [
    "knipranden met licht en donker randje",
    "rozetten met vouwsymmetrie",
    "tegenlicht als bijzonder moment"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/papercut-red.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/papercut-red.jpg",
   "grondig": false,
   "duur": 49,
   "tijd": 24.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-paper-lantern",
   "naam": "Paper-cut Lightbox",
   "dim": "3d",
   "familie": "Ambachten",
   "look": "Een lichtbak van zes tot negen lagen gesneden karton in een ondiepe doos, warm licht van achteren dat door het papier gloeit en zachte schaduwen tussen de lagen.",
   "beweging": "Lagen schuiven, draaien om een punt of groeien langs één as; het licht gaat laag voor laag aan en de camera maakt korte bewegingen en verlegt de scherpte.",
   "goed": "Sfeervolle verhalen over plekken en reizen, met verlichte ramen en voertuigen; een nieuwe kleurladder betekent een nieuwe plek.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "letter": [
     "schreef",
     "sier",
     "gemaakt"
    ],
    "opkomst": [
     "licht",
     "schuif"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "in3",
     "vast"
    ],
    "nadruk": [
     "licht"
    ],
    "afwerking": [
     "gloed",
     "diepte",
     "laagschaduw",
     "vezel"
    ],
    "geluid": [
     "papier",
     "bel",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "tegen"
    ],
    "oppervlak": [
     "mat",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000000",
    "#16244a",
    "#6b6670"
   ],
   "helderheid": 0.09,
   "lettertypen": [
    "Ma Shan Zheng",
    "Noto Serif SC",
    "Cormorant"
   ],
   "gereedschap": [
    "licht door papier (shader)",
    "schaduw van elke laag op de volgende",
    "tekst als gesneden strook"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/paper-lantern.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/paper-lantern.jpg",
   "grondig": false,
   "duur": 51.01,
   "tijd": 25.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-stained-glass",
   "naam": "Stained Glass",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Een glas-in-loodraam in een donkere stenen zaal: stukjes gekleurd glas in donker lood met bruin beschilderde gezichten, die alleen gloeien waar de zon erachter staat en een zachte kleurvlek op de stenen vloer werpen.",
   "beweging": "Figuren bewegen stuk voor stuk in stapjes terwijl een band zonlicht over het raam schuift; glas barst, schuift langs het lood naar een nieuw beeld en de camera volgt het licht.",
   "uitleg": "Het licht is de klok: alleen het verlichte paneel leeft, dus de camera loopt paneel voor paneel langs de stappen, en het raam zelf kan als schema dienen met lancetten als kolommen en een roosvenster als wijzerplaat.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "licht",
     "camera"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "vast",
     "truc"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "goedvoor": [
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "bel",
     "muziek",
     "tik",
     "eigen"
    ],
    "afwerking": [
     "gloed",
     "slijtage",
     "zacht",
     "korrel"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#140c09",
    "#532a15",
    "#595663",
    "#a3592b",
    "#807c6b",
    "#bc8145"
   ],
   "helderheid": 0.21,
   "lettertypen": [
    "IM Fell English",
    "Cinzel"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "licht dat door glas valt en kleur op de vloer werpt",
    "figuren uit losse glasstukken"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/stained-glass.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/stained-glass.jpg",
   "grondig": false,
   "duur": 56.51,
   "tijd": 28.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-gilded-illumination",
   "naam": "Gilded Illumination",
   "dim": "2d",
   "familie": "Ambachten",
   "look": "Eén verluchte miniatuur vult het hele beeld: vlakke minerale pigmenten in diep ultramarijn, vermiljoen en verdigris binnen stevige inktlijnen, witte stipjes en echt bladgoud in vierkantjes.",
   "beweging": "Vormen ploppen veerkrachtig op en worden laag voor laag geschilderd, een licht in het beeld laat het goud vierkant voor vierkant oplichten en de camera zoomt door één geschilderde wereld.",
   "uitleg": "Eén figuur verschijnt meerdere keren in hetzelfde schilderij als stations van een tocht, de camera reist ertussen en trekt aan het eind terug tot het hele werk; nadruk komt doordat goud oplicht.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "teken",
     "licht",
     "val"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "sier",
     "schreef"
    ],
    "geluid": [
     "bel",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "glans",
     "korrel"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#3b3627",
    "#212e71",
    "#0f164a",
    "#737687",
    "#7f5f40",
    "#bba98e"
   ],
   "helderheid": 0.26,
   "lettertypen": [
    "Uncial Antiqua",
    "Grenze Gotisch",
    "IM Fell English",
    "Noto Serif SC"
   ],
   "gereedschap": [
    "bladgoud in vierkantjes dat alleen glanst als er licht over gaat",
    "witte stipjes en randstreken op vlakke verf",
    "spreukband als vaste ondertitel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/gilded-illumination.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/gilded-illumination.jpg",
   "grondig": false,
   "duur": 46.81,
   "tijd": 23.4,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-risograph",
   "naam": "Risograph Print",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Gedrukt op een stencilmachine: twee of drie doorzichtige steunkleuren over warm gebroken wit papier, die over elkaar nieuwe kleuren maken, met rasterpunten, korrel en platen die nooit precies passen.",
   "beweging": "Figuren bewegen op twee beeldjes per tekening, de camera glijdt vloeiend mee; titels rollen erin als een drukwals en bij een accent schiet de kleurplaat even uit register.",
   "uitleg": "Een klein figuurtje in een grote wereld, gevolgd in brede zijwaartse rijders; uitleg zit in silhouetten en kleurvlakken, en de volle overdruk van alle platen is bewaard voor het sleutelmoment.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "druk",
     "schuif"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "vast"
    ],
    "nadruk": [
     "schud",
     "kleur"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "smal",
     "strak"
    ],
    "geluid": [
     "papier",
     "klap",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "register",
     "raster",
     "korrel",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#96af1d",
    "#c9d9cd",
    "#cac71e",
    "#f4ecc0",
    "#468f94",
    "#efe280"
   ],
   "helderheid": 0.72,
   "lettertypen": [
    "Bricolage Grotesque",
    "Jost"
   ],
   "gereedschap": [
    "doorzichtige inkten die over elkaar drukken",
    "drukplaten die verspringen",
    "rasterpunten per plaat onder een eigen hoek"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/risograph.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/risograph.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-halftone-dossier",
   "naam": "Halftone Dossier",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een retro dossier op crèmekleurig archiefpapier: overgedrukte rasterpunten in een paar vlakke inkten, enorme zware koppen met verschoven schaduw, stempels en figuren met dikke omtrek.",
   "beweging": "Alles komt met overschot omhoog of plopt uit het niets, letters vallen er een voor een in, stempels slaan neer met schok en flits, en een raster van groeiende stippen wist naar de volgende kaart.",
   "uitleg": "Het verhaal wordt als dossier voorgelezen, één bewijsstuk per kaart: een kop, een bewijsstuk en een ondertitelbalk met het sleutelwoord in accentkleur, afgesloten met een stempel als oordeel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "val",
     "druk"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vast",
     "truc",
     "blad"
    ],
    "nadruk": [
     "stempel",
     "flits",
     "schud"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers",
     "verhaal"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "schreef",
     "rond",
     "mono",
     "hand"
    ],
    "geluid": [
     "klap",
     "tik",
     "papier",
     "muziek"
    ],
    "afwerking": [
     "raster",
     "register",
     "vezel",
     "slijtage"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#222c54",
    "#d0cbc6",
    "#e4a958",
    "#26439b",
    "#0d1229",
    "#a0a3b5"
   ],
   "helderheid": 0.53,
   "lettertypen": [
    "Noto Serif SC",
    "Bagel Fat One",
    "ZCOOL KuaiLe",
    "JetBrains Mono"
   ],
   "gereedschap": [
    "dossierkaarten met zaaknummers en stempels",
    "rasterpunten waarvan de grootte de schaduw maakt",
    "overgang met groeiende stippen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/halftone-dossier.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/halftone-dossier.jpg",
   "grondig": false,
   "duur": 30.02,
   "tijd": 15,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-woodcut",
   "naam": "Woodcut Print",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een houtsnede: zwarte inkt op geribd papier binnen een papieren marge, licht bestaat alleen waar het mes het hout heeft weggesneden, met hooguit één kleur voor het ding dat brandt.",
   "beweging": "Het beeld snijdt zichzelf, grove gutsen eerst en fijne lijnen daarna; figuren bewegen op twee beeldjes met een korte uithaal, en een vel wordt van het blok getrokken als overgang.",
   "uitleg": "Als een woordloze prentroman, één afgedrukte plaat per moment, met het bijschrift in de marge eronder; de ene kleur verschijnt alleen op het onderwerp dat ertoe doet.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "teken",
     "druk"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "blad",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "hout",
     "klap",
     "papier",
     "muziek"
    ],
    "afwerking": [
     "vezel",
     "register",
     "slijtage",
     "korrel"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#555250",
    "#181716",
    "#eee8d7",
    "#987a6c",
    "#d1c9be",
    "#bea092"
   ],
   "helderheid": 0.4,
   "lettertypen": [
    "IM Fell English",
    "IM Fell English SC"
   ],
   "gereedschap": [
    "beeld dat zichzelf uitsnijdt, grof eerst en fijn daarna",
    "overgang waarbij een vel van het blok wordt getrokken",
    "één kleurplaat alleen in de uitgesneden delen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/woodcut.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/woodcut.jpg",
   "grondig": false,
   "duur": 58.52,
   "tijd": 29.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-engraving",
   "naam": "Copperplate Engraving",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een kopergravure: zwarte lijnen die aanzwellen en spits uitlopen op papier, toon alleen uit arcering, met klassieke kapitalen en achteraf een doorzichtige waterverf in aardetinten.",
   "beweging": "De afbeelding wordt in snijvolgorde opgebouwd, eerst omtrek, dan arcering en kruisarcering; ronde vergrotingen vliegen in een boog op hun plek en kleur bloeit met een natte rand uit.",
   "uitleg": "De camera is een loep over één vel: hij volgt de lijn, duwt naar een onderdeel met een genummerd rondje en leest labels op volgorde, en kleur die binnenkomt is een gebeurtenis.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vast",
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "goedvoor": [
     "opbouw",
     "uitleg"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "schreef",
     "hand"
    ],
    "geluid": [
     "lijn",
     "papier",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "vezel",
     "korrel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ddcfac",
    "#9d8e73",
    "#6e604a"
   ],
   "helderheid": 0.76,
   "lettertypen": [
    "Bodoni Moda",
    "Pinyon Script"
   ],
   "gereedschap": [
    "lijnen die aanzwellen en spits uitlopen",
    "waterverf achteraf met natte rand",
    "vergrote details in rondjes"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/engraving.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/engraving.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-silkscreen-poster",
   "naam": "Silkscreen Travel Poster",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een zeefdruk-reisaffiche: dekkende, scherp begrensde vlakke inkten op crèmepapier, lucht in getrapte kleurbanden in plaats van verloop en dunne papierwitte randjes waar het register verschuift.",
   "beweging": "Elke kleur wordt in één rechte, gelijkmatige haal met de rakel gedrukt, op de tel; het raam klapt omhoog en een brede rakel inkt dezelfde affiche opnieuw in een ander palet.",
   "uitleg": "Informatie verschijnt zoals de affiche gemaakt wordt, één laag per tel: decor, dan de kop in de lucht en als laatste de informatieband met feiten; de accentkleur is voor het belangrijkste getal.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "plaat",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "titel",
     "cijfers",
     "product"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "smal",
     "strak"
    ],
    "geluid": [
     "ruis",
     "klap",
     "tik",
     "muziek"
    ],
    "afwerking": [
     "register",
     "vezel",
     "slijtage",
     "glans"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#2c333d",
    "#9f5982",
    "#eee1c6",
    "#6e7893",
    "#d9a67b",
    "#cd5c53"
   ],
   "helderheid": 0.44,
   "lettertypen": [
    "Big Shoulders Display",
    "League Gothic",
    "Outfit"
   ],
   "gereedschap": [
    "kleurbanden in trappen in plaats van verloop",
    "rakel die inkt over het gaas trekt",
    "dezelfde affiche opnieuw inkten in een nieuw palet"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/silkscreen-poster.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/silkscreen-poster.jpg",
   "grondig": false,
   "duur": 50.01,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-printed-long-take",
   "naam": "Scratchboard Long Take",
   "dim": "3d",
   "familie": "Druk en prent",
   "look": "Een driedimensionale wereld als krasprent: warme inkt en papier met één rood en soms wat geel, waarin bergen, lucht, water en sneeuw allemaal uit gesneden lijnen bestaan, in minstens drie lagen diepte.",
   "beweging": "Eén doorlopende camerabeweging glijdt laag over water of sneeuw en door poorten heen, met lang aanlopende bochten; dieren wisselen tussen een paar vaste poses en het papier flikkert zacht.",
   "goed": "Een plek of reis vertellen in één ononderbroken shot, waarbij de camera een klein rood onderwerp volgt en woorden als borden of zegels in de wereld zelf staan.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hand"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht",
     "rij3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "verhaal",
     "stroom"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "schreef"
    ],
    "geluid": [
     "muziek",
     "eigen",
     "klap",
     "papier"
    ],
    "afwerking": [
     "vezel",
     "slijtage",
     "vignet",
     "korrel"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#15171a",
    "#e4ddc6",
    "#4e4c49",
    "#9f9a8c",
    "#756e65"
   ],
   "helderheid": 0.39,
   "lettertypen": [
    "Noto Serif SC"
   ],
   "gereedschap": [
    "eigen materiaal of filter (shader)",
    "bomen als duizenden platte bordjes",
    "tekst als uitgesneden plaat in de wereld"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/printed-long-take.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/printed-long-take.jpg",
   "grondig": false,
   "duur": 60.01,
   "tijd": 30,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-pop-art",
   "naam": "Pop Art",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een zestiger-jaren zeefdrukaffiche: rood, geel en blauw met zwarte omtreklijnen op papier, middentonen als rasterpunten die vast op het vel liggen, en platen die net niet passen.",
   "beweging": "Prenten worden gestempeld of plaat voor plaat gedrukt met een plof, kaarten draaien om en de camera trekt in één lange beweging van muntgrote punten terug naar een muur vol kopieën.",
   "uitleg": "Herhaling is betekenis: dezelfde prent in rijen naast elkaar, en één tegel die van kleur wisselt vertelt het verschil; een stem vertelt, labels en koppen worden erin gedrukt.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "druk"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vlucht",
     "truc"
    ],
    "nadruk": [
     "kleur",
     "stempel"
    ],
    "goedvoor": [
     "product",
     "titel",
     "cijfers"
    ],
    "sfeer": [
     "luid"
    ],
    "letter": [
     "smal",
     "strak"
    ],
    "geluid": [
     "klap",
     "papier",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "raster",
     "register",
     "korrel"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#f2c21a",
    "#ebe2cf",
    "#4b2223",
    "#95501a",
    "#878640",
    "#1f5263"
   ],
   "helderheid": 0.51,
   "lettertypen": [
    "Anton",
    "Archivo Black",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "rasterpunten vast op het papier die groeien als de camera nadert",
    "muur van dezelfde prent met kleine verschillen",
    "kaart die omdraait naar een nieuwe prent"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/pop-art.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/pop-art.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-vintage-collage",
   "naam": "Vintage Engraving Collage",
   "dim": "2d",
   "familie": "Druk en prent",
   "look": "Een tijdschriftcollage op een papieren tafel: uitgeknipte oude gravures, postzegels en foto's met een witte rand over gescheurde vellen vlakke kleur in oker, petrol en mosterd.",
   "beweging": "Stukjes schuiven met een kleine overschot binnen, vallen en stuiteren, draaien op een pin of keren om, in stapjes van twee beeldjes, terwijl de camera vloeiend over de tafel beweegt.",
   "uitleg": "Papieren poppetjes spelen het verhaal na, cijfers worden als gravure met aanzwellende lijnen getekend en sleutelwoorden komen als losse uitgeknipte letters of getypte strookjes.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "foto"
    ],
    "opkomst": [
     "schuif",
     "val",
     "vouw"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "schreef",
     "mono"
    ],
    "geluid": [
     "papier",
     "klap",
     "tik",
     "muziek"
    ],
    "afwerking": [
     "laagschaduw",
     "vezel",
     "slijtage"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#2e7972",
    "#d4c8ad",
    "#ac5837",
    "#32291f",
    "#b47c60",
    "#f9efd9"
   ],
   "helderheid": 0.72,
   "lettertypen": [
    "IM FELL English",
    "Courier Prime",
    "Noto Serif SC"
   ],
   "gereedschap": [
    "uitgeknipte gravures met witte rand",
    "grafieken als gravure met aanzwellende lijnen",
    "losse uitgeknipte letters als losgeldbrief"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/vintage-collage.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/vintage-collage.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-swiss-motion",
   "naam": "Swiss Motion Graphics",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Zwitserse typografie in beweging: vlak papier, zwarte letters en balken op een strak raster, lichtgrijs en één verzadigde signaalkleur, met reusachtige cijfers naast piepkleine noten.",
   "beweging": "Alles klikt precies op het raster en landt op de tel zonder te veren; woorden komen omhoog uit een masker, lijnen groeien en alleen de ene uitzondering beweegt vrij.",
   "uitleg": "Een regel wordt als systeem getoond op een vast kader of per kolom verschoven, oorzaak links en gevolg rechts; het ene element in de signaalkleur is de hoofdpersoon.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "schuif",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "blad"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers",
     "titel"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "papier",
     "muziek"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#eae9e6",
    "#111111",
    "#cecdca",
    "#aaa6a5",
    "#e10612",
    "#5f5050"
   ],
   "helderheid": 0.85,
   "lettertypen": [
    "Archivo",
    "Inter",
    "Schibsted Grotesk",
    "Instrument Sans"
   ],
   "gereedschap": [
    "alles klikt op een raster",
    "één uitzondering die vrij beweegt",
    "woorden die uit een masker omhoog komen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/swiss-motion.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/swiss-motion.jpg",
   "grondig": false,
   "duur": 44,
   "tijd": 22,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-spy-titles",
   "naam": "60s Spy Title Sequence",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Een titelreeks uit de jaren zestig in geknipt papier: vier dekkende inkten, één vlakke grondkleur per scène, silhouetten in profiel en credits die het decor vormen.",
   "beweging": "Figuren bewegen als poppetjes op twee beeldjes, credits schuiven langs rasterlijnen en stoppen dood op de tel, en bij een koperstoot bevriest het hele beeld even in stilte.",
   "uitleg": "Eén achtervolging langs een paar plekken, zijwaarts gevolgd, met harde wissels op de muziek; de hete kleur markeert de held en het gevaar, en aan het eind valt de titel in elkaar.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "schuif",
     "val"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "muziek",
     "papier",
     "klap",
     "ruis"
    ],
    "afwerking": [
     "laagschaduw",
     "vezel"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#1c1916",
    "#c63921",
    "#d79f2a",
    "#e5dbbf",
    "#874426",
    "#5f2b1d"
   ],
   "helderheid": 0.32,
   "lettertypen": [
    "League Spartan"
   ],
   "gereedschap": [
    "silhouetten in profiel",
    "credits als decor en gebouwen",
    "beeld dat bevriest op een koperstoot"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/spy-titles.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/spy-titles.jpg",
   "grondig": false,
   "duur": 44.07,
   "tijd": 22,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-art-deco",
   "naam": "Art Deco",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Een affiche uit de jaren dertig in beweging: gouden lijnen op warm zwart lak, ivoor voor licht en letters, gespoten volumes met harde randen en alles rond één middenas.",
   "beweging": "Alles vouwt symmetrisch open vanuit het midden, gouden lijnen groeien mee met de muziek, lampjes springen één voor één aan en deuren en wijzers bewegen als machines.",
   "uitleg": "Getallen dragen het verhaal via wijzerplaten, klokken en medaillons; een doorsnede van een gebouw toont stappen per verdieping en de ene accentkleur volgt de hoofdpersoon.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "teken",
     "licht",
     "vouw"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "goedvoor": [
     "titel",
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "klassiek"
    ],
    "letter": [
     "sier",
     "strak"
    ],
    "geluid": [
     "muziek",
     "klap",
     "tik",
     "bel"
    ],
    "afwerking": [
     "gloed",
     "glans",
     "korrel"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0d0a07",
    "#342f24",
    "#8c6f55",
    "#ddc09f",
    "#694030",
    "#aa947b"
   ],
   "helderheid": 0.15,
   "lettertypen": [
    "Limelight",
    "Poiret One",
    "Josefin Sans",
    "Italiana"
   ],
   "gereedschap": [
    "lampjes die één voor één aanspringen",
    "gouden lijn die meegroeit met de muziek",
    "alles klapt open vanuit het midden"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/art-deco.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/art-deco.jpg",
   "grondig": false,
   "duur": 58.38,
   "tijd": 29.2,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-pictogram-motion",
   "naam": "Pictogram Motion",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Een omroepachtige huisstijl: een raster van schijven en halve schijven in vijf tinten van één kleur, geometrische pictogrammen uit afgeronde staven en zeer grote zware schreefloze titels.",
   "beweging": "Alles staat op de tel: rijen van het patroon schuiven zijwaarts, pictogrammen schuiven in banden in register, titels komen omhoog uit een masker en wissels gaan via schuivende rijen.",
   "uitleg": "Een catalogus van kaarten, één per item, met een voortgangsbalk en snelle reeksen voor deelpunten, of een verhaal met één pictogram als held.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "rij"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "geen"
    ],
    "goedvoor": [
     "cijfers",
     "stappen",
     "titel"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "geluid": [
     "muziek",
     "tik",
     "klap",
     "eigen"
    ],
    "afwerking": [
     "korrel",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#1f2737",
    "#72b1d7",
    "#c04832",
    "#c5e1ec",
    "#7097ae",
    "#acbb9d"
   ],
   "helderheid": 0.43,
   "lettertypen": [
    "Inter Tight",
    "DM Mono"
   ],
   "gereedschap": [
    "rasterpatroon waarvan hele rijen opzij schuiven",
    "pictogrammen uit staven, schijven en capsules",
    "voortgangsbalk met streepjes"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/pictogram-motion.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/pictogram-motion.jpg",
   "grondig": false,
   "duur": 50.01,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-bauhaus-shapes",
   "naam": "Bauhaus Shapes",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Cirkels, vierkanten, driehoeken, bogen en rechte lijnen in dekkende kleur op licht mat papier, met een dun hulpraster en weinig, grote letters.",
   "beweging": "Hulplijnen trekken eerst uit, vormen glijden over het raster en klikken vast met een kleine overschot, ballen rollen echt en lijnen trekken zich daarna weer in.",
   "uitleg": "Vormen zijn hoeveelheden: oppervlak is de waarde en elke vorm houdt één rol, en de uitleg loopt van punt naar lijn naar vlak.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "val",
     "teken"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "hout",
     "klap",
     "bel",
     "muziek"
    ],
    "afwerking": [
     "korrel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f8f7f4",
    "#2239c9",
    "#f3e57c",
    "#d2d7cd",
    "#7f99ad"
   ],
   "helderheid": 0.82,
   "lettertypen": [
    "Jost",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "oppervlak van een vorm is de hoeveelheid",
    "hulplijnen die eerst tekenen en daarna intrekken",
    "bal die echt rolt langs een cycloïde"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/bauhaus-shapes.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/bauhaus-shapes.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-flat-space-explainer",
   "naam": "Scale Zoom Explainer",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Vlakke, dekkende vormen op diep nachtblauw, elk met één schaduwtint en harde ringen als gloed, met een klein rond figuurtje met een lens als oog als gids.",
   "beweging": "De camera zoomt doorlopend door ordes van grootte, de gids kijkt en vuurt een stippellijn af naar de volgende stop, en alles beweegt met aanloop, overschot en terugvering.",
   "uitleg": "De gids wijst met een gele ring de volgende stop aan, de camera duikt erin en een schaalbalk in de hoek houdt de grootte bij; elk scherm geeft één naam en één getal.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "schuif",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "ring",
     "kleur"
    ],
    "goedvoor": [
     "uitleg",
     "opbouw"
    ],
    "sfeer": [
     "speels"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "muziek",
     "brom",
     "tik",
     "bel"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#1d2153",
    "#3fd8ae",
    "#3c416e",
    "#506ac9",
    "#a16c79",
    "#98b9a6"
   ],
   "helderheid": 0.21,
   "lettertypen": [
    "Jost",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "doorlopende zoom over ordes van grootte",
    "gids met een lens als oog",
    "gloed als twee harde ringen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/flat-space-explainer.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/flat-space-explainer.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-text-flash-cuts",
   "naam": "Text Flash Cuts ✦",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Avant-garde anime: schermvullende zware schreeftitels, symbolische architectuur uit vlakke vormen en figuren als silhouet of extreme close-up, alles in rood, zwart en wit.",
   "beweging": "De montage is de animatie: titelkaarten flitsen twee tot negen beeldjes in met een kleine schok, shots worden korter op de tel en figuren springen per stap dichterbij.",
   "uitleg": "Woorden en flitsende kaarten zetten de zinnen in het beeld en de camera duwt in lange gangen en trappen; spanning komt uit snijden, stilte en stilstand.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "letter"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "truc",
     "vast"
    ],
    "nadruk": [
     "schud",
     "kleur"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "schreef",
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "muziek",
     "eigen"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0a0a0c",
    "#d3172a",
    "#d8d4cb",
    "#4e2b31",
    "#8b8483"
   ],
   "helderheid": 0.17,
   "lettertypen": [
    "Noto Serif SC",
    "Noto Sans SC",
    "Cormorant Garamond"
   ],
   "gereedschap": [
    "titelkaarten van twee tot negen beeldjes",
    "rood en zwart die even van plaats wisselen",
    "symbolische architectuur uit vlakke vormen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/text-flash-cuts.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/text-flash-cuts.jpg",
   "grondig": false,
   "duur": 46.2,
   "tijd": 23.1,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-silhouette-rhythm",
   "naam": "Silhouette Rhythm",
   "dim": "2d",
   "familie": "Grafisch en letter",
   "look": "Pure zwarte silhouetten tegen een verzadigde zonsondergang van goud via magenta naar violet, met het water als tweede doek voor weerspiegelingen en druppels.",
   "beweging": "Poses springen op elke tel met een kleine overschot en blijven staan; op de sleuteltel bevriest alles behalve de lucht en de zon, terwijl de camera soms rond het bevroren moment draait.",
   "uitleg": "De zakkende zon is de klok van het verhaal, elke figuur heeft een eigen tik en woorden landen één per tel op het water.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vast",
     "plaat",
     "truc"
    ],
    "nadruk": [
     "licht",
     "camera"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "letter": [
     "smal"
    ],
    "geluid": [
     "muziek",
     "hout",
     "eigen"
    ],
    "afwerking": [
     "gloed",
     "beweging"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#421827",
    "#7d2e3b",
    "#a63b56",
    "#ef5c51",
    "#faa768",
    "#fdda86"
   ],
   "helderheid": 0.37,
   "lettertypen": [
    "Anton",
    "Barlow Condensed",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "alles bevriest op de sleuteltel behalve de lucht",
    "weerspiegeling en rimpels in het water",
    "voeten die op de grond blijven staan"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/silhouette-rhythm.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/silhouette-rhythm.jpg",
   "grondig": false,
   "duur": 49,
   "tijd": 24.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-blueprint",
   "naam": "Blueprint",
   "dim": "2d",
   "familie": "Lijntekeningen",
   "look": "Een technische tekening op blauwdrukpapier: witte lijnen op ongelijk Pruisisch blauw met hartlijnen, arcering, maatlijnen, genummerde ballonnen en een titelblok, één rode stempel als enige andere kleur.",
   "beweging": "Lijnen worden in tekenvolgorde getekend met een gloeiende punt, onderdelen schuiven uit elkaar en klikken terug, en tandwielen verspringen tand voor tand.",
   "uitleg": "Het ontwerp is de hoofdpersoon: de camera leest het vel als een tekening, volgt de krachtlijn langs ketting of buis, en notities en een stempel in het titelblok geven het oordeel.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat",
     "vast"
    ],
    "nadruk": [
     "stempel"
    ],
    "goedvoor": [
     "opbouw",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "hand",
     "strak"
    ],
    "geluid": [
     "lijn",
     "papier",
     "tik",
     "muziek"
    ],
    "afwerking": [
     "vezel",
     "gloed",
     "slijtage"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#1d3d78",
    "#526c9b",
    "#738ab3"
   ],
   "helderheid": 0.25,
   "lettertypen": [
    "Architects Daughter",
    "B612",
    "Allura"
   ],
   "gereedschap": [
    "tekenvolgorde van hartlijn tot maatvoering",
    "opengewerkte tekening met genummerde ballonnen",
    "tandwielen die tand voor tand verspringen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/blueprint.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/blueprint.jpg",
   "grondig": false,
   "duur": 46.67,
   "tijd": 23.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-iso-infographic",
   "naam": "Isometric Infographic",
   "dim": "2d",
   "familie": "Lijntekeningen",
   "look": "Een isometrisch diorama op een zwevende plaat: vlakke blokken met drie tinten per zijde op een lichte ondergrond, dunne inktlabels en getallen opgebouwd uit icoontjes.",
   "beweging": "Er beweegt niets zonder een lijn ervoor: een route wordt eerst getekend, een buitenwand schuift weg voor een doorsnede en icoontjes ploppen één per tel met een kleine veer.",
   "uitleg": "Een systeem in één beeld: de camera volgt een route langs stations, duikt door doorsneden naar binnen, en alleen het onderwerp houdt kleur terwijl de rest grijs wordt.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "vlak"
    ],
    "opkomst": [
     "teken",
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "stroom",
     "opbouw",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "muziek",
     "eigen",
     "tik"
    ],
    "afwerking": [
     "schoon"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#a78a62",
    "#5a9bcb",
    "#c7c8aa",
    "#f2e6d0",
    "#d4b27c",
    "#c25a4f"
   ],
   "helderheid": 0.63,
   "lettertypen": [
    "Jost"
   ],
   "gereedschap": [
    "isometrisch diorama op een zwevende plaat",
    "opengewerkte doorsnede met arcering",
    "getallen opgebouwd uit icoontjes"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/iso-infographic.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/iso-infographic.jpg",
   "grondig": false,
   "duur": 58.79,
   "tijd": 29.4,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-teardown",
   "naam": "Exploded Teardown",
   "dim": "3d",
   "familie": "Lijntekeningen",
   "look": "Een echt product uit zijn eigen technische bestanden, belicht als een studiofoto op donkere neutrale grond: lagen die zweven met nette tussenruimte, en dunne labels en maatlijnen aan de onderdelen.",
   "beweging": "De lagen tillen een voor een op langs één as met zachte aanloop en lange uitloop, de camera draait eromheen en duikt ertussen, en alles sluit weer met een echte mechanische klik.",
   "goed": "Laten zien hoe een product in elkaar zit, met echte maten en aantallen aan elk onderdeel en een close-up van het deel dat ertoe doet.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "schuif",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3",
     "in3"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "goedvoor": [
     "opbouw",
     "product"
    ],
    "sfeer": [
     "tech"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "geluid": [
     "tik",
     "klap",
     "veeg",
     "muziek"
    ],
    "afwerking": [
     "diepte",
     "vignet"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glans",
     "mat"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#191b1d",
    "#40523c",
    "#827b73",
    "#dbd2c1",
    "#a49d90"
   ],
   "helderheid": 0.19,
   "lettertypen": [
    "Noto Sans SC",
    "JetBrains Mono",
    "Inter"
   ],
   "gereedschap": [
    "echte productbestanden als bron",
    "maatlijnen in perspectief",
    "lagen die langs één as uit elkaar gaan"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/teardown.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/teardown.jpg",
   "grondig": false,
   "duur": 38.75,
   "tijd": 19.4,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-hardcore-info",
   "naam": "Line-Art Cutaway",
   "dim": "3d",
   "familie": "Lijntekeningen",
   "look": "Een 3D-model live omgezet in een zwarte technische lijntekening op warm wit papier met een licht raster, lijnen in drie diktes, wat grijs voor volume en één felle accentkleur.",
   "beweging": "Het object draait, valt laag voor laag uit elkaar, wordt opengesneden en ingevlogen, terwijl de accentkleur gestaag langs een pad stroomt en labels van links naar rechts verschijnen.",
   "goed": "Uitleggen hoe iets van binnen werkt en welk pad een stroom of signaal aflegt, met labels en maten die aan de onderdelen vastzitten.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3",
     "in3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "opbouw",
     "stroom"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "geluid": [
     "tik",
     "veeg",
     "klap",
     "muziek"
    ],
    "afwerking": [
     "schoon"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f6f5f0",
    "#947c72",
    "#babab6",
    "#dad7d2"
   ],
   "helderheid": 0.93,
   "lettertypen": [
    "IBM Plex Sans",
    "IBM Plex Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "3D-model live omgezet in lijntekening",
    "doorsnede met arcering",
    "accentkleur die door een pad stroomt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/hardcore-info.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/hardcore-info.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-precise-mechanism",
   "naam": "Color-Coded Mechanism",
   "dim": "3d",
   "familie": "Lijntekeningen",
   "look": "Een echt mechaniek in 3D gekleurd als een anatomieplaat: gebroken wit, één vlakke kleur per deelsysteem met omtreklijnen in een donkerder tint van de eigen kleur, en één rood-oranje accent.",
   "beweging": "Het mechaniek loopt op ware verhoudingen en snelheid met vertraging waar nodig, onderdelen verschijnen door kleuren, snijden of optillen en de camera draait, snijdt en volgt de kracht.",
   "goed": "Uitleggen hoe een machine werkt: welke delen bij welk systeem horen, hoe de kracht loopt en welke verhoudingen gelden.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "opkomst": [
     "camera",
     "vloei"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "boog3",
     "in3",
     "totaal3"
    ],
    "nadruk": [
     "kleur"
    ],
    "goedvoor": [
     "opbouw",
     "stroom"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "geluid": [
     "tik",
     "klap",
     "brom",
     "muziek"
    ],
    "afwerking": [
     "schoon"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f3f1e9",
    "#939ac1",
    "#6d9b8d",
    "#c39d4a",
    "#c8c9c4",
    "#a2666a"
   ],
   "helderheid": 0.83,
   "lettertypen": [
    "Inter",
    "IBM Plex Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "kleur per deelsysteem zoals een anatomieplaat",
    "tandwielen die met echte verhoudingen draaien",
    "doorsnede met gearceerde snijvlakken"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/precise-mechanism.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/precise-mechanism.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-instruction-manual",
   "naam": "Instruction Manual Art",
   "dim": "2d",
   "familie": "Lijntekeningen",
   "look": "Een gedrukte montagehandleiding: één vel gebroken wit papier met zwarte lijntekeningen in zuiver isometrisch, vlakke witte onderdelen, gezichtsloze mensen en het nieuwe onderdeel in signaalgeel.",
   "beweging": "Eerst verschijnt de pijl, dan volgt het onderdeel langs een stippellijn en komt tot rust; de camera schuift over het vel naar de volgende stap en draait nooit.",
   "uitleg": "De tekens van de handleiding leggen uit: stapnummers, onderdelenvakjes met aantallen, pijlen, vergrootglazen en een goed/fout-vak, terwijl de stem de rest zegt.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "omtrek"
    ],
    "opkomst": [
     "teken",
     "schuif"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "stempel"
    ],
    "goedvoor": [
     "stappen"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "letter": [
     "strak"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "muziek"
    ],
    "afwerking": [
     "vezel"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f4f2ea",
    "#d4d1cb",
    "#aaa69a",
    "#938b75",
    "#5a5751"
   ],
   "helderheid": 0.91,
   "lettertypen": [
    "Inter",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "isometrisch vanuit één vaste hoek",
    "geel voor het nieuwe onderdeel per stap",
    "goed/fout-vak met vinkje en kruis"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/instruction-manual.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/instruction-manual.jpg",
   "grondig": false,
   "duur": 50.6,
   "tijd": 25.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-pen-plotter",
   "naam": "Pen Plotter",
   "dim": "3d",
   "familie": "Lijntekeningen",
   "look": "Een penplotter op een bureau onder één warme lamp tekent op crèmekleurig papier met een paar inkten, de machine met portaal, penhouder en pennenrek in beeld.",
   "beweging": "De pen beweegt op echte machinesnelheid met optrekken, afremmen en penwissels, de tijd springt vooruit op de tel en de camera blijft vloeiend over het bureau bewegen.",
   "goed": "Een kaart, grafiek of vergelijking die streek voor streek ontstaat, zodat de tekenvolgorde de volgorde van het argument is.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "rij3",
     "totaal3"
    ],
    "nadruk": [
     "ring",
     "kleur"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "letter": [
     "gemaakt",
     "strak"
    ],
    "geluid": [
     "lijn",
     "brom",
     "tik",
     "muziek"
    ],
    "afwerking": [
     "diepte",
     "vezel"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat",
     "glans"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#080503",
    "#c3a484",
    "#6f5647",
    "#9b7d64",
    "#dac2a4",
    "#4e3a2e"
   ],
   "helderheid": 0.59,
   "lettertypen": [],
   "gereedschap": [
    "echte plotterbeweging met optillen en penwissel",
    "tijdsprong tussen stukken op de tel",
    "toon uit arcering"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/pen-plotter.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/pen-plotter.jpg",
   "grondig": false,
   "duur": 49.92,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-assembly-line-diagram",
   "naam": "Assembly-Line Diagram",
   "dim": "2d",
   "familie": "Lijntekeningen",
   "look": "Een fabriek in doorsnede: een zalmroze silhouet op diepblauwe grond, verdeeld in kamers per verdieping, met schone inktomtrekken, vlakke steunkleuren en een lichte drukverschuiving op crème papier.",
   "beweging": "De lading rijdt met vaste snelheid over de band, elke machine springt aan zodra ze aankomt en borden zakken aan kettingen; de camera schuift, kantelt en zoomt alleen in het platte vlak.",
   "uitleg": "Een proces wordt een productielijn waar de camera één stuk lading volgt: elke kamer is één stap met een genummerd bord, buizen in een vaste kleur zijn de legenda en aan het eind trekt de camera terug tot de hele lijn oplicht.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "smal",
     "strak"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "flits"
    ],
    "afwerking": [
     "register",
     "vezel",
     "laagschaduw",
     "korrel"
    ],
    "geluid": [
     "muziek",
     "klap",
     "hout",
     "bel"
    ],
    "goedvoor": [
     "stappen",
     "stroom",
     "opbouw"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f1eee3",
    "#223257",
    "#bcbab2",
    "#af614d",
    "#e69c86",
    "#678783"
   ],
   "helderheid": 0.66,
   "lettertypen": [
    "Big Shoulders Display",
    "Archivo",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "lijndikte die meeschaalt met de camera",
    "buizen met een glansstreep",
    "vlakke verschoven schaduw"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/assembly-line-diagram.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/assembly-line-diagram.jpg",
   "grondig": false,
   "duur": 54.91,
   "tijd": 27.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-rubber-hose",
   "naam": "1930s Rubber Hose Cartoon",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Zwart-witte tekenfilm uit de jaren dertig in een 4:3-kader: alleen grijstinten, dikke inktomtrekken, figuren met slangenarmen, handschoenen en taartpuntogen, met filmschade eroverheen.",
   "beweging": "Alles leeft en deint op de maat van een jazzband, op tweeën getekend, met aanloop, stilstand en klap; de camera staat meestal stil als in een theater.",
   "uitleg": "Voorwerpen worden personages die een begrip spelen, gags landen op de muziek en een iris of harde knip op de tel brengt je naar de volgende scène.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "sier",
     "schreef"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "camera",
     "schud"
    ],
    "afwerking": [
     "korrel",
     "slijtage",
     "vignet"
    ],
    "geluid": [
     "muziek",
     "hout",
     "bel",
     "ruis"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#000000",
    "#a19f96",
    "#2f2d2a",
    "#595751",
    "#817e76",
    "#ceccc3"
   ],
   "helderheid": 0.36,
   "lettertypen": [
    "IM Fell English SC",
    "Shrikhand"
   ],
   "gereedschap": [
    "filmschade als aparte laag",
    "ademen op de maat met rek en kruk",
    "omtreklijn even dik bij elke zoom"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/rubber-hose.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/rubber-hose.jpg",
   "grondig": false,
   "duur": 50.01,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-cel-anime-80s",
   "naam": "80s Cel Anime",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Handgeschilderde anime uit de late jaren tachtig: vlakke cels met harde schaduw en lichtrand tegen geairbrushte achtergronden, neon in de nacht, afgespeeld als videoband op een beeldbuis.",
   "beweging": "Figuren bewegen op tweeën, mond en ogen in nog minder tekeningen, terwijl licht over stilstaande cels strijkt en de camera met lagen parallax langs geschilderde platen schuift.",
   "uitleg": "Vertelt als een anime-scène: een vaste hoofdpersoon met één accentkleur, stilstaande houdingen met bewegend licht, en flitsen en impactbeelden op het hoogtepunt.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "smal",
     "sier"
    ],
    "opkomst": [
     "licht",
     "schuif"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "truc"
    ],
    "nadruk": [
     "flits",
     "licht"
    ],
    "afwerking": [
     "beeldbuis",
     "gloed",
     "korrel",
     "zacht"
    ],
    "geluid": [
     "muziek",
     "ruis",
     "eigen"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#6b4b5f",
    "#1d0b28",
    "#40487e",
    "#ce898c",
    "#f0e9d1",
    "#965a80"
   ],
   "helderheid": 0.31,
   "lettertypen": [
    "Barlow Semi Condensed",
    "Dela Gothic One"
   ],
   "gereedschap": [
    "harde schaduw en lichtrand per cel",
    "lichtbanden over een stilstaand beeld",
    "videoband en beeldbuis als nabewerking"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/cel-anime-80s.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/cel-anime-80s.jpg",
   "grondig": false,
   "duur": 59.01,
   "tijd": 29.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-scifi-toon",
   "naam": "Sci-Fi Sitcom Toon",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Sciencefiction-tekenfilm voor volwassenen: dikke paarszwarte omtreklijnen die zachtjes koken, vlakke kleuren met een harde schaduwvorm en per wereld een eigen palet van drie tot vijf kleuren.",
   "beweging": "Personages op tweeën met veel stilstand en kleine reacties, rekken en ploffen bij het landen, en een gloeiend portaal dat met een draaiende veeg naar de volgende wereld wisselt.",
   "uitleg": "Een duo reageert op iets absurds: elk vreemd beeld krijgt een reactie-close-up en elke nieuwe wereld een eigen kleur, zodat je de sprong meteen ziet.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "rond",
     "mono"
    ],
    "opkomst": [
     "val",
     "licht"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc",
     "vast"
    ],
    "nadruk": [
     "schud",
     "camera"
    ],
    "afwerking": [
     "wiebel",
     "gloed"
    ],
    "geluid": [
     "muziek",
     "eigen",
     "brom"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#a7c4b2",
    "#304b41",
    "#ea3a49",
    "#ff91a9",
    "#78e27d",
    "#b72e80"
   ],
   "helderheid": 0.58,
   "lettertypen": [
    "Baloo 2",
    "VT323"
   ],
   "gereedschap": [
    "kokende omtreklijn",
    "mondbeweging uit het geluid",
    "draaiende portaalveeg"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/scifi-toon.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/scifi-toon.jpg",
   "grondig": false,
   "duur": 57.51,
   "tijd": 28.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-midcentury-toon",
   "naam": "Mid-century Cartoon",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Vlakke kleuren uit de jaren vijftig op warm papier: een gebroken inktlijn met de kleur er net naast gedrukt, kleurblokken als kamers, sterretjes en zonnestralen in zacht koraal, mosterd en turquoise.",
   "beweging": "Lichamen staan stil terwijl handen het werk doen, op tweeën; labels en medaillons ploppen met overschot in beeld en de camera duwt rustig of opent met een iris.",
   "uitleg": "Een meedoefilm in stappen: een stapkop per handeling, kaartjes met een ster naast het detail, en irissen en kleurblokvegen tussen de stappen.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "schreef",
     "sier",
     "strak"
    ],
    "opkomst": [
     "val",
     "schuif",
     "teken"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc",
     "blad"
    ],
    "nadruk": [
     "uitbarsting",
     "ring"
    ],
    "afwerking": [
     "register",
     "korrel",
     "laagschaduw",
     "wiebel"
    ],
    "geluid": [
     "muziek",
     "tik",
     "klap",
     "papier"
    ],
    "goedvoor": [
     "stappen",
     "uitleg",
     "product"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#a5ae60",
    "#698ba2",
    "#f0b5a9",
    "#b4c0b6",
    "#cc9c90",
    "#754c41"
   ],
   "helderheid": 0.65,
   "lettertypen": [
    "Oleo Script",
    "Alfa Slab One",
    "Jost"
   ],
   "gereedschap": [
    "kleur net naast de lijn gedrukt",
    "gebroken ademende inktlijn",
    "iris door een rond voorwerp"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/midcentury-toon.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/midcentury-toon.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-comic-history",
   "naam": "Comic History Cartoon ✦",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Een stripbladzijde op tafel met een gedrukte landkaart op crème papier; landen zijn papieren poppetjes met koperen splitpennen, in gedrukt blauw en grijs met één rood accent.",
   "beweging": "Poppetjes bewegen op tweeën met verende sprongen en slagen, stukjes papier worden geknipt en op de kaart geslagen, en de camera reist van paneel naar paneel.",
   "uitleg": "Geschiedenis als strip: een paneel per moment, wie land neemt plakt er een nieuw stuk papier op, en ballonnen bevatten alleen wat iemand zegt.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "knip"
    ],
    "letter": [
     "schreef",
     "rond"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "stempel",
     "schud"
    ],
    "afwerking": [
     "laagschaduw",
     "vezel"
    ],
    "geluid": [
     "papier",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#5e6773",
    "#d1a158",
    "#6d91cf",
    "#322c29",
    "#90afb4",
    "#af7d6e"
   ],
   "helderheid": 0.54,
   "lettertypen": [
    "IM FELL English SC",
    "Old Standard TT",
    "Lilita One"
   ],
   "gereedschap": [
    "onderdelen uit een beeldgenerator, uitgeknipt",
    "hoogte als afstand van de schaduw",
    "gescheurde papierranden"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/comic-history.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/comic-history.jpg",
   "grondig": false,
   "duur": 51.01,
   "tijd": 25.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-manga-panels",
   "naam": "Manga Panels ✦",
   "dim": "2d",
   "familie": "Tekenfilm",
   "look": "Een bewegende zwart-witte mangapagina op warm papier: scherpe inktlijnen met puntige uiteinden, rasterpunten als grijs en één rode steunkleur voor het hoofdonderwerp.",
   "beweging": "Panelen worden op de tel ingeïnkt en hun inhoud slaat erin, klankwoorden landen letter voor letter, snelheidslijnen koken en de camera glijdt over het papier door de goten.",
   "uitleg": "Het paneel is de knip: elke nieuwe houding is een nieuw paneel, rood hoort bij wat ertoe doet en een omgekeerd impactbeeld markeert de klap.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "smal",
     "schreef"
    ],
    "opkomst": [
     "val",
     "schuif"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "plaat",
     "vast"
    ],
    "nadruk": [
     "kleur",
     "schud",
     "flits"
    ],
    "afwerking": [
     "korrel",
     "raster",
     "wiebel"
    ],
    "geluid": [
     "lijn",
     "papier",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "product",
     "titel"
    ],
    "sfeer": [
     "luid"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#f1efe6",
    "#8c8985",
    "#3b3a3a",
    "#1e1d1d",
    "#c5c2be",
    "#595856"
   ],
   "helderheid": 0.45,
   "lettertypen": [
    "Dela Gothic One",
    "Noto Serif SC",
    "Noto Sans SC",
    "Barlow Condensed"
   ],
   "gereedschap": [
    "rasterpunten uit gegenereerde beelden",
    "klankwoorden die letter voor letter inslaan",
    "witte papierrand om uitbrekende figuren"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/manga-panels.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/manga-panels.jpg",
   "grondig": false,
   "duur": 48,
   "tijd": 24,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-pixel-rpg",
   "naam": "16-bit Pixel RPG",
   "dim": "2d",
   "familie": "Games",
   "look": "Een rollenspel van een spelcomputer uit de jaren negentig: 320 bij 180 pixels in een beperkt palet van zo'n 32 kleuren, met dithering, tekstvakken en menu's.",
   "beweging": "Poppetjes stappen in weinig beeldjes, vensters schuiven in hele pixels in beeld en scènes wisselen met mozaïek, een paletwissel of een draaiende werveling.",
   "uitleg": "Vertelt als een spel: het dialoogvenster is de ondertitel, menu's en opslagbestanden dragen de inhoud en minder kleuren betekent vroeger.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "letter": [
     "pixel"
    ],
    "opkomst": [
     "schuif",
     "rij"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "plaat",
     "truc",
     "vast"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "schoon"
    ],
    "geluid": [
     "digitaal",
     "muziek",
     "tik"
    ],
    "goedvoor": [
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#d4daa3",
    "#445638",
    "#2f5163",
    "#1d2031",
    "#8da777",
    "#e46e68"
   ],
   "helderheid": 0.37,
   "lettertypen": [],
   "gereedschap": [
    "palet via opzoektabel, kleurdiepte als tijd",
    "beschermde kleuren die elk effect overleven",
    "poppetjes uit een rig getekend"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/pixel-rpg.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/pixel-rpg.jpg",
   "grondig": false,
   "duur": 54.51,
   "tijd": 27.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-hd-2d",
   "naam": "2.5D Pixel Art",
   "dim": "3d",
   "familie": "Games",
   "look": "Pixelpoppetjes als kartonnen figuurtjes in een volledig 3D-diorama met mist, warme lampjes en echte schaduwen, van schuin boven gefilmd door een tilt-shiftlens.",
   "beweging": "Poppetjes stappen in vier beeldjes terwijl vlammen flakkeren en regen valt; alleen de camera glijdt traag en kijkt altijd naar beneden.",
   "goed": "Een sprookjesachtig verhaal in een speelgoedwereld: een klein figuur op een plek die door licht en mist wordt getekend, met hoofdstukkaarten en dialoogvensters.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "schreef"
    ],
    "opkomst": [
     "camera",
     "licht"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "boog3",
     "rij3",
     "totaal3"
    ],
    "nadruk": [
     "licht",
     "camera"
    ],
    "afwerking": [
     "diepte",
     "gloed",
     "vignet"
    ],
    "geluid": [
     "muziek",
     "bel",
     "eigen"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#090e1e",
    "#c6bba1",
    "#9e8f7a",
    "#5e5e64",
    "#71311a",
    "#fffff9"
   ],
   "helderheid": 0.29,
   "lettertypen": [
    "Cinzel",
    "Cormorant Garamond"
   ],
   "gereedschap": [
    "tilt-shift met echte scherptediepte",
    "texturen pixel voor pixel op vaste dichtheid",
    "veel dezelfde voorwerpen tegelijk"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/hd-2d.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/hd-2d.jpg",
   "grondig": false,
   "duur": 76.5,
   "tijd": 38.2,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-microgame",
   "naam": "Microgame Frenzy",
   "dim": "2d",
   "familie": "Games",
   "look": "Een feestspelshow: een felle thuisbasis met vlakke figuren met dikke omtrek voor een draaiende zonnestraal, en elk minispel in een heel andere techniek zoals krijt, risodruk, pixels of blauwdruk.",
   "beweging": "Kort en steeds sneller: een bevelwoord slaat in, een lont tikt op de maat, het spel duurt een paar tellen en mislukken wordt overdreven uitgespeeld.",
   "uitleg": "Elk onderdeel wordt een minispel van een paar seconden met één bevelwoord, het tempo loopt op en de herhaling maakt het verschil zichtbaar.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "rond"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "truc",
     "vast",
     "blad"
    ],
    "nadruk": [
     "uitbarsting",
     "stempel",
     "schud"
    ],
    "afwerking": [
     "filter",
     "register",
     "beeldbuis"
    ],
    "geluid": [
     "muziek",
     "klap",
     "eigen",
     "digitaal"
    ],
    "goedvoor": [
     "stappen",
     "cijfers"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0d0c22",
    "#ea8e84",
    "#55526a",
    "#2177ac",
    "#86a8b2",
    "#949071"
   ],
   "helderheid": 0.25,
   "lettertypen": [
    "Titan One",
    "Lilita One"
   ],
   "gereedschap": [
    "elk medium als eigen shaderlaag",
    "tijdbalk als lont op de maat",
    "held die in elk medium herkenbaar blijft"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/microgame.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/microgame.jpg",
   "grondig": false,
   "duur": 59.83,
   "tijd": 29.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-game-show",
   "naam": "Rhythm Game Show",
   "dim": "2d",
   "familie": "Games",
   "look": "Een ritmespelshow in vlak vector: speelgoedachtige mascottes met dikke inktomtrek en een harde verschoven schaduw op snoepkleurige strepen, stippen en zonnestralen.",
   "beweging": "Alles huppelt op de tel, valt uit de lucht precies op de maat en wiebelt na bij elke klap; het beeld geeft korte stoten en wisselt met harde knippen op de maat.",
   "uitleg": "Een quiz in ronden: kaartjes, banners en oordeelwoorden dragen de tekst, scores tellen op en vraag en antwoord gaan als roep en antwoord.",
   "antwoorden": {
    "ondergrond": [
     "k"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "rond"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "uitbarsting",
     "stempel"
    ],
    "afwerking": [
     "laagschaduw"
    ],
    "geluid": [
     "muziek",
     "tik",
     "klap",
     "bel"
    ],
    "goedvoor": [
     "cijfers",
     "titel"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#6b4fba",
    "#3cb7ae",
    "#d4f4e2",
    "#2e6f74",
    "#291f4b",
    "#8e5736"
   ],
   "helderheid": 0.54,
   "lettertypen": [
    "Fredoka",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "harde verschoven schaduw",
    "alles op een vast tempogrid",
    "beeldstoot op de tel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/game-show.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/game-show.jpg",
   "grondig": false,
   "duur": 148.8,
   "tijd": 74.4,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-ascii-crt",
   "naam": "CRT ASCII Terminal",
   "dim": "2d",
   "familie": "Film en band",
   "look": "Alles bestaat uit echte tekens op een raster van een codeletter, oplichtend in amber, groen of wit fosfor op een oude beeldbuis.",
   "beweging": "Tekens springen van cel naar cel bij typen, scrollen en tellen; alleen de rasterschaal als camera, de beeldbuis en deeltjes bij een gedaanteverwisseling bewegen vloeiend.",
   "uitleg": "Vertelt als terminaluitvoer: zinnen worden getypt, beelden ontstaan uit de dichtheid van tekens en de camera duwt in tot één teken zelf weer tekst bevat.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "raster"
    ],
    "letter": [
     "mono"
    ],
    "opkomst": [
     "teken",
     "rij"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "vlucht"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "beeldbuis",
     "gloed",
     "korrel"
    ],
    "geluid": [
     "tik",
     "digitaal",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#050403",
    "#423723"
   ],
   "helderheid": 0.04,
   "lettertypen": [
    "VT323"
   ],
   "gereedschap": [
    "beeld omgezet in tekens naar dichtheid",
    "beeldbuis als shaderlaag",
    "inzoomen tot in één teken"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/ascii-crt.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/ascii-crt.jpg",
   "grondig": false,
   "duur": 59.79,
   "tijd": 29.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-silent-film",
   "naam": "1920s Silent Film",
   "dim": "2d",
   "familie": "Film en band",
   "look": "Een stomme film in een bioscoopzaal: gravureachtige inktlijn met zilveren wassing in grijswaarden en een zweem sepia, in een flikkerend 4:3-beeld tussen fluwelen gordijnen.",
   "beweging": "Personages en camera op zestien beelden per seconde, uitgestreken spel met het lichaam en een camera die meestal stilstaat, met een iris in en uit; het beeld flikkert en wiebelt.",
   "uitleg": "Tussentitels in plaats van stemmen: een paar woorden op een zwarte kaart met sierrand, en het beeld vertelt de rest in wijde shots.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "ink"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "schreef",
     "sier"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "korrel",
     "slijtage",
     "vignet",
     "gloed"
    ],
    "geluid": [
     "muziek",
     "ruis"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#47413c",
    "#7f7973",
    "#dfdcd6",
    "#aba6a2",
    "#151513"
   ],
   "helderheid": 0.33,
   "lettertypen": [
    "Playfair Display SC",
    "Old Standard TT"
   ],
   "gereedschap": [
    "toonschildering omgezet in inktlijn",
    "filmprint met flikker en slijtage",
    "handgedraaide beeldsnelheid"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/silent-film.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/silent-film.jpg",
   "grondig": false,
   "duur": 54.21,
   "tijd": 27.1,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-backrooms",
   "naam": "Liminal Found Footage",
   "dim": "3d",
   "familie": "Film en band",
   "look": "Camcordertape uit eindeloze lege kantoorruimtes: mosterdgeel behang, vochtig tapijt en een systeemplafond vol tl-panelen, één ziekelijke kleur plus één signaalkleur, in 4:3 met videobandruis.",
   "beweging": "Eén doorlopende opname uit de hand die loopt en ademt, scherpte die zoekt en lampen die even uitvallen; knippen alleen waar de tape hapert.",
   "goed": "Spanning zonder monster: een ruimte verkennen, een gedrukte regel lezen, het gevoel van verdwalen in een systeem dat niet klopt.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "rij3"
    ],
    "nadruk": [
     "licht",
     "camera"
    ],
    "afwerking": [
     "beeldbuis",
     "korrel",
     "beweging"
    ],
    "geluid": [
     "brom",
     "ruis",
     "eigen",
     "muziek"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#000000",
    "#5d501c",
    "#c1bc85",
    "#807027",
    "#97946c",
    "#2e2912"
   ],
   "helderheid": 0.32,
   "lettertypen": [
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "duizenden lampen zonder schaduw via een lichttextuur",
    "videobandlaag van een camcorder",
    "camera uit de hand met adem en zoekende scherpte"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/backrooms.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/backrooms.jpg",
   "grondig": false,
   "duur": 59.71,
   "tijd": 29.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-scratch-film",
   "naam": "Scratch Film",
   "dim": "2d",
   "familie": "Film en band",
   "look": "Direct op film gekrast: crèmekleurige naaldlijnen in zwarte, vlekkerige emulsie, ingekleurd met doorzichtige verf, waarbij zwart minstens de helft van het beeld vult.",
   "beweging": "Alles op tweeën met vijftien tekeningen per seconde die elk opnieuw trillen; lijnen verschijnen achter een gloeiende punt en de camera beweegt vloeiend maar in stapjes.",
   "uitleg": "Woorden en getallen worden in het beeld gekrast, bijvoorbeeld naast een gekraste liniaal, en overgangen gebeuren binnen het medium met een lijn die doorloopt.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "strak",
     "mono",
     "gemaakt"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "afwerking": [
     "wiebel",
     "korrel",
     "slijtage",
     "gloed"
    ],
    "geluid": [
     "lijn",
     "muziek",
     "tik"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "drama"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#191514",
    "#385371",
    "#608b9b",
    "#363740",
    "#6bc1c3"
   ],
   "helderheid": 0.14,
   "lettertypen": [
    "Jost",
    "IBM Plex Mono",
    "LXGW Marker Gothic"
   ],
   "gereedschap": [
    "naaldlijn die per tekening trilt",
    "arcering die over de rand schiet",
    "verf in dunne doorzichtige haren"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/scratch-film.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/scratch-film.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-double-exposure",
   "naam": "Double Exposure",
   "dim": "2d",
   "familie": "Film en band",
   "look": "Dubbele belichting in zwart-wit: een donker dierensilhouet dat een tweede foto van zijn eigen landschap bevat, tegen een lichte mistige lucht, met alleen warm lamplicht als kleur.",
   "beweging": "Alles vloeiend en traag: de foto in het silhouet beweegt langzamer dan de omtrek, dieren ademen en zwemmen echt, en lampjes gaan een voor een aan.",
   "uitleg": "Vertelt in beelden: het silhouet is een venster naar wat het dier met zich meedraagt, en het warme licht dat groeit draagt de boog van het verhaal.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "schreef"
    ],
    "opkomst": [
     "vloei",
     "licht"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "licht"
    ],
    "afwerking": [
     "korrel",
     "vignet",
     "zacht",
     "gloed"
    ],
    "geluid": [
     "muziek",
     "tik",
     "eigen"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#0f1114",
    "#585a5b",
    "#313335",
    "#9b9997",
    "#767777",
    "#bfbbad"
   ],
   "helderheid": 0.29,
   "lettertypen": [
    "Noto Serif SC",
    "Newsreader"
   ],
   "gereedschap": [
    "silhouetmasker met foto in parallax",
    "lichaam vervormd langs de eigen as",
    "titels die als een afdruk ontwikkelen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/double-exposure.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/double-exposure.jpg",
   "grondig": false,
   "duur": 50.52,
   "tijd": 25.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-dark-keynote",
   "naam": "Dark Tech Keynote",
   "dim": "2d",
   "familie": "Schermen",
   "look": "Productlancering op bijna zwart met een haarfijn raster en zacht licht: donkere vensters met dunne randen, drie grijstinten en één felle merkkleur met eigen gloed.",
   "beweging": "Alles landt strak op raster en tel met snelle uitloop en een klein overschot; licht onthult wat aangaat en de camera trekt in één beweging terug of duikt erin.",
   "uitleg": "De interface is de held: één regel of één groot getal per scherm, een probleemkleur die na de wending verdwijnt en de accentkleur voor wat het product doet.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vlak"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "licht",
     "val",
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur",
     "licht"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "diepte"
    ],
    "geluid": [
     "muziek",
     "tik",
     "bel"
    ],
    "goedvoor": [
     "product",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#12161d",
    "#48484f",
    "#b8bbbd"
   ],
   "helderheid": 0.1,
   "lettertypen": [
    "Inter",
    "Inter Tight",
    "JetBrains Mono"
   ],
   "gereedschap": [
    "licht als onthulling",
    "2,5D-camera met onscherpte vlak voor de lens",
    "verdwijnen als een beeldbuis die uitgaat"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/dark-keynote.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/dark-keynote.jpg",
   "grondig": false,
   "duur": 42.01,
   "tijd": 21,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-living-screencast",
   "naam": "Mascot Screencast",
   "dim": "2d",
   "familie": "Schermen",
   "look": "Een echte schermopname van een product, opnieuw getekend in de eigen kleuren van de app, met een klein pixelmascotte dat op de randen van de interface woont.",
   "beweging": "Eén doorlopende opname binnen het scherm: de cursor glijdt veerkrachtig, het mascotte springt met aanloop en landt met stof, en de camera zoomt naar de cursor of veegt tussen panelen.",
   "uitleg": "Het mascotte speelt na wat de software doet, elke actie geeft een echte verandering in de interface, en een hoofdstukpil en toetsweergave vormen de uitleglaag.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "schuif",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "camera",
     "licht"
    ],
    "afwerking": [
     "zacht",
     "beweging",
     "vignet"
    ],
    "geluid": [
     "muziek",
     "tik",
     "bel"
    ],
    "goedvoor": [
     "product",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#faf9f6",
    "#6a6766",
    "#bfada6"
   ],
   "helderheid": 0.78,
   "lettertypen": [
    "Inter",
    "JetBrains Mono"
   ],
   "gereedschap": [
    "pixelmascotte op het raster van de interface",
    "toetsaanslagen in beeld",
    "bewegingsonscherpte alleen bij snelle vegen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/living-screencast.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/living-screencast.jpg",
   "grondig": false,
   "duur": 59.4,
   "tijd": 29.7,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-hologram-hud",
   "naam": "Sci-fi Hologram HUD",
   "dim": "3d",
   "familie": "Schermen",
   "look": "Een voorwerp als gloeiend draadmodel boven een draaiend projectieplatform op bijna zwart, in één koude kleur met één warme accentkleur voor vastgezette waarden.",
   "beweging": "Een scanvlak bouwt het model op, doelkaders klikken vast op de tel, onderdelen schuiven langs hun as uit elkaar en getallen rollen naar hun waarde, terwijl de camera rond het voorwerp draait.",
   "goed": "Laten zien hoe een product in elkaar zit: onderdeel voor onderdeel aanwijzen, uit elkaar schuiven en voorzien van een gemeten waarde.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "licht",
     "vouw"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "boog3",
     "in3"
    ],
    "nadruk": [
     "licht",
     "flits",
     "kleur"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "beweging"
    ],
    "geluid": [
     "muziek",
     "digitaal",
     "brom"
    ],
    "goedvoor": [
     "opbouw",
     "product",
     "cijfers"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed",
     "glas"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#02080a",
    "#224951",
    "#569ca5"
   ],
   "helderheid": 0.09,
   "lettertypen": [
    "Rajdhani",
    "Share Tech Mono"
   ],
   "gereedschap": [
    "draadmodel met dieptemist",
    "glanzende vlakken met interliniëring",
    "getallen die van wartekens naar waarde rollen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/hologram-hud.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/hologram-hud.jpg",
   "grondig": false,
   "duur": 39.02,
   "tijd": 19.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-desktop-flythrough",
   "naam": "Tabletop App Flythrough",
   "dim": "3d",
   "familie": "Schermen",
   "look": "App-schermen als bedrukte papieren kaarten op een zonnig bureau met een gestippelde mat, en kleine pixelfiguren die als voxelspeelgoed opspringen.",
   "beweging": "Figuurtjes springen met rek en kruk van kaart naar kaart op een vast tempo, onderdelen ploffen neer met een ring, en één camera vliegt er zonder knip achteraan.",
   "goed": "Een werkstroom door een product of keten volgen: elk scherm is een halte en de figuurtjes dragen het werk van stap naar stap.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "vouw",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "rij3",
     "boog3"
    ],
    "nadruk": [
     "ring",
     "kleur"
    ],
    "afwerking": [
     "diepte",
     "vignet",
     "korrel"
    ],
    "geluid": [
     "muziek",
     "tik",
     "klap",
     "bel"
    ],
    "goedvoor": [
     "stroom",
     "stappen",
     "product"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#ede2e0",
    "#333758",
    "#9fa7bf",
    "#8c7f83",
    "#c7c2c7"
   ],
   "helderheid": 0.77,
   "lettertypen": [
    "Space Grotesk",
    "DM Mono"
   ],
   "gereedschap": [
    "voxelfiguren uit pixeltekeningen",
    "veel dezelfde voorwerpen tegelijk",
    "lage zon met lange zachte schaduwen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/desktop-flythrough.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/desktop-flythrough.jpg",
   "grondig": false,
   "duur": 59.97,
   "tijd": 30,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-spreadsheet",
   "naam": "Spreadsheet Film",
   "dim": "2d",
   "familie": "Schermen",
   "look": "Een hele film in één rekenbladvenster: een wit raster met grijze lijnen en cellen die door voorwaardelijke opmaak in een paar felle kleuren worden geverfd.",
   "beweging": "Cellen bewegen per hele cel en kleuren in ringen of vegen vanuit één cel met een korte witte flits; formules worden getypt en de camera is het zoomen en scrollen van het blad.",
   "uitleg": "Uitleg in formules en cellen: de formulebalk spreekt, kleur betekent dat een regel afging en uitkomsten verschijnen in samengevoegde cellen.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "raster"
    ],
    "letter": [
     "strak"
    ],
    "opkomst": [
     "rij",
     "teken"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat",
     "vlucht"
    ],
    "nadruk": [
     "kleur",
     "flits"
    ],
    "afwerking": [
     "schoon"
    ],
    "geluid": [
     "tik",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#b5f35b",
    "#fafafa",
    "#e33f33",
    "#3b3543",
    "#e2decd",
    "#b3a282"
   ],
   "helderheid": 0.82,
   "lettertypen": [
    "Inter",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "voorwaardelijke opmaak als beeld",
    "verborgen kolommen die openschuiven",
    "celopmerking als ondertitel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/spreadsheet.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/spreadsheet.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-one-bit-dither",
   "naam": "1-bit Dither",
   "dim": "3d",
   "familie": "Schermen",
   "look": "Een echte 3D-wereld in precies twee inkten: elk grijs wordt een puntpatroon dat aan de oppervlakken vastzit, met omtrekken uit diepte en grote vlakken puur zwart.",
   "beweging": "De camera glijdt zonder schokken, want elke stilstand bevriest het patroon; dingen verschijnen doordat ze gedrukt, belicht of onthuld worden, nooit door te vervagen.",
   "goed": "Een stil, mechanisch verhaal over meten, drukken en verstrijkende tijd, waarin hard licht het drama maakt en tekst op de voorwerpen zelf staat.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "mono"
    ],
    "vorm": [
     "raster"
    ],
    "letter": [
     "hand",
     "mono",
     "schreef"
    ],
    "opkomst": [
     "druk",
     "licht",
     "camera"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "totaal3",
     "rij3",
     "boog3"
    ],
    "nadruk": [
     "flits",
     "licht"
    ],
    "afwerking": [
     "raster",
     "filter"
    ],
    "geluid": [
     "tik",
     "papier",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#010101",
    "#cfc9a9",
    "#5d5b50",
    "#938f7b"
   ],
   "helderheid": 0.41,
   "lettertypen": [],
   "gereedschap": [
    "ditherpatroon vast op het oppervlak",
    "omtrekken uit diepte en normalen",
    "halftoonraster in een shader"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/one-bit-dither.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/one-bit-dither.jpg",
   "grondig": false,
   "duur": 50.01,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-circuit-board",
   "naam": "Circuit Board",
   "dim": "2d",
   "familie": "Licht en lijnen",
   "look": "Het onderwerp als printplaat recht van boven: koper onder groene soldeerlak, gouden pads, witte zeefdrukletters en amber licht als enige felle kleur.",
   "beweging": "Stroom loopt als licht langs de sporen, voor elke soort stroom anders bewogen, pads lichten op bij aankomst en de camera rijdt mee met de puls en zoomt uit.",
   "uitleg": "Routes worden sporen en plekken worden pads: wat ergens heen stroomt licht op, en labels worden lijn voor lijn op de plaat geplot.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "gemaakt"
    ],
    "opkomst": [
     "licht",
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "afwerking": [
     "gloed",
     "beweging"
    ],
    "geluid": [
     "digitaal",
     "tik",
     "bel",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "stroom",
     "opbouw"
    ],
    "sfeer": [
     "tech"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#215a3d",
    "#17261b",
    "#8d9577",
    "#b3bfa1",
    "#f0f4df",
    "#4e644d"
   ],
   "helderheid": 0.3,
   "lettertypen": [
    "Noto Sans SC"
   ],
   "gereedschap": [
    "eigen lijnletter gerouteerd als sporen",
    "stroom als bewegend licht",
    "bewegingsonscherpte uit gemeten beweging"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/circuit-board.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/circuit-board.jpg",
   "grondig": false,
   "duur": 60.01,
   "tijd": 30,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-firefly-pointillism",
   "naam": "Firefly Pointillism",
   "dim": "2d",
   "familie": "Licht en lijnen",
   "look": "Duizenden zachte, ademende lichtpuntjes op zwart in één warme geelgroene familie vormen mensen, dieren, gras, maan en woorden.",
   "beweging": "Punten verdwijnen nooit: ze verstrooien, vliegen in bochten weg en verzamelen zich weer tot een nieuwe vorm, vloeiend op zestig beelden per seconde.",
   "uitleg": "Elke figuur houdt zijn eigen kleur door elke verandering heen, zodat uiteenvallen en hervormen laat zien wat er met hetzelfde ding gebeurt.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "veeg"
    ],
    "letter": [
     "hand",
     "gemaakt"
    ],
    "opkomst": [
     "vloei",
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "afwerking": [
     "gloed",
     "korrel",
     "diepte",
     "beweging"
    ],
    "geluid": [
     "muziek",
     "bel",
     "eigen"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#39412e",
    "#0d0f0f"
   ],
   "helderheid": 0.1,
   "lettertypen": [
    "LXGW WenKai"
   ],
   "gereedschap": [
    "punten verdeeld over vijf vervagingslagen",
    "tekst bemonsterd tot punten",
    "eigen renderer in Python zonder browser"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/firefly-pointillism.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/firefly-pointillism.jpg",
   "grondig": false,
   "duur": 50.6,
   "tijd": 25.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-flow-field",
   "naam": "Flow-field Wind Lines",
   "dim": "3d",
   "familie": "Licht en lijnen",
   "look": "Een onzichtbaar veld als duizenden dunne inktstroomlijnen, gegraveerd op een kaart van warm papier, met één kleurladder van inkt via oker naar vermiljoen voor de sterkte.",
   "beweging": "Streepjes lopen voortdurend langs de lijnen op de plaatselijke snelheid zonder te springen of te flikkeren, en de camera kantelt, draait en duikt traag boven de kaart.",
   "goed": "Stromingen en hun kracht zichtbaar maken: wind, water of verkeer op een kaart, met metingen die binnenrollen en één uitschieter in vermiljoen.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "schreef"
    ],
    "opkomst": [
     "vloei",
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3",
     "totaal3",
     "in3"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "korrel",
     "vezel"
    ],
    "geluid": [
     "ruis",
     "muziek",
     "veeg"
    ],
    "goedvoor": [
     "stroom",
     "cijfers"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat",
     "geen"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#a58e6d",
    "#bdac8f",
    "#dfd1b3"
   ],
   "helderheid": 0.69,
   "lettertypen": [
    "Noto Serif SC",
    "Newsreader",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "stroomlijnen uit een veldfunctie",
    "detailniveaus die in elkaar overvloeien",
    "kaart in perspectief via een WebGL-laag"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/flow-field.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/flow-field.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-oscilloscope-math",
   "naam": "Oscilloscope Math",
   "dim": "2d",
   "familie": "Licht en lijnen",
   "look": "Wiskunde getekend door een elektronenstraal: dunne groen gloeiende lijnen op een bijna zwart scherm met gestippeld raster, monospace-uitlezingen en formules, en amber voor metingen.",
   "beweging": "Nieuwe cirkels en lijnen groeien met een witte flits uit hun aanhechtpunt en de straal schrijft letters en curven, terwijl de camera door de wiskunde vliegt: een punt volgen, in een detail duiken, terugtrekken over een hele golf.",
   "uitleg": "Elk getal en elke curve komt uit dezelfde berekening; titels worden door de straal geschreven en vervormen tot het onderwerp van de volgende scène, en amber cursors meten de uitkomst.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "mono",
     "schreef"
    ],
    "opkomst": [
     "teken",
     "licht",
     "vloei"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "kleur",
     "flits",
     "camera"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "korrel"
    ],
    "geluid": [
     "digitaal",
     "tik",
     "bel",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers",
     "opbouw"
    ],
    "sfeer": [
     "tech"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000602",
    "#172c1d",
    "#335640"
   ],
   "helderheid": 0.04,
   "lettertypen": [
    "JetBrains Mono",
    "STIX Two Text",
    "Noto Serif SC"
   ],
   "gereedschap": [
    "straalgloed met nagloei in lagen",
    "geluid berekend uit de getoonde curve",
    "formules in TeX-zetwerk"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/oscilloscope-math.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/oscilloscope-math.jpg",
   "grondig": false,
   "duur": 51.08,
   "tijd": 25.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-neon-tubes",
   "naam": "Neon Tubes",
   "dim": "2d",
   "familie": "Licht en lijnen",
   "look": "Echte neonreclames aan een natte straat in de nacht: gebogen glazen buizen op geschilderde borden die de muren kleuren en in elke plas weerspiegelen.",
   "beweging": "Buizen slaan flikkerend aan op de maat, figuren uit één buis springen van pose naar pose zonder tussenstappen, en de camera schuift langs de gevel of zakt naar plashoogte.",
   "uitleg": "Vertelt bij voorkeur zonder woorden met een figuur die van bord naar bord springt; elk woord is zelf een neonbuis, en een bord dat aanslaat of kapotgaat geeft de wending.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "gemaakt"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "plaat",
     "truc",
     "vast"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "beweging",
     "register"
    ],
    "geluid": [
     "brom",
     "tik",
     "ruis",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "titel"
    ],
    "sfeer": [
     "retro"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#010101",
    "#143f4a",
    "#537188",
    "#081f26",
    "#450b0d",
    "#51475f"
   ],
   "helderheid": 0.14,
   "lettertypen": [],
   "gereedschap": [
    "buizen met glas, gaskern en lichtval berekend",
    "spiegeling in natte plassen",
    "figuren als geschakelde poses"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/neon-tubes.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/neon-tubes.jpg",
   "grondig": false,
   "duur": 48,
   "tijd": 24,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-brick-toy",
   "naam": "Brick Toy",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een wereld van glanzend plastic bouwsteentjes met noppen op een echt bureau, gefilmd als macrofoto: verzadigde speelgoedkleuren tegen een gedempte kamer die onscherp blijft.",
   "beweging": "Steentjes vliegen in een boog aan en klikken vast, figuurtjes bewegen in stop-motion met vastgehouden poses en instortingen vallen met echte zwaartekracht, terwijl de camera vloeiend glijdt.",
   "goed": "Iets laten bouwen of instorten op tafelschaal: een constructie die stap voor stap groeit, een klein personage tegenover iets groots, en de onthulling dat alles speelgoed was.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "rond"
    ],
    "opkomst": [
     "val",
     "fysiek"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "totaal3",
     "boog3"
    ],
    "nadruk": [
     "camera",
     "schud"
    ],
    "afwerking": [
     "diepte"
    ],
    "geluid": [
     "klap",
     "tik",
     "bel",
     "veeg",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "verhaal"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "glans"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#c7dcf0",
    "#2b362d",
    "#a8b2bb",
    "#9a8069",
    "#92321f",
    "#5d9b56"
   ],
   "helderheid": 0.64,
   "lettertypen": [
    "Fredoka"
   ],
   "gereedschap": [
    "glanzend plastic met vingerafdrukken in de ruwheid",
    "personages in stappen van twaalf per seconde",
    "vooraf berekende val met zwaartekracht"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/brick-toy.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/brick-toy.jpg",
   "grondig": false,
   "duur": 54.02,
   "tijd": 27,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-paper-popup",
   "naam": "Paper Pop-up Book",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een pop-upboek op een echt bureau onder lamplicht: platte figuren van geknipt papier met witte rand en bruine inktlijn, in verzadigde kinderboekkleuren, met decors die van de pagina opveren.",
   "beweging": "Decorstukken klappen van achter naar voren omhoog met een kleine doorschiet, figuren lopen als platte kaartjes in vaste poses, en een macrocamera glijdt op ooghoogte door het boek.",
   "goed": "Een verhaal per spread: elke omgeslagen pagina is een nieuwe plek of stap, met tekstballonnen die zich typen en een warme verteller.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "papier"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "knip"
    ],
    "letter": [
     "rond",
     "smal",
     "schreef"
    ],
    "opkomst": [
     "vouw",
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "rij3",
     "in3"
    ],
    "nadruk": [
     "uitbarsting",
     "camera"
    ],
    "afwerking": [
     "diepte",
     "vignet",
     "gloed",
     "vezel"
    ],
    "geluid": [
     "papier",
     "klap",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "lamp"
    ],
    "oppervlak": [
     "mat"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#498842",
    "#3c5819",
    "#b3d866",
    "#f8d2a4",
    "#f1eecf",
    "#815c2b"
   ],
   "helderheid": 0.7,
   "lettertypen": [
    "Fredoka",
    "Lilita One",
    "IM Fell English",
    "ZCOOL KuaiLe"
   ],
   "gereedschap": [
    "uitgeknipte rand en kartonnen dikte rond elke tekening",
    "pagina die omkrult bij het omslaan",
    "pop-ups die van achter naar voren opstaan"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/paper-popup.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/paper-popup.jpg",
   "grondig": false,
   "duur": 133.01,
   "tijd": 66.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-tilt-shift",
   "naam": "Tilt-Shift Miniature",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een fotoreële stad van hoog boven gezien met alleen een smalle scherpe strook en de rest wazig, zodat alles een maquette lijkt; zonnige verzadigde kleuren en schone blauwe schaduwen.",
   "beweging": "Verkeer en mensen schokken in time-lapse-stapjes op de maat terwijl de camera vloeiend schuift; terug naar echte tijd voelt ineens zijdezacht.",
   "goed": "Een heel systeem in één blik: verkeer, stromen van mensen en de routine van een plek, met één onderwerp dat je volgt in de scherpe strook.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "camera"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "rij3",
     "totaal3"
    ],
    "nadruk": [
     "camera",
     "kleur"
    ],
    "afwerking": [
     "diepte"
    ],
    "geluid": [
     "hout",
     "bel",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "stroom",
     "stappen"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "mat",
     "natuur"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#494753",
    "#5980aa",
    "#0b6a33",
    "#c4bab5",
    "#4d6781",
    "#073055"
   ],
   "helderheid": 0.46,
   "lettertypen": [
    "Overpass"
   ],
   "gereedschap": [
    "scherptestrook die een onderwerp volgt",
    "time-lapse in stapjes op de maat",
    "procedurele stad met verkeerssimulatie"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/tilt-shift.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/tilt-shift.jpg",
   "grondig": false,
   "duur": 38.02,
   "tijd": 19,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-lowpoly-island",
   "naam": "Low-poly Isometric Island",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een zwevend eilandje van platte facetten en zeshoekige tegels in een facettenzee, isometrisch van bovenaf, in pastelkleuren voor een zacht hemelverloop.",
   "beweging": "Alles komt aan met een veer: tegels rijzen uit het water met een spat, verdiepingen vallen en stuiteren, bomen ploppen open, en de orthografische camera draait langzaam rond.",
   "goed": "Iets laten groeien of bouwen, stuk voor stuk: een dorp, een systeem of een product dat zich opbouwt, met dag en nacht als tijdsverloop.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "pastel"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "rond",
     "strak"
    ],
    "opkomst": [
     "val"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "boog3",
     "totaal3"
    ],
    "nadruk": [
     "geen"
    ],
    "afwerking": [
     "diepte",
     "gloed"
    ],
    "geluid": [
     "bel",
     "hout",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "stappen"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#274755",
    "#031139",
    "#988067",
    "#379a9b",
    "#7ec18d",
    "#c3dbe1"
   ],
   "helderheid": 0.41,
   "lettertypen": [
    "Quicksand",
    "Josefin Sans"
   ],
   "gereedschap": [
    "noten gekoppeld aan elke groeistap",
    "facettenzee met eigen golffilter",
    "dag en nacht als sleutelkleuren"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/lowpoly-island.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/lowpoly-island.jpg",
   "grondig": false,
   "duur": 53.01,
   "tijd": 26.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-glass-product",
   "naam": "Glass Product Render",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Eén verzonnen product van helder en mat glas en metaal in een zwarte studio, waar lichtstroken witte contouren met regenboogranden trekken en de binnenkant zichtbaar is.",
   "beweging": "Alles beweegt traag en precies: de camera draait of duwt altijd zachtjes, onderdelen schuiven uit elkaar in een opengewerkte weergave en klappen op de tel weer dicht.",
   "goed": "Een product of onderdeel tonen: hoe het in elkaar zit en welke lagen erin zitten, met licht dat door het object reist.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "strak"
    ],
    "opkomst": [
     "camera",
     "vouw"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "boog3",
     "in3"
    ],
    "nadruk": [
     "licht",
     "flits"
    ],
    "afwerking": [
     "glans",
     "gloed",
     "diepte"
    ],
    "geluid": [
     "digitaal",
     "bel",
     "brom",
     "veeg",
     "muziek"
    ],
    "goedvoor": [
     "product",
     "opbouw"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "studio"
    ],
    "oppervlak": [
     "glas",
     "glans",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000000",
    "#4b565f",
    "#1d2b3a",
    "#91a4b4"
   ],
   "helderheid": 0.07,
   "lettertypen": [
    "Inter Tight"
   ],
   "gereedschap": [
    "lichtstroken die per beeld de glasreflectie maken",
    "kleurschifting en lichtvlekken door glas",
    "opengewerkte weergave die op de tel dichtklapt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/glass-product.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/glass-product.jpg",
   "grondig": false,
   "duur": 32,
   "tijd": 16,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-memphis-diorama",
   "naam": "Memphis Diorama",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een maquette van een plek op warm wit papier binnen een korrelig organisch kader: verzadigde primaire kleuren naast pastels, inktomtrek, harde paarse schaduwen en kleine patroontjes op elk vlak.",
   "beweging": "Alles beweegt continu en zacht: auto's trekken op en remmen, water, bomen en wolkenschaduwen lussen elk in hun eigen fase, onder een trage camera die cirkelt of zweeft.",
   "goed": "Een plek die ademt: tijd, seizoenen, dag en nacht, voor en na, of gegevens op een kaart; om naar te kijken, niet om een verhaal te volgen.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "omtrek"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "vloei",
     "camera"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "boog3",
     "vast"
    ],
    "nadruk": [
     "geen"
    ],
    "afwerking": [
     "korrel",
     "raster"
    ],
    "geluid": [
     "muziek",
     "bel",
     "ruis",
     "tik"
    ],
    "goedvoor": [
     "opbouw",
     "cijfers"
    ],
    "sfeer": [
     "rustig"
    ],
    "licht": [
     "hard"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#fffdf5",
    "#78d88e",
    "#e0e99a",
    "#91c1c5",
    "#e6be5b",
    "#cfc0c8"
   ],
   "helderheid": 0.86,
   "lettertypen": [
    "Inter Tight",
    "Noto Sans SC",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "rasterstippen in de schaduw",
    "patronen per vlak in een eigen filter",
    "omtreklijnen uit normaal en diepte"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/memphis-diorama.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/memphis-diorama.jpg",
   "grondig": false,
   "duur": 45.01,
   "tijd": 22.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-isometric-picture-book",
   "naam": "Isometric People Scene",
   "dim": "2d",
   "familie": "3D en miniatuur",
   "look": "Eén echte plek in zuiver isometrisch met vlakke kleur op warm papierneutraal: kleine gezichtsloze mensjes van achteren en één accentkleur voor de regel.",
   "beweging": "Mensen bewegen alleen als de regel het zegt, rustig en op volgorde; letters landen een voor een op de grond, daken en wanden klappen open als flappen, en de camera drijft en duwt langzaam.",
   "uitleg": "De volgorde van bewegen is de uitleg: mensjes doen de regel voor op één doorlopende plek, en schreefletters liggen als verf op de vloer naast wat ze benoemen.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "vector"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "letter": [
     "schreef"
    ],
    "opkomst": [
     "vouw",
     "schuif"
    ],
    "ritme": [
     "kalm"
    ],
    "camera": [
     "plaat",
     "vast"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "schoon"
    ],
    "geluid": [
     "muziek",
     "bel",
     "eigen"
    ],
    "goedvoor": [
     "stappen",
     "uitleg"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#eae4d3",
    "#9f9f8f",
    "#5c6b5d",
    "#c0c1b2"
   ],
   "helderheid": 0.85,
   "lettertypen": [
    "Noto Serif SC",
    "Newsreader"
   ],
   "gereedschap": [
    "tekenvolgorde op de vloervoetafdruk",
    "daken die als flap opklappen",
    "bewegingscontrole per beeld op de menigte"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/isometric-picture-book.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/isometric-picture-book.jpg",
   "grondig": false,
   "duur": 59.83,
   "tijd": 29.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-crayon-world",
   "naam": "Crayon World 3D",
   "dim": "3d",
   "familie": "3D en miniatuur",
   "look": "Een eenvoudige 3D-wereld die elk beeld opnieuw in waskrijt wordt getekend als door een kinderhand: indigo omtrek, krasarcering die over de lijn loopt, op een stilstaand vel papier met tand.",
   "beweging": "De tekening ververst twaalf keer per seconde terwijl de camera vloeiend in de eerste persoon loopt of vliegt; levende dingen bewegen in twee kindertekeningen.",
   "goed": "Een herinnering of reis in de eerste persoon: een plek bezoeken of ergens overheen vliegen, waarbij het gevoel zwaarder weegt dan de feiten.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "hand"
    ],
    "letter": [
     "hand"
    ],
    "opkomst": [
     "teken"
    ],
    "ritme": [
     "stap"
    ],
    "camera": [
     "vlucht",
     "rij3"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "vezel",
     "vignet",
     "filter"
    ],
    "geluid": [
     "muziek",
     "ruis"
    ],
    "goedvoor": [
     "verhaal"
    ],
    "sfeer": [
     "warm"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "geen"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#807b68",
    "#adb896",
    "#d3ba52",
    "#cbd6d6",
    "#e8d6aa",
    "#ad9573"
   ],
   "helderheid": 0.65,
   "lettertypen": [
    "Long Cang",
    "Patrick Hand"
   ],
   "gereedschap": [
    "3D-render die per beeld wordt overgetekend",
    "was die alleen aan de papiertand blijft hangen",
    "krasarcering met druk per laag"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/crayon-world.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/crayon-world.jpg",
   "grondig": false,
   "duur": 64.51,
   "tijd": 32.3,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-satellite-briefing",
   "naam": "Satellite Briefing",
   "dim": "3d",
   "familie": "Instrumenten en bewijs",
   "look": "Echte satellietbeelden van een echte plek, grijs gegradeerd als bij een analist, met dunne witte meetlijnen op de grond en één amber meting.",
   "beweging": "Eén doorlopende zoom van de baan om de aarde naar de grond en terug, nooit stilstaand; lijnen groeien, een vizier klikt vast, en tijd loopt als een scan door één vast beeld.",
   "goed": "Een bewering controleren op de echte plek: meten, door de tijd vergelijken en van het grote geheel naar één punt duiken.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "smal",
     "mono",
     "strak",
     "schreef"
    ],
    "opkomst": [
     "teken",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "in3",
     "vlucht"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "afwerking": [
     "beweging"
    ],
    "geluid": [
     "digitaal",
     "tik",
     "klap",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "natuur"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#303633",
    "#515352",
    "#848783"
   ],
   "helderheid": 0.35,
   "lettertypen": [
    "Barlow Condensed",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "geneste beeldplaten die bij het dalen invloeien",
    "scan die tijd laat lopen in één beeld",
    "echte satellietbeelden uit open bronnen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/satellite-briefing.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/satellite-briefing.jpg",
   "grondig": false,
   "duur": 37.79,
   "tijd": 18.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-briefing-board",
   "naam": "Engineering Briefing Board",
   "dim": "2d",
   "familie": "Instrumenten en bewijs",
   "look": "Een echte whiteboardwand met raamlicht op email en geesten van uitgeveegde stift, met uitgeknipte foto's van echte dingen, magneten, labels en stift in grafiet, blauw en rood.",
   "beweging": "Foto's zakken op het bord, stuiteren en worden met een magneet vastgezet, de stift tekent zichzelf, en de camera rijdt mee langs de lijnen tot hij aan het eind terugtrekt over het hele bord.",
   "uitleg": "Van feit naar feit langs getekende lijnen en maatlijnen op één doorlopende wand; rood alleen voor het besluit, en de terugtrekking toont de hele redenering.",
   "antwoorden": {
    "ondergrond": [
     "b"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "hand",
     "strak",
     "mono"
    ],
    "opkomst": [
     "teken",
     "val"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "stempel"
    ],
    "afwerking": [
     "korrel",
     "beweging",
     "laagschaduw"
    ],
    "geluid": [
     "lijn",
     "klap",
     "tik",
     "papier",
     "muziek"
    ],
    "goedvoor": [
     "uitleg",
     "cijfers",
     "stappen"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f1eee4",
    "#cac7bc",
    "#7a7071"
   ],
   "helderheid": 0.84,
   "lettertypen": [
    "LXGW Marker Gothic"
   ],
   "gereedschap": [
    "uitgeveegde stiftgeesten op het email",
    "foto's met parallax en slagschaduw boven het bord",
    "stiftletters glyf voor glyf met wiebelende basislijn"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/briefing-board.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/briefing-board.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-lidar-survey",
   "naam": "LiDAR Survey",
   "dim": "3d",
   "familie": "Instrumenten en bewijs",
   "look": "Een wolk van echte laserpunten van een echte plek, zwevend in koel bijna zwart, die achter een scanlijn verdicht tot een oppervlak in strijklicht, met haarfijne amber metingen.",
   "beweging": "Punten verschijnen achter een front of naar hoogte, nooit willekeurig; een snijvlak stapt op de tel door de lagen, en één doorlopende camerabeweging vliegt door de wolk.",
   "goed": "Laten zien wat onder de oppervlakte zit: lagen afpellen, een doorsnede maken en één gevonden kenmerk meten.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "pixel"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "raster"
    ],
    "letter": [
     "smal",
     "mono",
     "strak"
    ],
    "opkomst": [
     "licht",
     "rij"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht",
     "in3",
     "boog3"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "gloed"
    ],
    "geluid": [
     "digitaal",
     "tik",
     "klap",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "cijfers"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "natuur",
     "gloed"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#7b756b",
    "#141919",
    "#49504a",
    "#a0998b"
   ],
   "helderheid": 0.35,
   "lettertypen": [
    "Barlow Condensed",
    "IBM Plex Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "puntwolk die achter een front tot oppervlak verdicht",
    "snijvlak dat op de tel door lagen stapt",
    "lagen per klasse afpellen"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/lidar-survey.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/lidar-survey.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-microscope",
   "naam": "Under the Microscope",
   "dim": "2d",
   "familie": "Instrumenten en bewijs",
   "look": "Echte microscoopbeelden van een echt preparaat in hun eigen kleuring, op warm wit glas boven een grafietkleurige werkbank, met één koele accentkleur voor metingen.",
   "beweging": "Eén doorlopende duik in schaal met een lichte draai, focus die ademt bij elke wissel van vergroting en een focusvlak dat over het beeld veegt bij de landing.",
   "uitleg": "Van het preparaat in de hand naar één cel, met schaalbalk, beeldveld en metingen in matglazen panelen naast wat ze meten.",
   "antwoorden": {
    "ondergrond": [
     "m"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "smal",
     "mono",
     "strak"
    ],
    "opkomst": [
     "camera",
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vlucht"
    ],
    "nadruk": [
     "ring",
     "camera"
    ],
    "afwerking": [
     "zacht"
    ],
    "geluid": [
     "tik",
     "lijn",
     "bel",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "opbouw"
    ],
    "sfeer": [
     "tech"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#3d314a",
    "#6e3948",
    "#635871",
    "#dfdcd7",
    "#a88290",
    "#b5a4b0"
   ],
   "helderheid": 0.38,
   "lettertypen": [
    "Barlow Condensed",
    "IBM Plex Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "beeldpiramide met naadloos invloeiende niveaus",
    "camera als logaritmische spiraal",
    "focus die ademt bij elke objectiefwissel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/microscope.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/microscope.jpg",
   "grondig": false,
   "duur": 39.51,
   "tijd": 19.8,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-archive-lighttable",
   "naam": "Archive Light Table",
   "dim": "2d",
   "familie": "Instrumenten en bewijs",
   "look": "Echte archiefstukken zoals glasnegatieven, dia's, brieven en knipsels op een koel verlichte lichtbak, met hun echte slijtage en één signaaloranje voor merktekens.",
   "beweging": "De camera glijdt over de tafel, een loep landt snel op één stuk en de camera duwt erin; daar wordt een negatief positief, licht een regel op of opent een foto zich in diepte.",
   "uitleg": "Van stuk naar stuk over één tafel, met catalogusnummers, data en metingen aan de objecten vastgeprikt; de loep kiest het bewijs.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "foto"
    ],
    "letter": [
     "mono",
     "strak",
     "schreef"
    ],
    "opkomst": [
     "camera",
     "teken"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "afwerking": [
     "korrel",
     "vignet"
    ],
    "geluid": [
     "brom",
     "tik",
     "papier",
     "lijn",
     "muziek"
    ],
    "goedvoor": [
     "verhaal",
     "cijfers"
    ],
    "sfeer": [
     "rustig"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#575351",
    "#7e7b77",
    "#cccbc8",
    "#afadaa",
    "#eaebec"
   ],
   "helderheid": 0.58,
   "lettertypen": [
    "IBM Plex Mono",
    "Noto Sans SC",
    "Inter"
   ],
   "gereedschap": [
    "loep als deur naar binnen in een object",
    "negatief dat binnen de lens positief wordt",
    "foto die met parallax diepte krijgt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/archive-lighttable.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/archive-lighttable.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-security-xray",
   "naam": "Security X-ray",
   "dim": "2d",
   "familie": "Instrumenten en bewijs",
   "look": "Alles gezien door een bagagescanner: voorwerpen alleen als röntgenbeeld in oranje, groen, blauw en zwart naar materiaal, op een donkerblauwe console met monospace-statusregels.",
   "beweging": "De band loopt gelijkmatig en remt met traagheid, de operator trekt snel kaders, zoomt en meet, filters wisselen met een veeg en een CT-beeld draait traag rond.",
   "uitleg": "De kleurcode is de taal: de kijker leert in seconden wat organisch, gemengd en metaal is, en de operator wijst aan, meet en geeft een oordeel.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vlak"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "opkomst": [
     "schuif"
    ],
    "ritme": [
     "klik"
    ],
    "camera": [
     "vast",
     "truc"
    ],
    "nadruk": [
     "kleur",
     "ring"
    ],
    "afwerking": [
     "gloed",
     "vignet",
     "korrel"
    ],
    "geluid": [
     "digitaal",
     "brom",
     "tik",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "stappen"
    ],
    "sfeer": [
     "tech"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#040b17",
    "#273534",
    "#6a3e1f",
    "#495c4f",
    "#8c612f",
    "#9da97c"
   ],
   "helderheid": 0.14,
   "lettertypen": [
    "IBM Plex Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "dikte van het materiaal per pixel opgeteld",
    "kleur uit materiaalklasse zoals een echte scanner",
    "draaibaar CT-volume"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/security-xray.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/security-xray.jpg",
   "grondig": false,
   "duur": 51.9,
   "tijd": 25.9,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-dark-documentary",
   "naam": "Radar Sweep Documentary",
   "dim": "3d",
   "familie": "Instrumenten en bewijs",
   "look": "Een zwarte wereld die pas zichtbaar wordt als een scan passeert: koel blauwwit licht dat nagloeit in hoogtelijnen, afstandsringen en draadmodellen, met één warme accentkleur.",
   "beweging": "De scan schuift in golven op de tel, echo's doven langzaam uit, machines bewegen met gewicht en laten draadsporen na, en de camera rijdt traag of cirkelt.",
   "goed": "Een machine, terrein of ruimte onderzoeken als met een meetinstrument: wat er is, waar het tegen een grens aanloopt en welke waarde telt.",
   "antwoorden": {
    "ondergrond": [
     "d"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "licht",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "rij3",
     "boog3"
    ],
    "nadruk": [
     "kleur",
     "licht"
    ],
    "afwerking": [
     "gloed"
    ],
    "geluid": [
     "ruis",
     "digitaal",
     "klap",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "cijfers"
    ],
    "sfeer": [
     "drama"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#000000",
    "#24282d"
   ],
   "helderheid": 0.05,
   "lettertypen": [
    "IBM Plex Sans",
    "JetBrains Mono",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "één scanfunctie voor alle materialen",
    "echo's die elk in eigen tempo uitdoven",
    "tekst geschreven door een scanbalk"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/dark-documentary.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/dark-documentary.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-thermal-camera",
   "naam": "Thermal Camera",
   "dim": "3d",
   "familie": "Instrumenten en bewijs",
   "look": "Beeld door een warmtecamera: grof, licht ruisend beeld in een ijzerpalet van zwart via paars en oranje naar wit, met de meetinstrumenten van de camera zelf in beeld.",
   "beweging": "Een scanlijn of splitsing zet het gewone nachtbeeld om in warmte, pluimen stijgen en flakkeren, meetkruisjes klappen in op hun punt en getallen rollen naar hun waarde.",
   "goed": "Het onzichtbare zichtbaar maken: warmtelekken, verborgen structuur in muren of machines, of een levend wezen tegen koude grond.",
   "antwoorden": {
    "ondergrond": [
     "s"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "neon"
    ],
    "vorm": [
     "vol3"
    ],
    "letter": [
     "mono",
     "strak"
    ],
    "opkomst": [
     "licht",
     "camera"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "vast",
     "rij3",
     "in3"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "afwerking": [
     "korrel",
     "gloed",
     "zacht"
    ],
    "geluid": [
     "brom",
     "digitaal",
     "tik",
     "ruis",
     "muziek"
    ],
    "goedvoor": [
     "opbouw",
     "cijfers"
    ],
    "sfeer": [
     "tech"
    ],
    "licht": [
     "eigen"
    ],
    "oppervlak": [
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#020309",
    "#26066c",
    "#8b1093",
    "#580a95",
    "#2d1e21",
    "#c1845b"
   ],
   "helderheid": 0.17,
   "lettertypen": [
    "IBM Plex Mono",
    "Noto Sans SC",
    "Inter"
   ],
   "gereedschap": [
    "temperatuur per materiaal berekend uit warmtestroming",
    "sensorruis en strepen als bij een echte detector",
    "splitsing tussen gewoon beeld en warmte"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/thermal-camera.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/thermal-camera.jpg",
   "grondig": false,
   "duur": 49,
   "tijd": 24.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-dataviz",
   "naam": "Data Storytelling",
   "dim": "2d",
   "familie": "Data en kaarten",
   "look": "Een grafiek op crème papier met vezels en stippenraster, getekend met een rood-blauw potlood in donkere inkt, met één kleurverloop voor de waarde en handgeschreven notities.",
   "beweging": "Elke markering landt met een plopje en rimpeling op het ritme van de data, het potlood tikt en schrijft, assen groeien, en een platte camera duikt over het ene vel.",
   "uitleg": "De grafiek is de film: echte data punt voor punt, een as die groeit of herschaalt, en notities in potlood vastgeprikt aan het getal dat telt.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "droog"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "schreef",
     "hand",
     "mono"
    ],
    "opkomst": [
     "teken",
     "val"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "plaat"
    ],
    "nadruk": [
     "kleur",
     "camera"
    ],
    "afwerking": [
     "vezel"
    ],
    "geluid": [
     "lijn",
     "tik",
     "eigen",
     "papier",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "verhaal"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f6f4ec",
    "#d7d3cd",
    "#a39c9f"
   ],
   "helderheid": 0.94,
   "lettertypen": [
    "IBM Plex Mono",
    "Caveat",
    "Newsreader"
   ],
   "gereedschap": [
    "potlood dat zichtbaar tikt en schrijft",
    "data als muziek: toonhoogte is waarde",
    "kleurverloop rond een referentiegemiddelde"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/dataviz.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/dataviz.jpg",
   "grondig": false,
   "duur": 50.01,
   "tijd": 25,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-white-model",
   "naam": "Projection-Mapped Model",
   "dim": "3d",
   "familie": "Data en kaarten",
   "look": "Een zuiver witte maquette van een echte plek op een sokkel in een donkere zaal, waarop een projector gegevens als gekleurd licht werpt.",
   "beweging": "De maquette verandert nooit, alleen het licht: een wassing verspreidt zich, gebouwen springen een voor een aan, een niveau klimt langs de gevels, en de camera beweegt traag en continu.",
   "goed": "Gegevens over een stad of plek laag voor laag tonen, zoals bouwjaar, hoogte, schaduw en groei, met één getal en één bron per laag.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "licht"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "strak",
     "mono"
    ],
    "opkomst": [
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "totaal3",
     "boog3",
     "rij3"
    ],
    "nadruk": [
     "licht"
    ],
    "afwerking": [
     "diepte"
    ],
    "geluid": [
     "brom",
     "tik",
     "bel",
     "klap",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "opbouw"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "spot"
    ],
    "oppervlak": [
     "mat",
     "gloed"
    ],
    "toon": [
     "donker"
    ]
   },
   "kleuren": [
    "#090f16",
    "#636469",
    "#36363d",
    "#99847e",
    "#d5b9a5"
   ],
   "helderheid": 0.26,
   "lettertypen": [
    "Inter Tight",
    "Noto Sans SC",
    "IBM Plex Mono"
   ],
   "gereedschap": [
    "projectie als lichtterm in het materiaal",
    "gebouwen uit open data op schaal",
    "huislicht dat via een relais uitvalt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/white-model.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/white-model.jpg",
   "grondig": false,
   "duur": 40,
   "tijd": 20,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-data-physical",
   "naam": "Data Physicalization",
   "dim": "3d",
   "familie": "Data en kaarten",
   "look": "Echte statistiek gebouwd als stapels telbare stukken materiaal, zoals plaatjes, blokjes of munten, op een ambachtelijke voet in een warme grijsbeige studio met geringe scherptediepte.",
   "beweging": "Stapels bouwen zich van onder naar boven op, nieuwe stukken worden één voor één neergelegd terwijl de teller meeloopt, en de camera kruipt langs de rand en trekt terug tot een installatie.",
   "goed": "Hoeveelheden en groei voelbaar maken: één stuk is één eenheid, twee reeksen naast elkaar vergelijken en een doel zien bereiken.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "hoek3"
    ],
    "letter": [
     "strak",
     "mono",
     "schreef"
    ],
    "opkomst": [
     "val",
     "rij"
    ],
    "ritme": [
     "gewicht"
    ],
    "camera": [
     "rij3",
     "totaal3"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "korrel",
     "diepte"
    ],
    "geluid": [
     "tik",
     "hout",
     "bel",
     "muziek"
    ],
    "goedvoor": [
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "glans",
     "natuur",
     "glas"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#d0c7b9",
    "#5b4632",
    "#656258",
    "#8c7e74",
    "#edebe3",
    "#bea187"
   ],
   "helderheid": 0.6,
   "lettertypen": [
    "Inter",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "duizenden stukken tegelijk met kleine afwijkingen",
    "elk tiende stuk in zwaarder materiaal als liniaal",
    "eigen materiaalgeluid per stuk dat landt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/data-physical.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/data-physical.jpg",
   "grondig": false,
   "duur": 39.38,
   "tijd": 19.7,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-transit-map",
   "naam": "Transit Map",
   "dim": "3d",
   "familie": "Data en kaarten",
   "look": "Een metroschema gedrukt op een vel papier met tand: lijnen in acht richtingen, witte haltes, zwart omrande overstappunten en water als vlakke blauwe band, op een donkere tafel.",
   "beweging": "Gloeiende pentips tekenen het net, haltes ploppen op met een ring, overstappunten vallen met gewicht, en een echte camera rijdt mee met een tip, kantelt laag en trekt terug.",
   "goed": "Een netwerk of route laten groeien: lijnen die erbij komen, verbindingen die ontstaan en de drukste knoop van dichtbij.",
   "antwoorden": {
    "ondergrond": [
     "p"
    ],
    "materiaal": [
     "druk"
    ],
    "kleur": [
     "vol"
    ],
    "vorm": [
     "lijn"
    ],
    "letter": [
     "strak"
    ],
    "opkomst": [
     "teken",
     "val"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "rij3",
     "totaal3"
    ],
    "nadruk": [
     "ring",
     "camera"
    ],
    "afwerking": [
     "vignet",
     "korrel",
     "diepte",
     "vezel"
    ],
    "geluid": [
     "bel",
     "tik",
     "lijn",
     "muziek"
    ],
    "goedvoor": [
     "stroom",
     "opbouw"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "mat"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#e7e3da",
    "#b9b6ae",
    "#9b9894",
    "#3c3538"
   ],
   "helderheid": 0.77,
   "lettertypen": [
    "Inter",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "lijnen strikt in acht richtingen met vaste afronding",
    "papier dat per beeld alleen inkt waar de camera kijkt",
    "berekende scherptediepte op een gekanteld vel"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/transit-map.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/transit-map.jpg",
   "grondig": false,
   "duur": 47.02,
   "tijd": 23.5,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-map-explainer",
   "naam": "3D Map Explainer",
   "dim": "3d",
   "familie": "Data en kaarten",
   "look": "Een 3D-kaart van echte hoogtedata en satellietbeeld met overdreven reliëf, laag warm zonlicht, een zee gekleurd naar diepte en een gloeiende amber datalaag.",
   "beweging": "De camera valt uit de ruimte naar de plek, vliegt erover, snijdt hem open en klimt terug; routes groeien vanaf hun bron en pulsen stromen in de reisrichting.",
   "goed": "Wat er op een echte plek gebeurt: routes, vaarbanen, afstanden en hoeveelheden langs echte geografie, met een doorsnede eronder.",
   "antwoorden": {
    "ondergrond": [
     "r"
    ],
    "materiaal": [
     "echt"
    ],
    "kleur": [
     "accent"
    ],
    "vorm": [
     "vol3"
    ],
    "letter": [
     "smal"
    ],
    "opkomst": [
     "teken",
     "licht"
    ],
    "ritme": [
     "vloeiend"
    ],
    "camera": [
     "in3",
     "vlucht",
     "rij3"
    ],
    "nadruk": [
     "licht",
     "kleur"
    ],
    "afwerking": [
     "diepte",
     "gloed"
    ],
    "geluid": [
     "veeg",
     "tik",
     "brom",
     "muziek"
    ],
    "goedvoor": [
     "stroom",
     "cijfers"
    ],
    "sfeer": [
     "zakelijk"
    ],
    "licht": [
     "zon"
    ],
    "oppervlak": [
     "natuur",
     "gloed"
    ],
    "toon": [
     "midden"
    ]
   },
   "kleuren": [
    "#66707a",
    "#171d1f",
    "#464135",
    "#a8987b",
    "#d1c29d"
   ],
   "helderheid": 0.42,
   "lettertypen": [
    "Barlow Condensed",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "echte hoogte- en dieptedata als terrein",
    "gloeiend lint langs een echte route",
    "doorsnede die de grond openwerkt"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/map-explainer.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/map-explainer.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  },
  {
   "bron": "opuscar",
   "slug": "opuscar-pip-simulation",
   "naam": "Blob Simulation",
   "dim": "3d",
   "familie": "Data en kaarten",
   "look": "Kleine gevlokte figuurtjes als mochi met kraaloogjes op een warm wit papieren spelbord, in een vrolijk vast palet met mint voor voedsel of beloning.",
   "beweging": "De figuurtjes huppelen naar afgelegde afstand met knijp en rek, eten, krijgen kinderen of verdwijnen volgens een echte simulatie, en de camera stijgt van één figuur naar het hele bord.",
   "goed": "Een systeem uitleggen met individuen, zoals evolutie, spellen, epidemieën of wachtrijen, waarbij de figuurtjes aan het eind zelf de grafiek vormen.",
   "antwoorden": {
    "ondergrond": [
     "t"
    ],
    "materiaal": [
     "ambacht"
    ],
    "kleur": [
     "beperkt"
    ],
    "vorm": [
     "vol3"
    ],
    "letter": [
     "rond",
     "strak"
    ],
    "opkomst": [
     "val",
     "rij"
    ],
    "ritme": [
     "veer"
    ],
    "camera": [
     "totaal3",
     "boog3"
    ],
    "nadruk": [
     "kleur"
    ],
    "afwerking": [
     "diepte",
     "vignet"
    ],
    "geluid": [
     "tik",
     "hout",
     "bel",
     "muziek"
    ],
    "goedvoor": [
     "cijfers",
     "uitleg"
    ],
    "sfeer": [
     "speels"
    ],
    "licht": [
     "dag"
    ],
    "oppervlak": [
     "mat"
    ],
    "toon": [
     "licht"
    ]
   },
   "kleuren": [
    "#f6eede",
    "#684d89",
    "#9086a9",
    "#c5c4c0"
   ],
   "helderheid": 0.86,
   "lettertypen": [
    "Fredoka",
    "Inter",
    "Noto Sans SC"
   ],
   "gereedschap": [
    "deterministische simulatie met vaste startwaarde",
    "honderden figuren tegelijk",
    "huppel gekoppeld aan afgelegde afstand"
   ],
   "video": "../lab/code-animatie/opuscar/build/klein/pip-simulation.mp4",
   "beeld": "../lab/code-animatie/opuscar/build/klein/pip-simulation.jpg",
   "grondig": false,
   "duur": 52.01,
   "tijd": 26,
   "beeldleeg": false
  }
 ],
 "mijnfinn": {
  "naam": "mijnfinn, eigen getekende stijl",
  "soort": "2D. Figuur, voorwerpen en decor komen uit een beeldmodel; tekst, uitlegtekens, beweging en geluid komen uit code.",
  "beelden": [
   "../brand/stijl-00-anker.jpeg",
   "../brand/stijl-01-werkplek.jpeg",
   "../brand/stijl-02-keuken.jpeg",
   "../brand/stijl-03-gracht.jpeg",
   "../brand/stijl-04-avond.jpeg",
   "../brand/stijl-05-dichtbij-raam.jpeg",
   "../brand/karakterblad-v1.jpeg"
  ],
  "kleuren": [
   [
    "#F2EBE7",
    "crème"
   ],
   [
    "#032C35",
    "diep teal"
   ],
   [
    "#2A5C6A",
    "mid teal"
   ],
   [
    "#9E4733",
    "terracotta"
   ],
   [
    "#D7E5E2",
    "salie"
   ],
   [
    "#FFFBF5",
    "papierwit (alleen in de code-route genoemd)"
   ]
  ],
  "bronnen": "brand/stijlzin-mijnfinn.md, brand/regels.md, skill/prompt-sjabloon-beeld.md, de zes stijlbeelden en het karakterblad in brand/.",
  "antwoorden": [
   {
    "vraag": "ondergrond",
    "keuzes": [
     "r",
     "p"
    ],
    "status": "vast",
    "tekst": "Een kamer of buitenplek in grote vlakke kleurvlakken, met veel leegte. Tekst staat altijd op een leeg, rustig vlak."
   },
   {
    "vraag": "materiaal",
    "keuzes": [
     "vector",
     "druk"
    ],
    "status": "vast",
    "tekst": "Vlakke illustratie, mat, met een fijne zeefdrukkorrel over het hele beeld. Geen glans, geen 3D."
   },
   {
    "vraag": "kleur",
    "keuzes": [
     "beperkt"
    ],
    "status": "vast",
    "tekst": "Vijf vaste kleuren: crème, diep teal, mid teal, terracotta en salie, plus huid en haar van het figuur. Niets anders."
   },
   {
    "vraag": "toon",
    "keuzes": [
     "licht"
    ],
    "status": "vast",
    "tekst": "Overdag licht en zacht. Het avondbeeld is donker teal met één warme lampgloed."
   },
   {
    "vraag": "vorm",
    "keuzes": [
     "vlak"
    ],
    "status": "vast",
    "tekst": "Elk voorwerp teruggebracht tot een geometrisch blok, zonder omtreklijn, met één lange eenvoudige schaduw. Het figuur is klein in beeld en heeft een minimaal gezicht."
   },
   {
    "vraag": "letter",
    "keuzes": [
     "schreef",
     "strak"
    ],
    "status": "aanname",
    "tekst": "Playfair Display voor koppen en Jost voor labels: zo staat het in de oudere code-route en die twee zijn in de engine geladen. Nooit handschrift. In de beelden zelf staat geen tekst, dus dit is nooit in deze stijl getoetst."
   },
   {
    "vraag": "opkomst",
    "keuzes": [],
    "status": "ontbreekt",
    "tekst": "Niet gekozen. De regels zeggen alleen wat niet mag: geen stuiter zoals in een tekenfilm."
   },
   {
    "vraag": "ritme",
    "keuzes": [
     "kalm"
    ],
    "status": "aanname",
    "tekst": "Kalm en stil volgt uit de regels (niet te speels, verstild), maar er is nog geen beweging goedgekeurd."
   },
   {
    "vraag": "camera",
    "keuzes": [],
    "status": "ontbreekt",
    "tekst": "Voor een stilstaand beeld ligt het kader vast (figuur klein, veel leegte, diepte in drie lagen). Hoe de camera beweegt en hoe je van scène wisselt is niet gekozen."
   },
   {
    "vraag": "nadruk",
    "keuzes": [
     "kleur"
    ],
    "status": "aanname",
    "tekst": "Terracotta is het ene warme accent en ligt voor de hand als nadrukkleur. Het teken zelf (vlak, streep of ring) is niet ontworpen."
   },
   {
    "vraag": "afwerking",
    "keuzes": [
     "korrel"
    ],
    "status": "vast",
    "tekst": "Fijne korrel over alles, een zacht verloop alleen waar het benoemd is, textuur weg van de tekst en vast per voorwerp (niet elk beeld opnieuw)."
   },
   {
    "vraag": "geluid",
    "keuzes": [],
    "status": "ontbreekt",
    "tekst": "Niet vastgelegd."
   },
   {
    "vraag": "goedvoor",
    "keuzes": [
     "uitleg",
     "verhaal"
    ],
    "status": "aanname",
    "tekst": "Uitleg en korte verhalen voor zzp'ers en DGA's, met Phuong als getekend figuur."
   },
   {
    "vraag": "sfeer",
    "keuzes": [
     "rustig"
    ],
    "status": "vast",
    "tekst": "Kalm, volwassen, betrouwbaar. Warmte komt uit licht, textuur en kleur, niet uit grapjes."
   },
   {
    "vraag": "licht",
    "keuzes": [
     "zon",
     "lamp"
    ],
    "status": "vast",
    "tekst": "Eén lichtbron per beeld: overdag een lage zon met een lange schuine schaduw, 's avonds één warme lamp. Dit is voor stilstaand beeld vastgelegd, niet voor 3D."
   },
   {
    "vraag": "oppervlak",
    "keuzes": [
     "mat"
    ],
    "status": "aanname",
    "tekst": "Mat, zonder glans. Alleen van belang als de stijl ooit in 3D gebouwd wordt."
   }
  ],
  "ontbreekt": [
   [
    "Uitlegtekens",
    "Pijl, label, getal, grafiek en nadruk bestaan nog niet in deze stijl. De beelden bevatten bewust geen tekst. Bij de 108 stijlen is dit juist de kern: elk teken is van het materiaal van de stijl gemaakt."
   ],
   [
    "In beeld komen en ritme",
    "Er is nog geen enkele beweging ontworpen of goedgekeurd. Nodig: één keuze voor hoe een vlak, een voorwerp en een regel tekst verschijnen."
   ],
   [
    "Camera en wissel",
    "Kiezen tussen bijvoorbeeld langs één lange plaat schuiven, een nieuw beeld per scène, of een rustige zoom."
   ],
   [
    "Omtrek of geen omtrek",
    "Het promptsjabloon zegt: geen omtreklijnen. De oudere code-route in de stijlzin zegt: donkere inktomtrek. Eén van de twee moet vervallen."
   ],
   [
    "Letter bevestigen",
    "Playfair Display en Jost zijn nooit op een beeld in deze stijl gezet en goedgekeurd."
   ],
   [
    "Korrel en papier in code",
    "De korrel zit nu in de gegenereerde beelden. Tekst en tekens uit code hebben dezelfde korrel nodig, anders lijken ze opgeplakt. Er is nog geen gereedschapskist voor mijnfinn zoals die er voor Bauhaus en Sumi-e is."
   ],
   [
    "Losse voorwerpen",
    "De stijlzin plant een blad met twaalf voorwerpen (bonnetje, telefoon, kluis en meer). In brand/ staan alleen de zes scènes en het karakterblad; het voorwerpenblad heb ik niet gevonden."
   ],
   [
    "Palet en beelden lopen uiteen",
    "In de stijlbeelden komen ook zachtroze en perzik voor (wanden, lucht, blouse). Die staan niet in het palet van vijf kleuren. Kiezen: toevoegen aan het palet of uit de beelden halen."
   ],
   [
    "Geluid",
    "Geen keuze. De rustige stijlen in de atlas gebruiken vooral papier, penseel, een houten tik en een zachte bel."
   ],
   [
    "Grens van code",
    "Volgens de regels halen figuren en decors die in code getekend zijn de lat niet. De stijl in code gaat dus over alles eromheen: ondergrond, tekst, tekens, beweging van uitgesneden beelden, afwerking en geluid."
   ]
  ]
 },
 "gereedschap": {
  "gedeeld": [
   [
    "Eén klok",
    "Elk beeld wordt uitgerekend uit de tijd. Daardoor kun je elk moment los maken, in elke volgorde, en komt er steeds precies hetzelfde uit. Alle 108 werken zo."
   ],
   [
    "Vast toeval en ruis",
    "Toeval dat elke keer hetzelfde uitvalt, en zachte ruis voor vlekken, vezels en wolken. Hiermee maken de stijlen papier, verf en slijtage."
   ],
   [
    "Zachte overgangen",
    "Een klein setje bewegingsvormen: zacht starten, zacht stoppen, doorveren, stuiteren. Het ritme van een stijl is vooral de keuze uit dit setje."
   ],
   [
    "Lagen",
    "Losse doorzichtige vellen die op elkaar gestapeld worden. Zo trekt inkt in papier, verschuift een kleurlaag of gloeit licht op."
   ],
   [
    "Afwerking in 2D",
    "Korrel, papier en donkere hoeken zitten kant-en-klaar in het gedeelde gereedschap. Korrel komt bij 52 van de 72 voor, donkere hoeken bij 48."
   ],
   [
    "Het podium voor 3D",
    "Camera met een echte lens: scherptediepte, bewegingsonscherpte en zachte schaduwen ontstaan doordat elk beeld het gemiddelde is van tientallen deelopnames. Daarbij gloed, kleurafstelling, donkere hoeken en korrel."
   ],
   [
    "Licht voor 3D",
    "Een lichtomgeving die in code gebouwd wordt, een spot, een zon, hemellicht dat hoekjes donkerder maakt en een spiegelende vloer."
   ],
   [
    "Bouwstenen voor 3D",
    "Tekst als vlak in de ruimte, getekende texturen, afgeronde dozen, buizen, een veer en een vloeiend camerapad."
   ],
   [
    "Geluidskist",
    "Ongeveer veertig klanken die de computer zelf maakt (plop, tik, bons, stempel, bel, pen, papier, typen, neon), achtergronden (kamer, brom, ruis, regen) en een muziekbed. Er is een stand voor voice-over die alles zachter zet. Geen opnames."
   ],
   [
    "Lettertypen",
    "Alles komt van Google Fonts en wordt geladen voor het eerste beeld. Het vaakst: Inter, Oswald, Fredoka, Space Grotesk, Libre Baskerville."
   ]
  ],
  "apart": [
   [
    "Het materiaal",
    "Elke stijl maakt zijn eigen ondergrond en zijn eigen pen: een penseel dat droogloopt, krijt dat hapert, een geknipte rand, klei met vingerafdrukken. Een eigen penseel zit in 9 stijlen, arcering in 6."
   ],
   [
    "De uitlegtekens",
    "Pijl, label, teller, kaartje en nadruk worden in elke stijl opnieuw gemaakt van het materiaal van die stijl. Dit is het grootste stuk eigen werk per stijl."
   ],
   [
    "De afwerkstap",
    "Bijvoorbeeld drukken met verschoven kleurlagen, inkt die in het papier trekt, of gloed rond alles wat licht is. Dit is de laatste stap van elk beeld."
   ],
   [
    "Camera en wissel",
    "Hoe je van het ene onderwerp naar het volgende komt hoort bij de stijl: een rol die afrolt, een blad dat omslaat, een speelgoed dat geschud wordt."
   ],
   [
    "Eigen geluidjes",
    "Elke stijl stelt uit de geluidskist eigen klanken samen (een penseelstreek, een houten blokje, een klankschaal) en zet ze op dezelfde tijden als het beeld. 52 stijlen hebben een muziekbed."
   ],
   [
    "Eigen materiaal in 3D",
    "28 van de 36 3D-stijlen schrijven een eigen materiaal of filter. Daar zit het vakwerk: klei, glas, neon, verf."
   ],
   [
    "Letters van materiaal",
    "Twee extra hulpstukken voor 3D: dikke letters uit een lettertype (Soft Clay, Monument Type) en letters uit één lijn voor buis, pen of plotter (Blueprint Build, Inflated, Neon Sign, Pencil Sketch)."
   ],
   [
    "Het onderwerp zelf",
    "De voorwerpen, het decor en de volgorde van het verhaal. In 3D staat dat bovenaan in een apart blok, zodat je het kunt vervangen zonder de stijl aan te raken."
   ],
   [
    "Gedeelde tekenmotor",
    "De zes handgetekende stijlen (balpen, krijtbord, blauwdruk, servet, potlood, whiteboard) delen één motor: het verhaal staat er één keer in en elke stijl tekent het met zijn eigen pen. Dat is hetzelfde idee als onze regiemotor."
   ]
  ],
  "onzevorm": [
   [
    "Gereedschapskist",
    "bauhaus-kit.js en sumi-kit.js: papier, pen of kleurplaten, label, pijl, tekst, figuur. Komt overeen met de vragen Ondergrond, Materiaal, Kleuren en Letter."
   ],
   [
    "Begin",
    "De ondergrond leggen en de camera zetten. Vraag: Ondergrond."
   ],
   [
    "Onderdelen",
    "Per onderdeel uit het regiescript (tekst, label, figuur, gebouw, getal, ring, kruis en meer; bij Bauhaus negentien) hoe het getekend wordt en hoe het opkomt. Vragen: Vormen en lijn, In beeld komen, Nadruk."
   ],
   [
    "Eind",
    "De afwerking over het hele beeld: drukken, korrel, donkere hoeken. Vraag: Afwerking."
   ],
   [
    "Nog niet in onze vorm",
    "Ritme, Camera en wissel zitten nu in het regiescript en niet in de stijl. Geluid zit nog nergens. Licht en Oppervlak bestaan alleen in 3D, en de regiemotor is 2D."
   ]
  ]
 },
 "verantwoording": {
  "grondig": [
   "Sumi-e Ink Wash (2D, de code regel voor regel)",
   "Bauhaus Poster (2D)",
   "Tech Glow Explainer (2D)",
   "Cut-Paper Diorama (2D)",
   "Sketchbook Graphite (2D)",
   "Soft Clay (3D)",
   "White Model (3D)",
   "Ink and Toon (3D)",
   "Spotlight Stage (3D)"
  ],
  "hand": "Ondergrond, Materiaal, Kleuren, Vormen en lijn, In beeld komen, Ritme, Camera en wissel, Nadruk, Goed voor, Sfeer, Licht en Oppervlak zijn met de hand ingevuld na het lezen van de stijlkaart van de maker bij alle 108 stijlen (uiterlijk, beweging, en bij 3D ook licht, materiaal, camera, afwerking en goed voor).",
  "auto": "Licht of donker en de kleurstaaltjes zijn gemeten aan het proefbeeld. Letter, Afwerking, Geluid en het gereedschap per stijl zijn automatisch uit de code geteld en kunnen een enkele keer missen.",
  "opuscar": "De 99 stijlen van Lemo-Opuscar (Lemomo, LemoLab) zijn op 22 november 2026 toegevoegd. Alle vragen behalve Licht of donker zijn ingevuld na het lezen van de stijlbeschrijving van de maker (STYLE.md), in eigen woorden. Licht of donker en de kleurstaaltjes zijn gemeten aan drie beelden uit de demofilm (op 30, 50 en 70 procent). Geluid heeft bij alle 99 ook muziek, omdat elke film van de maker eigen muziek krijgt. De filmpjes zijn de demofilms van de maker, verkleind (CC BY 4.0)."
 }
};
