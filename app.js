import { books, bookById } from "./data/books.js?v=20261204-4";

const app = document.querySelector("#app");
const backButton = document.querySelector("#backButton");
const navButtons = [...document.querySelectorAll("[data-route]")];

let quizState = { bookId: null, index: 0, score: 0, locked: false };
let readerState = { bookId: null, page: 1 };

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function parseRoute() {
  const raw = location.hash.slice(1) || "home";
  const [name, id] = raw.split("/");
  return { name, id };
}

function go(route) {
  location.hash = route;
}

function bookCover(book, large = false) {
  if (book.coverImage) return `<img class="book-cover real-cover${large ? " large" : ""}" src="${book.coverImage}" alt="Cover: ${escapeHtml(book.title)}" />`;
  return `<div class="book-cover${large ? " large" : ""}" style="--cover:${book.cover}">
    <span>${escapeHtml(book.series)}</span>
    <strong>${escapeHtml(book.shortTitle)}</strong>
  </div>`;
}

function bookCard(book) {
  return `<button class="book-card" data-book="${book.id}">
    ${bookCover(book)}
    <span class="book-info">
      <h3>${escapeHtml(book.title)}</h3>
      <p>${escapeHtml(book.description)}</p>
      <span class="chips">
        <span class="chip ${book.available ? "" : "pending"}">${book.available ? "PDF verfügbar" : "Datei folgt"}</span>
        <span class="chip pending">Kein Hörbuch</span>
      </span>
    </span>
  </button>`;
}

function homeView() {
  const featured = books.find((book) => book.available);
  return `<section class="view home-view">
    <div class="hero" role="img" aria-label="Die drei Punkte: Drei Freundinnen in einer sternenklaren Abendlandschaft">
      <h1 class="visually-hidden">Die drei Punkte – Unsere Bücherwelt</h1>
    </div>
    <div class="action-grid" aria-label="Was möchtest du machen?">
      <button class="action-card" data-route="books"><span class="emoji">📖</span><strong>Bücher lesen</strong><small>Wähle deine Geschichte</small></button>
      <button class="action-card" data-route="audio"><span class="emoji">🎧</span><strong>Bücher hören</strong><small>Noch keine Audiodateien</small></button>
      <button class="action-card" data-route="quiz/${featured.id}"><span class="emoji">★</span><strong>Quiz spielen</strong><small>Teste dein Wissen</small></button>
      <button class="action-card" data-route="instructions"><span class="emoji">?</span><strong>Anleitung</strong><small>So funktioniert alles</small></button>
    </div>
    <div class="section-head"><h2>Neu in der Bücherwelt</h2><button class="text-button" data-route="books">Alle ansehen</button></div>
    <div class="book-list">${books.map(bookCard).join("")}</div>
    <p class="version-label">Chatdesign · Stand 04.12.2026 · Version 4</p>
  </section>`;
}

function booksView() {
  return `<section class="view">
    <p class="eyebrow">Buchauswahl</p>
    <h1>Welchen Fall liest du heute?</h1>
    <p class="lead">Tippe ein Buch an, um Details, Lesefunktion und Quiz zu öffnen.</p>
    <div class="book-list">${books.map(bookCard).join("")}</div>
  </section>`;
}

function detailView(book) {
  if (!book) return notFoundView();
  return `<section class="view">
    <div class="detail-hero">
      ${bookCover(book, true)}
      <div><p class="eyebrow">${escapeHtml(book.series)}</p><h1>${escapeHtml(book.title)}</h1></div>
    </div>
    <p class="lead" style="margin-top:24px">${escapeHtml(book.description)}</p>
    <div class="detail-actions">
      <button class="primary-action" data-action="read" data-id="${book.id}" ${book.pdf ? "" : "disabled"}><span>📖 Lesen</span><span>→</span></button>
      <button class="primary-action secondary" disabled title="Es wurde keine echte Audiodatei gefunden"><span>🎧 Hören</span><span>Noch nicht verfügbar</span></button>
      <button class="primary-action secondary" data-action="quiz" data-id="${book.id}" ${book.quiz.length ? "" : "disabled"}><span>★ Quiz</span><span>${book.quiz.length ? "Starten" : "Folgt"}</span></button>
    </div>
    ${book.pdf ? "" : `<p class="notice">Dieses Buch ist bald auch hier lesbar. Die Buchdatei wird noch ergänzt.</p>`}
    <p class="notice"><strong>Hörbuch:</strong> Für dieses Buch liegt keine echte Audiodatei vor. Deshalb bleibt Hören bewusst deaktiviert.</p>
  </section>`;
}

