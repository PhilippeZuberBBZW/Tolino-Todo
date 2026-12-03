# Tolino-Todo

Erstelle für das öffentliche GitHub-Repository
https://github.com/PhilippeZuberBBZW/Tolino-Todo
eine Webanwendung für einen Tolino vision 4 HD.

Anforderungen:

1. Lege eine statische Webanwendung auf dem Branch „main“ an:
   - index.html
   - styles.css
   - app.js
   - README.md

2. Kinderansicht:
   - Zeige ausschließlich große, beschriftungslose Icon-Kacheln.
   - Beim Antippen einer Kachel soll sie verschwinden.
   - Das Verschwinden muss dauerhaft sein und deshalb im localStorage gespeichert werden.
   - Keine Texteingabe in der Kinderansicht.
   - Die App soll touchfreundlich und für den E-Ink-Bildschirm stark kontrastiert sein.

3. Bearbeiten-Modus:
   - Füge einen gut sichtbaren „Bearbeiten“-Knopf hinzu.
   - Im Bearbeiten-Modus können Eltern zusätzliche Icon-Kacheln hinzufügen.
   - Stelle eine kleine Auswahl fertiger Unicode-/Emoji-Icons bereit.
   - Es ist keine Texteingabe nötig.
   - Kacheln können im Bearbeiten-Modus entfernt werden.
   - Die Reihenfolge kann mit „links“-/„rechts“-Knöpfen oder mit einfachen Pfeil-Knöpfen geändert werden.
   - Ein „Fertig“-Knopf beendet den Bearbeiten-Modus.
   - Das Bearbeiten darf nicht versehentlich Kacheln löschen.

4. Standardinhalt:
   - Beim ersten Öffnen mindestens vier Beispiel-Kacheln anzeigen.
   - Beispiele: Zähne putzen, Bett, Essen, Bücher.
   - Verwende ausschließlich Icon-Darstellungen.

5. Technik:
   - Verwende möglichst reines HTML, CSS und JavaScript.
   - Keine externen JavaScript- oder CSS-Abhängigkeiten.
   - Keine Serveranbindung.
   - Verwende localStorage unter einem eindeutigen Schlüssel.
   - Die Dateien müssen auch auf einem älteren Browser des Tolino funktionieren.
   - Keine Emojis verwenden, deren Darstellung zu stark von der Schrift des Geräts abhängt.
   - Bevorzugt: schlichtes, gut erkennbare Unicode-Symbole.

6. GitHub Pages:
   - Aktiviere GitHub Pages für das Repository.
   - Verwende als Quelle den Branch „main“ und den Ordner „/ (root)“.
   - Wenn GitHub Pages nicht per API aktiviert werden kann, gib mir die exakten Einstellungen oder Schritte an.

7. Abschließende Prüfung:
   - Prüfe, ob alle Dateien committed wurden.
   - Prüfe, ob die Seite lokal technisch korrekt lädt.
   - Prüfe mindestens die folgenden Abläufe:
     - Kachel antippen und dauerhaft entfernen
     - Seite neu laden
     - Bearbeiten-Modus öffnen
     - Icon hinzufügen
     - Icon entfernen
     - Reihenfolge ändern
     - Bearbeiten-Modus verlassen
   - Aktualisiere README.md mit Beschreibung und kurzer Bedienungsanleitung.