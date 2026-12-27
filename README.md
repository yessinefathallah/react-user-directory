# React User Directory

[Deutsch](#deutsch) · [English](#english)

## Deutsch

Die App lädt Beispielprofile von [JSONPlaceholder](https://jsonplaceholder.typicode.com/users). Gib einen Teil eines Namens ein, um die Liste zu filtern. Mit **Show website** kannst du die Website einer Person einblenden.

Die Suche läuft direkt im Browser und ignoriert Groß- und Kleinschreibung. Die App zeigt an, ob sie noch lädt, das Verzeichnis leer ist oder die Suche keine Treffer ergibt. Schlägt die Anfrage fehl, kannst du sie mit **Try again** wiederholen.

### Technik und Start

Die App verwendet JavaScript, React, Axios, CSS und Vite. Du brauchst Node.js ab Version 22.12, npm und eine Internetverbindung. Führe im Projektordner diese Befehle aus.

```sh
npm ci
npm run dev
```

Öffne die lokale Adresse, die Vite im Terminal anzeigt. Du brauchst keinen API-Schlüssel. Mit `npm run lint` prüfst du den Code, mit `npm run build` erstellst du die Produktionsversion.

### Was ich gelernt habe

Ich habe gelernt, beim Laden von API-Daten unterschiedliche Zustände gezielt zu behandeln. Dazu gehören die Wartezeit, eine leere Liste und Fehler. Außerdem habe ich die Filterlogik von der Darstellung der Ergebnisse getrennt.

## English

The app loads sample profiles from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users). Type part of a name to filter the list. Select **Show website** to reveal a person's website.

Search runs in the browser and ignores letter case. The app distinguishes between loading, an empty directory and a search with no matches. If the request fails, select **Try again** to retry.

### Technology and setup

The app uses JavaScript, React, Axios, CSS and Vite. You need Node.js 22.12 or later, npm and an internet connection. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No API key is required. Use `npm run lint` to check the code and `npm run build` to create a production build.

### What I learned

Fetching a user directory from an API taught me to handle loading, empty and error states explicitly in React. I also learned to keep filtering separate from rendering the results.
