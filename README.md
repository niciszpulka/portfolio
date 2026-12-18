# katarzyna nitka · portfolio

An interactive version of my Canva portfolio, built as a plain static site (HTML, CSS and JavaScript, no build step) so it can be hosted on GitHub Pages.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | page structure: hero, about, work, contact |
| `css/style.css` | all styling and animations (the indigo is `--ink` at the top) |
| `js/projects.js` | **all project text and image lists**: edit this to change content |
| `js/main.js` | interactivity: category tabs, project cards, image gallery pop-up |
| `images/about/` | the about-me photo |
| `images/projects/` | project images |

## Swapping in original photos

The images in `images/` are placeholders cut out of the Canva PDF export. To replace one, drop a new file into the same folder **with the same file name** (e.g. `images/projects/poster-3.jpg`). To use a different name or add more pictures to a project, edit the `images` list for that project in `js/projects.js`.

## Preview locally

```
python3 -m http.server
```
then open http://localhost:8000.

## Publishing (when ready)

Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)`.
