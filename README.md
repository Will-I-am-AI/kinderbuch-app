# Die drei Punkte - Unsere Bücherwelt

Mobile, statische und werbefreie Web-App für Kinderbücher. Sie bietet Buchauswahl, persönliches Regal, PDF-Reader, Quizfragen, freiwillige Detektivfälle, Punkte-Puzzle und zeitgesteuerte Saisonaktionen.

## Spielewelt und Botti in Version 10

- Der bisherige Startpunkt „Punkte-Puzzle“ heißt jetzt „Spielewelt“ und öffnet eine eigene Spielebibliothek.
- Das Punkte-Puzzle bleibt als erstes Spiel vollständig erhalten.
- „Lottes magische Labyrinthe“ bietet zwei Level, drei Leben, eine eigene Spielfigur mit Fantasienamen, drei Sternrätsel pro Level und freischaltbare Belohnungen.
- Im „Goldkugel-Abenteuer“ werden mit Finger oder Maus glatte, runde Tunnel durch eine zusammenhängende Sandfläche gegraben. Sechs physikalisch fallende Kugeln müssen an Felsen vorbei in den LKW rollen; Münzen, Level und zwei Booster werden lokal gespeichert.
- Botti schwebt als Wolken-Roboter über allen Bereichen. Der lokale Wissensspeicher hilft bei Rechenaufgaben, App-Navigation, Büchern und Spielen nach dem Prinzip „erst ein Tipp, dann ein weiterer Tipp, Lösung nur auf Wunsch“.
- Botti versendet keine Fragen. Für wirklich freie Wissensfragen, Spracheingabe, Aufgabenfotos und geräteübergreifende Hilfe wird später ein geschütztes Backend benötigt.

## Neues Buch in Version 9

- „Das geheimnisvolle Labyrinth“ ist als vollständiges 29-seitiges Abenteuer mit Mathilda, Emily, Katja und Lotte enthalten.
- Original-PDF, mobiler Seitenreader, echtes Cover und drei Quizfragen sind in der Bibliothek verfügbar.

## Neue Bücher in Version 8

- „Der Weihnachtsfall - Ellie und Amy sind verschwunden“ mit 31 Seiten.
- „Band 3 - Der Fluch des goldenen Skarabäus“ mit 18 Seiten.
- „Band 4 - Katjas geheimes Tagebuch“ als 29-seitige Sonderedition.
- Alle drei Geschichten enthalten Original-PDF, mobilen Seitenreader, Cover und jeweils drei Quizfragen.

## Neue Bücher in Version 7

- „Die Hunde-Crew - Lottes großer Fall“ ist jetzt als vollständiges 30-seitiges Buch mit PDF, mobilem Seitenreader, Cover und Lesequiz enthalten.
- „Die drei Punkte & die Hunde-Crew - Unser großes Witzebuch“ ist als 31-seitiges Lese- und Mitmachbuch mit eigenen Sprechblasen, PDF, Reader und Quiz enthalten.

## Neue Bausteine in Version 6

- Eigener Buchclub mit lokalem Beitritt, Kinderprofil, Beiträgen, Antworten und Sitzungsruf. Der Ruf zeigt für aktive Mitglieder auf diesem Gerät die dreifache „Wuff!“-Benachrichtigung.
- Separater Fanclub mit „Fan werden!“, Kinderprofil, Kommentaren, Antworten, einmaligen Likes, Fan-Sternen und Abzeichen.
- Profil-Assistent mit acht kindgerechten Avataren, Fantasienamen und Prüfung gegen private Angaben.
- Lesequiz-Rangliste für Monat, Gesamt und Freunde. Nur die Verbesserung des besten Ergebnisses je Buch bringt weitere Sterne; Pokalplätze und Datenschutz-Hinweise sind integriert.
- Kurze, selbst erzeugte Klänge sind ausschließlich opt-in, erklingen nur gelegentlich und lassen sich jederzeit stummschalten. Es gibt keine fremde Musikdatei und kein Autoplay.
- Beiträge werden lokal auf Kontaktdaten und Social-Media-Namen geprüft. Eine echte öffentliche Kinder-Community braucht zusätzlich serverseitige Moderation und Eltern-/Betreiberkonzept.

