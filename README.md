# Riemann Hypothesis Proof Map

An interactive, top-down map of the argument: start with the Riemann hypothesis and follow its supporting results and assumptions. Advanced results are taken as inputs; the connecting deductions are explained in English with rendered mathematics.

[Open the map](https://prinwinter.github.io/rh-proof-map/)

## Development

The site is plain HTML, CSS and JavaScript in `rh-map/dist`. There is no build step or package installation.

To preview it with Python:

```sh
python -m http.server 8000 --directory rh-map/dist
```

Open `http://localhost:8000`.

- `index.html`: page structure, introduction and source information
- `map-data.js`: main statements and dependencies
- `lessons.js`: explanations and assumed supporting results
- `map.js`: rendering, navigation and mathematics
- `map.css`: layout and styles

## Deployment

Pushing to `main` runs `.github/workflows/pages.yml`, which publishes only `rh-map/dist` to GitHub Pages. Pages uses **GitHub Actions** as its publishing source. The workflow can also be run manually from the Actions tab.

## Source and scope

The walkthrough follows Michael O. Rubinstein's *An outline of the shortened proof of the Riemann Hypothesis*, version 1.5 (27 November 2026), and is conditional on its stated inputs. See the in-app source panel for the original document.

KaTeX is bundled locally. Its license and provenance are in `rh-map/dist/vendor/katex`. Local tools, downloaded research material, deployment archives and hosting credentials are excluded from the repository.