function readerView(book) {
  if (!book) return notFoundView();
  if (!book.pdf || !book.pages) return `<section class="view"><h1>Noch nicht lesbar</h1><p class="notice">Die PDF zu diesem Buch muss noch ergänzt werden.</p><button class="primary-action" data-book="${book.id}">Zurück zum Buch</button></section>`;
  if (readerState.bookId !== book.id) readerState = { bookId: book.id, page: 1 };
  const { page } = readerState;
  const pageFile = `${book.pages.path}${String(page).padStart(book.pages.digits, "0")}${book.pages.extension}`;
  return `<section class="reader-view">
    <div class="reader-header"><p class="eyebrow">Jetzt lesen</p><h2>${escapeHtml(book.title)}</h2></div>
    <div class="book-page-wrap"><img class="book-page" src="${pageFile}" alt="Buchseite ${page} von ${book.pages.count}" /></div>
    <div class="reader-controls" aria-label="Seitennavigation">
      <button data-action="previous-page" ${page <= 1 ? "disabled" : ""}>← Zurück</button>
      <strong>Seite ${page} / ${book.pages.count}</strong>
      <button data-action="next-page" ${page >= book.pages.count ? "disabled" : ""}>Weiter →</button>
    </div>
    <a class="download-link" href="${book.pdf}" download>Gesamtes Buch als PDF herunterladen</a>
  </section>`;
}

function audioView() {
  return `<section class="view"><p class="eyebrow">Bücher hören</p><h1>Hier wird bald vorgelesen</h1><p class="lead">Unsere Hörbücher sind noch nicht verfügbar. Bis dahin kannst du die Geschichten selbst lesen und die Fälle im Quiz lösen.</p><button class="primary-action" data-route="books">Buch auswählen →</button></section>`;
}

function quizView(book) {
  if (!book || !book.quiz.length) return `<section class="view"><h1>Quiz folgt</h1><p class="notice">Zu diesem Buch sind noch keine überprüfbaren Quizfragen vorhanden.</p></section>`;
  if (quizState.bookId !== book.id) quizState = { bookId: book.id, index: 0, score: 0, locked: false };
  if (quizState.index >= book.quiz.length) return scoreView(book);
  const item = book.quiz[quizState.index];
  const progress = (quizState.index / book.quiz.length) * 100;
  return `<section class="view">
    <p class="eyebrow">Quiz zu ${escapeHtml(book.shortTitle)}</p>
    <h1>Frage ${quizState.index + 1} von ${book.quiz.length}</h1>
    <div class="quiz-progress" aria-label="Quiz-Fortschritt"><i style="width:${progress}%"></i></div>
    <div class="quiz-card">
      <h2>${escapeHtml(item.question)}</h2>
      <div class="answers">${item.answers.map((answer, index) => `<button class="answer" data-answer="${index}">${escapeHtml(answer)}</button>`).join("")}</div>
      <p class="feedback" aria-live="polite"></p>
    </div>
  </section>`;
}

