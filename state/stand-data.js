/* Stand van de studio. Door Claude bijgewerkt na elke stap; niet met de hand aanpassen. Status: werkt | proef | loopt | open | geparkeerd */
window.STAND = {
  bijgewerkt: "22 november 2026",
  kern: "De studio kan nu één regiescript in meerdere 2D-stijlen tekenen, gratis en op je eigen stem. Gegenereerde video met jou erin is één keer geprobeerd. 3D en eigen stijlen zijn de volgende stappen.",
  wacht: [
    "Storyteller, proef op dag 1: akkoord op de verhaalkaart, een paar zinnen opnieuw inspreken (\"per maand\", \"runway\"), en een ware zin uit je eigen start.",
    "Je oordeel over dag 1 in Spotlight Stage (de schets staat klaar).",
    "Je opmerkingen per shot op het tabblad Regie (morgen).",
    "Het stijlpaspoort bekijken en de open keuzes voor de mijnfinn-stijl maken.",
    "Een nieuwe stemopname van dag 1, met de korte tekst.",
    "Bedvideo: wil je een versie waarin je naar het raam toe draait?",
    "Eén van de 37 3D-stijlen ontbreekt nog.",
    "YouTube koppelen (gepauzeerd): nog test user toevoegen en sleutel downloaden, daarna inloggen. Stappen in tools/youtube-koppelen.md.",
  ],
  loopt: [
    "Niets op de achtergrond.",
  ],
  volgende: [
    "Jouw opmerkingen verwerken in het regiescript en opnieuw renderen.",
    "De eerste eigen stijl: de getekende mijnfinn-stijl in 2D, eerst als stijlblad.",
    "Een live 3D-voorvertoning in het studiovenster, zodat je 3D-stijlen kunt afspelen zonder te renderen.",
    "De regiemotor 3D leren, zodat ook 3D-stijlen hetzelfde regiescript volgen.",
    "Geluid: muziek en effecten naast je stem.",
  ],
  groepen: [
    { naam: "Vormen: hoe het beeld ontstaat", items: [
      { naam: "Animatie in code, 2D", status: "werkt", tekst: "Regiemotor met twee stijlen (Bauhaus en Sumi-e) op dag 1: 29 shots in 58 seconden. Daarnaast 72 voorbeeldstijlen van een andere maker.", kosten: "gratis" },
      { naam: "Animatie in code, 3D", status: "proef", tekst: "36 voorbeeldstijlen en het pop-upboek draaien. Dag 1 staat als schets in de stijl Spotlight Stage: los gebouwd, maar met dezelfde 29 shots uit het regiescript.", kosten: "gratis" },
      { naam: "Gegenereerd beeld, beweging in code", status: "werkt", tekst: "Stilstaande beelden uit een generator; camera, tekst en getallen in code (proef van 18 november).", kosten: "ongeveer 0,08 tot 0,15 dollar per beeld" },
      { naam: "Gegenereerde video", status: "proef", tekst: "Het bed: goedgekeurd beginbeeld en twee proefshots, met de overgang van echt naar getekend. In het tweede shot draai je van het raam af.", kosten: "ongeveer 0,22 dollar per seconde op lage kwaliteit" },
      { naam: "Echte opname en gemengd", status: "open", tekst: "Jezelf filmen met een achtergrond of onderdelen uit code. Nog niet getest.", kosten: "gratis" },
      { naam: "Gerenderd in Blender", status: "geparkeerd", tekst: "Twee proeven gedaan. Echt licht en volledige controle, maar textiel en mensen vragen veel bouwwerk.", kosten: "gratis, kost tijd" },
    ] },
    { naam: "Bouwstenen: wat elke video nodig heeft", items: [
      { naam: "Verhaal", status: "proef", tekst: "Storyteller-skill: per productie de mix kiezen (raken, leren, verkopen), een verhaalkaart vóór het script, drie bogen, en een verse verhaal-critic. Eerste proef op dag 1: de critic vond drie punten.", kosten: "gratis" },
      { naam: "Script en stem", status: "werkt", tekst: "Mislukte takes en varianten worden nu automatisch voorgesteld (tools/takes-zoeken.py). Je eigen stem wordt uitgeschreven met de tijd per woord. Stiltes, uh's en dubbele aanlopen kunnen eruit geknipt worden." },
      { naam: "Regie", status: "werkt", tekst: "Regiegids uit zes shotanalyses, één regiescript per video, en het tabblad Regie om het per shot te lezen en bij te sturen." },
      { naam: "Stijlen", status: "werkt", tekst: "Alle 108 voorbeeldstijlen staan als filmpje op het tabblad Stijlen. Het tabblad Stijlpaspoort laat zien uit welke 16 keuzes een stijl bestaat; voor de mijnfinn-stijl staan er 8 vast." },
      { naam: "Karakter", status: "werkt", tekst: "Getekend karakterblad en een goedgekeurd karakterblad van de echte jij. Jouw beeld gaat alleen naar een generator als jij daar per stap om vraagt." },
      { naam: "Ondertitels", status: "werkt", tekst: "Per woord, in de stijl van de video, uit code." },
      { naam: "Geluid", status: "open", tekst: "Alleen je stem. Muziek en geluidseffecten ontbreken nog." },
      { naam: "Keuring", status: "open", tekst: "De regel is een verse beoordelaar na elke render. Vanavond zijn alleen steekproeven gedaan." },
    ] },
  ],
  kosten: "Uitgegeven bij fal (beeld en video uit een generator): 9,57 dollar van het tegoed van 50 euro. Alles in code, het renderen en het schoonmaken van de stem was gratis.",
};
