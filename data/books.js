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
    description: "Lotte ermittelt mit ihrer Hunde-Crew. Die Buchdatei wird noch ergänzt.",
    cover: "linear-gradient(145deg, #be684b, #efb45e)",
    pdf: null,
    pages: null,
    audio: null,
    available: false,
    quiz: []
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
  }
];

export const bookById = (id) => books.find((book) => book.id === id);
