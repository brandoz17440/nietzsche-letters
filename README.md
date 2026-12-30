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

The English is a machine translation from the German, and no one has checked it. Check the German before quoting. Words in square brackets are the translator’s additions.

To correct a translation, edit `data/en-<year>.json`. Each letter is a list of paragraphs, `[style, text]`, under its edition number.

## The mountains

Every summit is a year, and its height is the number of letters he wrote. The country follows the places in the letters: each summit is the summer of its year, and each valley is the winter between two. He looks down on it from his crag, so nothing in the valley reaches the height of his eye. One stretch of water runs along the whole walk, as river, lake or sea, with the towns he lived in on the far bank. The hills stay low and wooded until 1877, when he turned to the Alps. The one exception to the calendar is 1889, where Turin stands under the summit because his letters stop in January.

Towns, their positions and the lie of the land are in `TOWNS` and `LAND` in `scene.js`, and the towns are small models in `shores()`, laid out in plan and seen from thirty degrees above. Some details come from the time: Naumburg's cathedral lacks its south-west tower, which was finished in 1884, and St. Moritz still has the church beside its leaning tower. The summit of 1881 follows the outline of Piz da la Margna, with the stone near Surlej on the shore.

In a year when a book of his appeared, the caption names it and the notebook behind his back gives off a small light. Tap him to read a line from the book, and tap again for the next. The titles are in `BOOKS` and the lines in `LINES` in `app.js`. The German follows the critical edition on Nietzsche Source. At 1889 wisps of light drift from him to the right, toward the walk past the last letter.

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
| `sfx.js` | Sound effects for moving about, off until switched on in Settings |
| `data/channel.bin` | A private set of letters, encrypted (AES-256-GCM). The site opens it only with the owner’s key |

## The iPhone app

`ios/` holds an iPhone app made from this site, without the private letters. [ios/README.md](ios/README.md) explains how to upload it to Apple.

## Sources and licences

- **German text:** [Digitale Kritische Gesamtausgabe](https://www.nietzschesource.org/eKGWB/) (eKGWB), edited by Paolo D’Iorio, based on the critical text by Giorgio Colli and Mazzino Montinari. Released by Nietzsche Source under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
- **Life and works:** dated facts from [Nietzsche’s Life and Works](https://plato.stanford.edu/entries/nietzsche-life-works/), Stanford Encyclopedia of Philosophy.
- **Map:** Natural Earth, public domain.
- **Piano scores:** [Mutopia Project](https://www.mutopiaproject.org/), typeset by Magnus Lewis-Smith, Ying-Chun Liu, Ph. Raynaud, Chris Sawer and Rune Zedeler (CC0), and Ryan Prince (the Liszt, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- **Piano sound:** [Salamander Grand Piano](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), shortened.
- **Fonts:** Old Standard TT and Hanken Grotesk, SIL Open Font License.