function scoreView(book) {
  return `<section class="view"><div class="quiz-card score"><div class="score-mark">${quizState.score}/${book.quiz.length}</div><p class="eyebrow">Geschafft!</p><h1>Dein Ergebnis</h1><p class="lead">${quizState.score === book.quiz.length ? "Punktlandung - alles richtig!" : "Gut gemacht. Beim nächsten Versuch kennst du noch mehr Antworten."}</p><button class="primary-action" data-action="restart-quiz" data-id="${book.id}"><span>Noch einmal spielen</span><span>↻</span></button></div></section>`;
}

function instructionsView() {
  return `<section class="view"><p class="eyebrow">Anleitung</p><h1>So geht's</h1><p class="lead">In wenigen Schritten findest du dein Buch und startest dein Abenteuer.</p>
    <div class="steps">
      <div class="step"><h3>Buch auswählen</h3><p>Tippe auf „Bücher lesen“ oder unten auf „Bücher“ und wähle ein Cover aus.</p></div>
      <div class="step"><h3>Lesen</h3><p>Tippe in der Buchansicht auf „Lesen“. Im Reader kannst du blättern und zoomen.</p></div>
      <div class="step"><h3>Quiz spielen</h3><p>Tippe die Antwort an, die du für richtig hältst. Am Ende siehst du deine Punkte.</p></div>
      <div class="step"><h3>Hören</h3><p>Die Hörfunktion wird erst aktiv, wenn eine echte Audiodatei zum Buch vorhanden ist.</p></div>
    </div>
  </section>`;
}

function notFoundView() {
  return `<section class="view"><h1>Seite nicht gefunden</h1><button class="primary-action" data-route="home">Zur Startseite</button></section>`;
}

function render() {
  const route = parseRoute();
  const book = route.id ? bookById(route.id) : null;
  const views = {
    home: homeView,
    books: booksView,
    book: () => detailView(book),
    reader: () => readerView(book),
    audio: audioView,
    quiz: () => quizView(book),
    instructions: instructionsView
  };
  app.innerHTML = (views[route.name] || notFoundView)();
  document.body.dataset.view = route.name;
  backButton.hidden = route.name === "home";
  document.querySelectorAll(".bottom-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === route.name || (route.name === "book" && button.dataset.route === "books"));
  });
  window.scrollTo({ top: 0, behavior: "instant" });
  app.focus({ preventScroll: true });
}

document.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) return go(routeButton.dataset.route);

  const bookButton = event.target.closest("[data-book]");
  if (bookButton) return go(`book/${bookButton.dataset.book}`);

  const action = event.target.closest("[data-action]");
  if (action?.dataset.action === "read") return go(`reader/${action.dataset.id}`);
  if (action?.dataset.action === "quiz") {
    quizState = { bookId: action.dataset.id, index: 0, score: 0, locked: false };
    return go(`quiz/${action.dataset.id}`);
  }
  if (action?.dataset.action === "restart-quiz") {
    quizState = { bookId: action.dataset.id, index: 0, score: 0, locked: false };
    return render();
  }
  if (action?.dataset.action === "previous-page") {
    readerState.page = Math.max(1, readerState.page - 1);
    return render();
  }
  if (action?.dataset.action === "next-page") {
    const currentBook = bookById(readerState.bookId);
    readerState.page = Math.min(currentBook.pages.count, readerState.page + 1);
    return render();
  }

  const answer = event.target.closest("[data-answer]");
  if (!answer || quizState.locked) return;
  const currentBook = bookById(quizState.bookId);
  const item = currentBook.quiz[quizState.index];
  const selected = Number(answer.dataset.answer);
  quizState.locked = true;
  if (selected === item.correct) quizState.score += 1;
  document.querySelectorAll(".answer").forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    else if (index === selected) button.classList.add("wrong");
  });
  document.querySelector(".feedback").textContent = selected === item.correct ? item.explanation : `Fast! ${item.explanation}`;
  setTimeout(() => { quizState.index += 1; quizState.locked = false; render(); }, 1150);
});

backButton.addEventListener("click", () => history.back());
window.addEventListener("hashchange", render);
render();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
    .then((registration) => registration.update()).catch(() => {});
}
