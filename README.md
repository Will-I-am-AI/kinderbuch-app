# Die drei Punkte - Unsere Bücherwelt

Mobile, statische Web-App für Kinderbücher. Sie bietet Buchauswahl, Buchdetails, einen PDF-Reader, Quizfragen mit Auswertung und eine Anleitung.

## Bücher ergänzen

1. PDF nach `assets/books/` kopieren.
2. In `data/books.js` einen neuen Datensatz ergänzen.
3. Für `pdf` den relativen Dateipfad eintragen.
4. Für den mobilen Reader die PDF-Seiten als nummerierte JPG-Dateien unter `assets/pages/<buch-id>/` ablegen und `pages` eintragen.
5. Nur dann `audio` eintragen, wenn eine echte Audiodatei vorhanden ist.
6. Quizfragen werden pro Buch im Feld `quiz` verwaltet.

Hunde-Crew Teil 2 wurde aus dem Originalchat importiert: 30 Buchseiten und die vollständige PDF. Teil 1 ist angelegt; dessen Datei wird noch ergänzt.

## Designvorlage

`assets/design/app-vorlage.png` ist das im Chat „Buchanfang schreiben“ bestätigte Mockup mit Anleitung statt Über-uns. Die App übernimmt dessen dunkelblaue Nachtgestaltung, goldene Menüschilder, hellblaue Buchkarten und echte Buchcover. Der Bildausschnitt im Startseitenkopf stammt unmittelbar aus dieser Vorlage. Hörbücher sind mangels echter Audiodateien weiterhin deaktiviert.

## Lokal ansehen

Die App braucht keinen Build-Schritt. Ein beliebiger statischer Webserver im Projektordner genügt, zum Beispiel `npx serve .`.

## Veröffentlichung

Die Dateien sind direkt für GitHub Pages geeignet. Quelle: Standardbranch, Stammverzeichnis (`/`).
