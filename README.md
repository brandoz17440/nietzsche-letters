# Nietzsche’s letters

A reading app for the letters of Friedrich Nietzsche, 1850 to 1889. A walker looks over a sea of fog at 38 summits, one for each year. Read by year, place, correspondent or full-text search, in English and German side by side.

It holds 3,092 letters, cards and drafts: every item by Nietzsche in the digital critical edition, and the letters to him that the edition carries for 1881 to 1884. Each one has an English translation.

## Run it

The site is plain HTML, CSS and JavaScript. It has no build step, no server code and no tracking.

- **GitHub Pages:** Settings, Pages, Deploy from a branch, `main`, `/ (root)`.
- **On your own computer:** `python3 -m http.server` in this folder, then open `http://localhost:8000`. Opening `index.html` as a file does not work, because browsers block a page opened that way from loading its data.

## What a reader saves

Bookmarks, notes, gleanings, portraits and settings stay in the reader’s browser. Nothing is sent anywhere. **Settings, Save a backup** writes them to a file, and **Add from a backup** brings them into another browser. Keep backup files and the key out of this repository.

## The English

Claude, Anthropic’s AI model, translated the letters from the German. These are machine translations and no one has checked them. Check the German before quoting. Words in square brackets are the translator’s additions.

To correct a translation, edit `data/en-<year>.json`. Each letter is a list of paragraphs, `[style, text]`, under its edition number.

## The mountains

Every summit is a year, and its height is the number of letters he wrote. The summit of 1881 follows the outline of Piz da la Margna from the shore of Lake Silvaplana. A lake shows below the trees in the summers he dated letters from Sils-Maria: 1881, then 1883 to 1888. Years in which a work of his appeared have a scene of their own, drawn in `works()` in `scene.js`. Tap one to read a line from the book. The lines are in `LINES` in `app.js`, from the old English translations on Project Gutenberg.

## Files

| Path | Holds |
| --- | --- |
| `data/<year>.json` | German text of the letters Nietzsche wrote |
| `data/in-<year>.json` | German text of the letters to him |
| `data/en-<year>.json` | English text |
| `data/index.json` | Date, place, recipient and heading of every letter |
| `app.js` | Views, reader, search, saved items |
| `scene.js`, `ascent.js`, `beyond.js` | The painted mountains and what lies past the last summit |
| `wind.js`, `piano.js` | Ambience |
| `data/channel.bin` | A private set of letters, encrypted (AES-256-GCM). The site opens it only with the owner’s key |

## Sources and licences

- **German text:** [Digitale Kritische Gesamtausgabe](https://www.nietzschesource.org/eKGWB/) (eKGWB), edited by Paolo D’Iorio, based on the critical text by Giorgio Colli and Mazzino Montinari. Released by Nietzsche Source under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
- **Life and works:** dated facts from [Nietzsche’s Life and Works](https://plato.stanford.edu/entries/nietzsche-life-works/), Stanford Encyclopedia of Philosophy.
- **Map:** Natural Earth, public domain.
- **Piano scores:** [Mutopia Project](https://www.mutopiaproject.org/), typeset by Magnus Lewis-Smith, Ying-Chun Liu, Ph. Raynaud, Chris Sawer and Rune Zedeler (CC0), and Ryan Prince (the Liszt, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- **Piano sound:** [Salamander Grand Piano](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), shortened.
- **Fonts:** Old Standard TT and Hanken Grotesk, SIL Open Font License.