## Bereits vorhandene Bausteine

- Dunkelblaues 8×8-Block-Puzzle mit Reihen-/Spaltenauflösung, Bestwert und freischaltbaren Quiz-/Story-Belohnungen.
- Automatische Winter-/Advent-, Frühlings-/Oster-, Sommer- und Herbst-/Halloween-Motive bei unverändertem Grundlayout.
- Adventskalender nur im Dezember; Türchen werden tageweise freigegeben.
- Ostereiersuche an den 24 Tagen vor Ostersonntag, mit einem Versuch pro Tag und lokalem Osterkörbchen.
- Persönliches Bücherregal und zuletzt gelesene Bücher (nur im lokalen Browser gespeichert).
- Überspringbares Feedback ausschließlich nach dem Verlassen einer Geschichte: beim ersten und danach bei jedem fünften Verlassen.
- Figurenleitfaden für die normale „Die drei Punkte“-Bildwelt. Neue exakte Figurenbilder brauchen geprüfte Originalvorlagen; es werden keine ungeprüften Übereinstimmungen behauptet.

## Tests

`npm test` prüft Saisonlogik, Advent, das 24-Tage-Osterfenster, Puzzle-Reihen/-Spalten, Feedback-Taktung, faire Quizsterne, Fantasienamen und den Schutz vor Kontaktdaten in Beiträgen. `npm run check` prüft die JavaScript-Syntax.

## Lokale Demo und noch nötiges Backend

Die App ist weiterhin statisch. Clubprofile, Beiträge, Antworten, Likes, Sterne, Abzeichen und die Rangliste werden nur im Browser (`localStorage`) gespeichert. Die sichtbaren anderen Clubmitglieder und Ranglistenplätze sind klar gekennzeichnete Beispieldaten. Für echte geräteübergreifende Clubs werden noch Authentifizierung mit Eltern-/Alterskonzept, Datenbank, serverseitige Moderationswarteschlange, Melde-/Sperrfunktionen, Benachrichtigungsdienst, Freundesbeziehungen und eine datenschutzrechtlich geprüfte Rangliste benötigt.

## Bücher ergänzen

1. PDF nach `assets/books/` kopieren.
2. In `data/books.js` einen neuen Datensatz ergänzen.
3. Für `pdf` den relativen Dateipfad eintragen.
4. Für den mobilen Reader die PDF-Seiten als nummerierte JPG-Dateien unter `assets/pages/<buch-id>/` ablegen und `pages` eintragen.
5. Nur dann `audio` eintragen, wenn eine echte Audiodatei vorhanden ist.
6. Quizfragen werden pro Buch im Feld `quiz` verwaltet.

Beide Hunde-Crew-Fälle sind mit jeweils 30 Buchseiten und vollständiger PDF enthalten. Zusätzlich ist das 31-seitige Witzebuch verfügbar.

## Designvorlage

`assets/design/app-vorlage.png` ist das im Chat „Buchanfang schreiben“ bestätigte Mockup mit Anleitung statt Über-uns. Die App übernimmt dessen dunkelblaue Nachtgestaltung, goldene Menüschilder, hellblaue Buchkarten und echte Buchcover. Der Bildausschnitt im Startseitenkopf stammt unmittelbar aus dieser Vorlage. Hörbücher sind mangels echter Audiodateien weiterhin deaktiviert.

## Lokal ansehen

Die App braucht keinen Build-Schritt. Ein beliebiger statischer Webserver im Projektordner genügt, zum Beispiel `npx serve .`.

## Veröffentlichung

Die Dateien sind direkt für GitHub Pages geeignet. Quelle: Standardbranch, Stammverzeichnis (`/`).
