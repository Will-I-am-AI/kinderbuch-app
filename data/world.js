export const characterContinuity = [
  { name: "Mathilda", look: "langes, hellblondes, fast glattes Haar" },
  { name: "Emily", look: "sehr hellblondes, leicht lockiges Haar" },
  { name: "Katja", look: "dunkle Haut und braunes, leicht welliges Haar" },
  { name: "Lotte", look: "weißer Hund mit pinkem Geschirr" },
  { name: "Ellie", look: "weißer, stark lockiger Hund mit lila Geschirr; kein Pudel" },
  { name: "Amy", look: "schwarz-weißer Hund" }
];

export const detectiveCases = [
  {
    id: "bibliothek",
    title: "Die verschwundene Buchseite",
    intro: "In der Schulbibliothek fehlt genau eine Seite. Neben dem Regal liegen Glitzer, ein nasser Pfotenabdruck und roter Wollfaden.",
    hint: "Nicht jede Spur gehört zum Fall. Was kann direkt aus einem Bastelheft stammen?",
    question: "Wo sollten die drei Punkte zuerst nachfragen?",
    answers: ["In der Bastel-AG", "Beim Bademeister", "In der Fahrradwerkstatt"],
    correct: 0,
    solution: "Der Glitzer und der rote Wollfaden führen zur Bastel-AG. Dort wurde die Seite versehentlich als Vorlage benutzt."
  },
  {
    id: "kuchen",
    title: "Der Fall der leeren Kuchenplatte",
    intro: "Der Schokokuchen ist weg. Das Fenster ist geschlossen, auf dem Tisch liegt ein sauber gefaltetes Geschirrtuch und im Flur klebt Schokolade an einem niedrigen Türgriff.",
    hint: "Die Höhe der Spur verrät, wer an den Griff gekommen sein könnte.",
    question: "Welche Spur ist am wichtigsten?",
    answers: ["Das geschlossene Fenster", "Die Schokolade am niedrigen Griff", "Das gefaltete Tuch"],
    correct: 1,
    solution: "Die Schokolade am niedrigen Griff zeigt den Weg aus der Küche. Der Kuchen wurde nicht durchs Fenster getragen."
  }
];

export const puzzleRewards = [
  { points: 250, id: "quiz", title: "Lesequiz-Bonus", text: "Du hast einen Extra-Tipp für jedes Buchquiz freigeschaltet." },
  { points: 750, id: "story", title: "Mini-Story", text: "Im Mondlicht entdecken die drei Punkte eine Spur aus drei goldenen Kreisen – und folgen ihr bis zur alten Gartenpforte." },
  { points: 1500, id: "badge", title: "Detektiv-Abzeichen", text: "Abzeichen „Punkte-Profi“ freigeschaltet." }
];

export const adventRewards = ["Goldener Lesestern", "Geheimschrift", "Winter-Lesezeichen", "Detektivwitz", "Schneeflocken-Abzeichen", "Quiz-Tipp"];
export const easterRewards = ["Buntes Ei", "Hasen-Abzeichen", "Frühlings-Lesezeichen", "Quiz-Tipp", "Goldenes Osterei", "Mini-Rätsel"];
