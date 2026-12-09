export const books = [
  {
    id: "sonnenberg-kette",
    series: "Die drei Punkte",
    title: "Der Diebstahl der Sonnenberg-Kette",
    shortTitle: "Sonnenberg-Kette",
    description: "Ein Kinderkrimi aus der Welt der drei Punkte. Das vollständige Buch ist als 51-seitige PDF verfügbar.",
    cover: "linear-gradient(145deg, #41296f, #a3629e)",
    coverImage: "assets/pages/sonnenberg-kette/page-01.jpg",
    pdf: "assets/books/die-drei-punkte-sonnenberg-kette.pdf",
    pages: { path: "assets/pages/sonnenberg-kette/page-", count: 51, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Was wurde laut Buchtitel gestohlen?",
        answers: ["Die Sonnenberg-Kette", "Ein Fahrrad", "Ein Pokal"],
        correct: 0,
        explanation: "Richtig - der Fall dreht sich um die Sonnenberg-Kette."
      },
      {
        question: "Wie heißt die Reihe dieses Buches?",
        answers: ["Die Hunde-Crew", "Die drei Punkte", "Die Bücherbande"],
        correct: 1,
        explanation: "Genau: Die drei Punkte."
      },
      {
        question: "Mit welcher Schaltfläche öffnest du das Buch?",
        answers: ["Lesen", "Hören", "Anleitung"],
        correct: 0,
        explanation: "Mit Lesen öffnet sich der mobile PDF-Reader."
      }
    ]
  },
  {
    id: "weihnachtsfall",
    series: "Die drei Punkte - Weihnachtsfall",
    title: "Ellie und Amy sind verschwunden",
    shortTitle: "Der Weihnachtsfall",
    description: "Mitten im Weihnachtszauber verschwinden Ellie und Amy. Mathilda, Katja und Emily folgen Spuren im Schnee. Ein winterlicher Fall auf 31 Seiten.",
    cover: "linear-gradient(145deg, #9b1d2f, #d9b45f)",
    coverImage: "assets/pages/weihnachtsfall/page-01.jpg",
    pdf: "assets/books/die-drei-punkte-weihnachtsfall.pdf",
    pages: { path: "assets/pages/weihnachtsfall/page-", count: 31, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Wer ist im Weihnachtsfall verschwunden?",
        answers: ["Ellie und Amy", "Mathilda und Katja", "Mila und Luisa"],
        correct: 0,
        explanation: "Richtig - Ellie und Amy werden von den drei Punkten gesucht."
      },
      {
        question: "Welche Spur entdecken die Mädchen im Winter?",
        answers: ["Spuren im Schnee", "Muscheln im Sand", "Farbe auf dem Asphalt"],
        correct: 0,
        explanation: "Genau: Die Spuren im Schnee bringen den Fall voran."
      },
      {
        question: "Welcher Hund hilft mit seiner guten Nase?",
        answers: ["Lotte", "Ein Dackel namens Max", "Kein Hund"],
        correct: 0,
        explanation: "Lotte hilft den drei Punkten mit ihrer Hundenase."
      }
    ]
  },
  {
    id: "band-3-skarabaeus",
    series: "Die drei Punkte - Band 3",
    title: "Der Fluch des goldenen Skarabäus",
    shortTitle: "Goldener Skarabäus",
    description: "Ein Museumsbesuch wird zum Detektivfall, als ein goldener Skarabäus verschwindet. Mit Mathilda, Katja, Emily, Josie und Lotte auf 18 Seiten.",
    cover: "linear-gradient(145deg, #153d66, #c58b27)",
    coverImage: "assets/pages/band-3-skarabaeus/page-01.jpg",
    pdf: "assets/books/die-drei-punkte-band-3-skarabaeus.pdf",
    pages: { path: "assets/pages/band-3-skarabaeus/page-", count: 18, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Welcher Gegenstand verschwindet im Museum?",
        answers: ["Ein goldener Skarabäus", "Eine Silberkette", "Ein Gemälde"],
        correct: 0,
        explanation: "Richtig - der goldene Skarabäus ist plötzlich verschwunden."
      },
      {
        question: "Wo spielt dieser Fall?",
        answers: ["Im Museum", "Im Freibad", "Auf einem Bauernhof"],
        correct: 0,
        explanation: "Genau: Die drei Punkte ermitteln zwischen Mumien und Sarkophagen."
      },
      {
        question: "Wer begleitet Mathilda, Katja und Emily in diesem Band?",
        answers: ["Josie und Lotte", "Mila und Amy", "Konrad Voss"],
        correct: 0,
        explanation: "Josie und Lotte sind bei diesem Museumsabenteuer dabei."
      }
    ]
  },
  {
    id: "band-4-katjas-tagebuch",
    series: "Die drei Punkte - Band 4 · Sonderedition",
    title: "Katjas geheimes Tagebuch",
    shortTitle: "Katjas Tagebuch",
    description: "Aus Katjas Tagebuch verschwinden geheimnisvolle Seiten. Die drei Punkte suchen nach Seite 37 und prüfen ihre Verdächtigen. Eine Sonderedition auf 29 Seiten.",
    cover: "linear-gradient(145deg, #5c2c6e, #b37a45)",
    coverImage: "assets/pages/band-4-katjas-tagebuch/page-01.jpg",
    pdf: "assets/books/die-drei-punkte-band-4-katjas-tagebuch.pdf",
    pages: { path: "assets/pages/band-4-katjas-tagebuch/page-", count: 29, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Wem gehört das geheime Tagebuch?",
        answers: ["Katja", "Emily", "Mathilda"],
        correct: 0,
        explanation: "Richtig - das Tagebuch gehört Katja."
      },
      {
        question: "Was fehlt plötzlich im Tagebuch?",
        answers: ["Mehrere Seiten", "Der Einband", "Ein Schlüssel"],
        correct: 0,
        explanation: "Genau: Verschwundene Seiten lösen den neuen Fall aus."
      },
      {
        question: "Welche Seitenzahl ist für den Fall besonders wichtig?",
        answers: ["Seite 37", "Seite 3", "Seite 100"],
        correct: 0,
        explanation: "Seite 37 ist eine entscheidende Spur in Katjas Tagebuch."
      }
    ]
  },
  {
    id: "hunde-crew-1",
    series: "Die Hunde-Crew - Teil 1",
    title: "Lottes großer Fall",
    shortTitle: "Lottes großer Fall",
    description: "Lotte, Ellie und Amy verfolgen Keks-Spuren und suchen einen verschwundenen Schatz. Ein vollständiger Hunde-Crew-Fall auf 30 Seiten.",
    cover: "linear-gradient(145deg, #be684b, #efb45e)",
    coverImage: "assets/pages/hunde-crew-1/page-01.jpg",
    pdf: "assets/books/hunde-crew-1.pdf",
    pages: { path: "assets/pages/hunde-crew-1/page-", count: 30, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Wer gehört zu Lottes Hunde-Crew?",
        answers: ["Lotte, Ellie und Amy", "Mathilda, Katja und Emily", "Drei Katzen"],
        correct: 0,
        explanation: "Richtig - Lotte löst den Fall gemeinsam mit Ellie und Amy."
      },
      {
        question: "Welche Spur verfolgt die Hunde-Crew?",
        answers: ["Eine Keks-Spur", "Eine Reifenspur", "Eine Farbspur"],
        correct: 0,
        explanation: "Genau: Die verdächtige Keks-Spur führt die Crew weiter."
      },
      {
        question: "Was ist in Lottes großem Fall verschwunden?",
        answers: ["Ein Schatz", "Ein Fahrrad", "Ein Schulranzen"],
        correct: 0,
        explanation: "Stimmt - die Hunde-Crew sucht den verschwundenen Schatz."
      }
    ]
  },
  {
    id: "geheimnisvolles-labyrinth",
    series: "Die drei Punkte",
    title: "Das geheimnisvolle Labyrinth",
    shortTitle: "Geheimnisvolles Labyrinth",
    description: "Mathilda, Emily, Katja und Lotte folgen einem geheimnisvollen Zettel durch Schuppen, Strohballen und verborgene Spuren. Ein illustriertes Abenteuer auf 29 Seiten.",
    cover: "linear-gradient(145deg, #173650, #d6a649)",
    coverImage: "assets/pages/geheimnisvolles-labyrinth/page-01.jpg",
    pdf: "assets/books/die-drei-punkte-geheimnisvolles-labyrinth.pdf",
    pages: { path: "assets/pages/geheimnisvolles-labyrinth/page-", count: 29, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Wie heißt das neue Abenteuer der drei Punkte?",
        answers: ["Das geheimnisvolle Labyrinth", "Der verschwundene Leuchtturm", "Die Schatzinsel"],
        correct: 0,
        explanation: "Richtig - das Abenteuer heißt Das geheimnisvolle Labyrinth."
      },
      {
        question: "Wo beginnt die geheimnisvolle Spur?",
        answers: ["Im Gartenschuppen", "Im Schwimmbad", "In einer Bibliothek"],
        correct: 0,
        explanation: "Genau: Im Gartenschuppen entdecken die Mädchen den ersten Hinweis."
      },
      {
        question: "Wer begleitet Mathilda, Emily und Katja?",
        answers: ["Lotte", "Ein Papagei namens Max", "Niemand"],
        correct: 0,
        explanation: "Lotte ist bei der Suche im geheimnisvollen Labyrinth dabei."
      }
    ]
  },
  {
    id: "hunde-crew-2",
    series: "Die Hunde-Crew - Teil 2",
    title: "Das Gespenst vom Gartenschuppen",
    shortTitle: "Gartenschuppen",
    description: "Ein rätselhafter Spuk im Gartenschuppen bringt Lotte und ihre Hunde-Crew auf die Spur eines neuen Falls. Ein bebildertes Abenteuer auf 30 Seiten.",
    cover: "linear-gradient(145deg, #236c68, #78b97d)",
    coverImage: "assets/pages/hunde-crew-2/page-01.jpg",
    pdf: "assets/books/hunde-crew-2.pdf",
    pages: { path: "assets/pages/hunde-crew-2/page-", count: 30, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: []
  },
  {
    id: "hunde-crew-witzebuch",
    series: "Die drei Punkte & die Hunde-Crew",
    title: "Unser großes Witzebuch",
    shortTitle: "Witzebuch",
    description: "Witze mit den drei Punkten und der Hunde-Crew plus leere Sprechblasen für eigene Ideen. Ein 31-seitiges Lese- und Mitmachbuch.",
    cover: "linear-gradient(145deg, #6b3b91, #d982b5)",
    coverImage: "assets/pages/witzebuch/page-01.jpg",
    pdf: "assets/books/hunde-crew-witzebuch.pdf",
    pages: { path: "assets/pages/witzebuch/page-", count: 31, digits: 2, extension: ".jpg" },
    audio: null,
    available: true,
    quiz: [
      {
        question: "Wer erzählt in diesem Buch Witze?",
        answers: ["Die drei Punkte und die Hunde-Crew", "Nur Konrad Voss", "Eine Piratenmannschaft"],
        correct: 0,
        explanation: "Richtig - beide Teams sorgen gemeinsam für die Witze."
      },
      {
        question: "Was kannst du auf den Mitmachseiten selbst ergänzen?",
        answers: ["Eigene Sprechblasen und Witze", "Eine Landkarte", "Noten für ein Lied"],
        correct: 0,
        explanation: "Genau: Die leeren Sprechblasen warten auf deine eigenen Ideen."
      },
      {
        question: "Was ist der Lieblingssport der Hunde?",
        answers: ["Pfötball", "Tennis", "Schwimmen"],
        correct: 0,
        explanation: "Pfötball - so lautet die Pointe im Witzebuch."
      }
    ]
  }
];

export const bookById = (id) => books.find((book) => book.id === id);
