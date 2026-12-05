export const DAY_MS = 24 * 60 * 60 * 1000;

export function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getSeason(date = new Date()) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === 12) return "advent";
  if ((month === 10 && day >= 15) || (month === 11 && day <= 2)) return "halloween";
  if (month === 12 || month <= 2) return "winter";
  if (month <= 5) return "spring";
  if (month <= 8) return "summer";
  return "autumn";
}

export function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

export function getEasterEvent(date = new Date()) {
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const easter = easterSunday(today.getFullYear());
  const start = new Date(easter.getTime() - 24 * DAY_MS);
  const day = Math.floor((today - start) / DAY_MS) + 1;
  return { active: day >= 1 && day <= 24, day, start, easter, year: today.getFullYear() };
}

export function adventStatus(date = new Date()) {
  const active = date.getMonth() === 11;
  return { active, year: date.getFullYear(), unlocked: active ? Math.min(date.getDate(), 24) : 0 };
}

export function completedLines(board, size = 8) {
  const rows = [];
  const columns = [];
  for (let row = 0; row < size; row += 1) {
    if (board.slice(row * size, row * size + size).every(Boolean)) rows.push(row);
  }
  for (let column = 0; column < size; column += 1) {
    let full = true;
    for (let row = 0; row < size; row += 1) full = full && Boolean(board[row * size + column]);
    if (full) columns.push(column);
  }
  return { rows, columns };
}

export function shouldAskForFeedback(exitCount) {
  return exitCount === 1 || (exitCount > 0 && exitCount % 5 === 0);
}

export function quizStars(score, total) {
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.max(0, Math.min(5, Math.round((score / total) * 5)));
}

export function fairQuizAward(previousBest = 0, score = 0, total = 0) {
  return Math.max(0, quizStars(score, total) - Math.max(0, previousBest));
}

export function validateNickname(value) {
  const nickname = String(value || "").trim().replace(/\s+/g, " ");
  if (nickname.length < 2 || nickname.length > 18) return { ok: false, message: "Der Spitzname braucht 2 bis 18 Zeichen." };
  if (!/^[\p{L}\p{N} ._-]+$/u.test(nickname)) return { ok: false, message: "Bitte nutze nur Buchstaben, Zahlen, Leerzeichen, Punkt, _ oder -." };
  if (/\b(vorname|nachname|adresse|straße|strasse|telefon|handy|schule)\b/i.test(nickname)) return { ok: false, message: "Bitte wähle einen Fantasienamen ohne private Angaben." };
  return { ok: true, value: nickname };
}

export function moderateChildPost(value) {
  const text = String(value || "").trim().replace(/\s+/g, " ");
  if (text.length < 2 || text.length > 280) return { ok: false, message: "Der Beitrag braucht 2 bis 280 Zeichen." };
  const privateData = /(\b\+?\d[\d /()-]{6,}\b|\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\b(?:instagram|tiktok|snapchat|whatsapp|discord)\b|\b\d{5}\s+[\p{L}-]+\b)/iu;
  if (privateData.test(text)) return { ok: false, message: "Private Kontaktdaten und Social-Media-Namen dürfen nicht veröffentlicht werden." };
  return { ok: true, value: text };
}
