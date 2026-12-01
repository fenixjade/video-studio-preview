/* Stand van de studio. Door Claude bijgewerkt na elke stap; niet met de hand aanpassen. Status: werkt | proef | loopt | open | geparkeerd */
window.STAND = {
  bijgewerkt: "1 december 2026",
  kern: "De studio maakt nu echte video's. Er staan Moonshots-shorts online, de nieuwste is de 6 D's. Sleeping Beauty is helemaal gebouwd: negen hoofdstukken en een lange versie van ruim negen minuten. The Three Little Pigs heeft alle bladen en een eerste bewegend hoofdstuk.",
  wacht: [
    "Three Little Pigs: de overzichtspagina met alle bladen bekijken, en de proef van hoofdstuk 5 (1:04).",
    "Sleeping Beauty: de lange versie v12 bekijken en luisteren of het slaapliedje mooi doorloopt op 1:37, 3:14, 4:50, 6:27 en 8:03.",
    "Sleeping Beauty shorts: de short van hoofdstuk 1 begint met 16 seconden boek. Wil je dat hij later begint?",
    "LEV: je zin \"What is LEV?\" inspreken. Daarna kan de short af.",
    "6 D's: de vastgepinde reactie plaatsen (\"What belief have you never put to the test?\").",
    "De slotzin kiezen die van een short naar de lange video verwijst.",
    "Singularity Wall (gepauzeerd): zeggen wat er nog mist.",
  ],
  loopt: [
    "Niets op de achtergrond.",
  ],
  volgende: [
    "Na je akkoord op de bladen: The Three Little Pigs hoofdstuk voor hoofdstuk bouwen.",
    "LEV afmaken met je stem, renderen en een verse critic.",
    "Sleeping Beauty shorts: de laatste ronde, daarna klaar voor upload.",
    "Fabriekdag vrijdag 4 december: de shorts voor de hele week op één dag.",
  ],
  groepen: [
    { naam: "Vormen: hoe het beeld ontstaat", items: [
      { naam: "Animatie in code, 2D", status: "werkt", tekst: "Elke Moonshots-short is een montage in code: echte clips, collage, tekst en ondertitels. Online onder andere: Salim, prisoner's dilemma, Jevons, Alex Wissner-Gross en de 6 D's.", kosten: "gratis" },
      { naam: "Animatie in code, 3D", status: "proef", tekst: "36 voorbeeldstijlen en het pop-upboek draaien. Nog niet gebruikt in een video die online staat.", kosten: "gratis" },
      { naam: "Gegenereerd beeld, beweging in code", status: "werkt", tekst: "Stilstaande beelden uit een generator; camera, tekst en getallen in code.", kosten: "ongeveer 1 credit per beeld" },
      { naam: "Gegenereerde video", status: "werkt", tekst: "Higgsfield in blokken, vanuit vaste karakterbladen en een sleutelbeeld per blok. Zo is Sleeping Beauty helemaal gemaakt, en hoofdstuk 5 van The Three Little Pigs.", kosten: "uit het Higgsfield-jaarplan, 9.000 credits per maand" },
      { naam: "Echte opname en gemengd", status: "werkt", tekst: "De shorts gebruiken echte fragmenten uit de podcast, met beeld uit code eromheen. Jouw eigen stem komt in de vaste afsluiter.", kosten: "gratis" },
      { naam: "Gerenderd in Blender", status: "geparkeerd", tekst: "Twee proeven gedaan. Echt licht en volledige controle, maar textiel en mensen vragen veel bouwwerk.", kosten: "gratis, kost tijd" },
    ] },
    { naam: "Bouwstenen: wat elke video nodig heeft", items: [
      { naam: "Verhaal", status: "werkt", tekst: "Storyteller en een kijkersjury van verse agents keuren het verhaal. De schrijverstafel van Sander laat twee modellen samen één script schrijven; zo zijn de scripts van The Three Little Pigs gemaakt.", kosten: "ongeveer 2 dollar per script" },
      { naam: "Script en stem", status: "werkt", tekst: "Sprookjes: Clara (ElevenLabs) leest voor, met de tijd per woord. Shorts: de tekst komt uit de podcast, jouw stem zit in de afsluiter." },
      { naam: "Regie", status: "werkt", tekst: "Per sprookje een inventaris per moment: wie, hoeveel, waar, camera, licht en emotie. Daarna pas beelden maken." },
      { naam: "Stijlen", status: "werkt", tekst: "Alle 108 voorbeeldstijlen staan als filmpje op het tabblad Stijlen. Voor de sprookjes is er een vaste kanaalstijl met eigen prompts." },
      { naam: "Karakter", status: "werkt", tekst: "Per sprookje eerst alle bladen (figuren, uitdrukkingen, huizen, voorwerpen, plekken) en een maatlijn in code, zodat iedereen steeds even groot is." },
      { naam: "Ondertitels", status: "werkt", tekst: "Per woord, in de stijl van de video, uit code. Namen als kleine balk boven de ondertitels." },
      { naam: "Geluid", status: "werkt", tekst: "Muziek uit de YouTube Audio Library, geluid van de clips, en bij het lange sprookje één doorlopend slaapliedje." },
      { naam: "Keuring", status: "werkt", tekst: "Na elke render een verse critic. Bij sprookjes ook een anatomiecheck: handen, poten en aantallen kloppen voordat jij kijkt." },
      { naam: "Telefoontest", status: "werkt", tekst: "Een short bekijken op vier telefoons, met de knoppen van YouTube Shorts erover. Staat als tabblad in de studio." },
      { naam: "Publiceren", status: "werkt", tekst: "Jij sleept de mp4 in YouTube Studio; titel, beschrijving, tags en thumbnail zet een script klaar." },
    ] },
  ],
  kosten: "Higgsfield: jaarplan met 9.000 credits per maand. The Three Little Pigs heeft tot nu toe 222 van de afgesproken 1.400 credits gebruikt. Alles in code en het renderen is gratis.",
};
