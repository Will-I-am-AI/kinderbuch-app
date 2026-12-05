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
