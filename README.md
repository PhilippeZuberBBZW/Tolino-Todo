# Mein Tagesplan – Tolino vision 4 HD

Eine statische, touchfreundliche Tagesplan-App für den Tolino vision 4 HD. Sie
verwendet kontrastreiche, selbst gezeichnete SVG-Symbole statt geräteabhängiger
Emojis. Es gibt keine externen Abhängigkeiten und keine Serveranbindung.

## Bedienung

- **Kinderansicht:** Tippe auf eine Symbolkachel, wenn der Schritt erledigt ist.
  Sie wird ausgeblendet und dauerhaft im Browserspeicher dieses Geräts
  gespeichert.
- **Bearbeiten:** Tippe auf **Bearbeiten**, um Symbole hinzuzufügen oder die
  Reihenfolge zu ändern. Die Kacheln selbst sind in diesem Modus nicht löschbar
  durch Antippen; zum Löschen dient ausschließlich die separate **×**-Taste.
- Mit **←** und **→** verschiebst du Kacheln. Tippe auf **Fertig**, um zur
  Kinderansicht zurückzukehren.
- Der Bearbeiten-Knopf ist auch die einzige Möglichkeit, entfernte Kacheln
  wieder hinzuzufügen.

Beim ersten Start erscheinen vier Symbole: Zähneputzen, Bett, Essen und Bücher.
Der Zustand wird unter `tolino-todo.tiles.v1` in `localStorage` gespeichert.
Der Browserspeicher ist an den jeweiligen Browser und das Gerät gebunden.

## Lokal starten

Öffne `index.html` direkt im Browser oder veröffentliche den Inhalt dieses
Ordners als statische Website. Kein Build-Schritt ist erforderlich.

## GitHub Pages

Die GitHub-Pages-Einstellung dieses Repositorys konnte aus dieser Umgebung
nicht per API geändert werden. Aktiviere sie in GitHub:

1. Öffne **Settings** → **Pages** im Repository
   [PhilippeZuberBBZW/Tolino-Todo](https://github.com/PhilippeZuberBBZW/Tolino-Todo/settings/pages).
2. Wähle unter **Build and deployment** bei **Source** die Option **Deploy from
   a branch**.
3. Wähle als Branch **main** und als Ordner **/(root)** und klicke **Save**.
4. Warte auf die Veröffentlichung. Die Website ist anschließend unter
   `https://philippezuberbbzw.github.io/Tolino-Todo/` erreichbar.
