const compact = (value) => String(value || "").trim().replace(/\s+/g, " ");

function mathHelp(question) {
  const match = compact(question).replaceAll(",", ".").match(/(-?\d+(?:\.\d+)?)\s*([+\-×x*:÷/])\s*(-?\d+(?:\.\d+)?)/);
  if (!match) return null;
  const left = Number(match[1]);
  const operator = match[2];
  const right = Number(match[3]);
  let answer;
  let hint;
  if (operator === "+") {
    answer = left + right;
    hint = `Zerlege ${right} in Zehner und Einer. Rechne zuerst ${left} plus den Zehnerteil.`;
  } else if (operator === "-") {
    answer = left - right;
    hint = `Ziehe zuerst den Zehnerteil von ${right} ab und danach den Rest.`;
  } else if (["×", "x", "*", ":", "÷", "/"].includes(operator)) {
    if ([":", "÷", "/"].includes(operator) && right === 0) {
      return { title: "Das geht nicht", hint: "Durch null kann man nicht teilen.", nextHint: "Wähle eine andere Zahl als Teiler.", answer: "Keine Lösung" };
    }
    answer = ["×", "x", "*"].includes(operator) ? left * right : left / right;
    hint = ["×", "x", "*"].includes(operator)
      ? `Denke an ${right} gleich große Gruppen mit jeweils ${left}.`
      : `Überlege, wie oft ${right} in ${left} hineinpasst.`;
  }
  return {
    title: "Rechnen mit Botti",
    hint,
    nextHint: `Schreibe einen Zwischenschritt auf und prüfe ihn mit der Umkehraufgabe.`,
    answer: Number.isInteger(answer) ? String(answer) : String(Math.round(answer * 100) / 100)
  };
}

export function bottiAnswer(question, context = {}) {
  const text = compact(question);
  const lower = text.toLocaleLowerCase("de");
  if (!text) return { title: "Ich höre zu", hint: "Schreib mir deine Frage in das Feld.", nextHint: "Du kannst mich zu Büchern, Spielen, Rechnen oder Wissen fragen.", answer: "" };
  const math = mathHelp(text);
  if (math) return math;
  if (/labyrinth|verlaufen|sternrätsel/.test(lower)) return { title: "Labyrinth-Tipp", hint: "Merke dir Kreuzungen und sammle zuerst alle drei Sterne.", nextHint: "Wenn ein Weg endet, gehe bis zur letzten Kreuzung zurück und wähle dort den anderen Weg.", answer: "Das Ziel öffnet sich, sobald alle drei Sternrätsel gelöst sind." };
  if (/goldkugel|sand|lkw|graben|kugel/.test(lower)) return { title: "Goldkugel-Tipp", hint: "Grabe breite, glatte Kurven statt steiler Kanten.", nextHint: "Führe die Tunnel unter den Kugeln langsam zum LKW und umgehe die dunklen Felsen.", answer: "Alle sechs Kugeln müssen im LKW landen." };
  if (/punkte.?puzzle|reihe|spalte/.test(lower)) return { title: "Punkte-Puzzle-Tipp", hint: "Halte die Mitte möglichst frei und denke an ganze Reihen und Spalten.", nextHint: "Lege lange Teile zuerst an einen Rand und spare kleine Lücken für Einzelpunkte.", answer: "Volle Reihen und Spalten lösen sich auf." };
  if (/wo.*(buch|geschichte)|bibliothek|lesen/.test(lower)) return { title: "Bücher finden", hint: "Öffne unten „Bücher“ oder auf der Startseite „Bücher lesen“.", nextHint: "Mit dem Stern stellst du eine Geschichte in dein persönliches Regal.", answer: "In der Bibliothek findest du alle acht Bücher und ihre Quizfragen." };
  if (/lotte/.test(lower)) return { title: "Lotte", hint: "Lotte ist der weiße Hund mit dem pinken Geschirr.", nextHint: "Sie begleitet die drei Punkte bei mehreren Fällen und ist auch in der Spielewelt dabei.", answer: "Du findest Lotte in Büchern, Quizfragen und im Labyrinth." };
  if (/warum.*himmel.*blau/.test(lower)) return { title: "Warum ist der Himmel blau?", hint: "Sonnenlicht besteht aus vielen Farben. Die Luft verteilt blaues Licht besonders stark.", nextHint: "Darum kommt tagsüber aus vielen Richtungen mehr blaues Licht bei unseren Augen an.", answer: "Die Streuung des Sonnenlichts in der Atmosphäre lässt den Himmel blau wirken." };
  if (/erde.*(sonne|planet)|planet.*erde/.test(lower)) return { title: "Unsere Erde", hint: "Die Erde ist ein Planet und bewegt sich um die Sonne.", nextHint: "Für eine Runde braucht sie ungefähr ein Jahr.", answer: "Die Erde ist der dritte Planet von der Sonne." };
  if (/englisch|übersetz/.test(lower)) return { title: "Sprach-Tipp", hint: "Nenne mir ein einzelnes deutsches oder englisches Wort, das du üben möchtest.", nextHint: "Baue das Wort danach in einen kurzen eigenen Satz ein.", answer: "Die freie Übersetzung vieler Sätze braucht später den sicheren Online-Wissensdienst." };
  return {
    title: `Botti denkt mit${context.grade ? ` · ${context.grade}` : ""}`,
    hint: "Ich kenne diese freie Frage in der Offline-Version noch nicht sicher. Zerlege sie in eine kleinere Frage: Wer, was, wann, wo oder warum?",
    nextHint: "Schau in einem passenden Buch nach oder frage eine erwachsene Vertrauensperson. So vermeiden wir erfundene Antworten.",
    answer: "Für wirklich freie Wissensfragen braucht Botti später einen geschützten Online-Wissensdienst. Deine Frage wurde nicht versendet."
  };
}

