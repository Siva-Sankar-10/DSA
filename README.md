# Forma

Forma is an interactive field guide to algorithms and data structures. Each lesson pairs a concrete problem with a step-by-step trace, pseudocode, JavaScript and Python implementations, and complexity notes. Search, sorting, graph, grid, tree, dynamic programming, and other lessons each use a visualization suited to the idea being taught.

**Live site:** [siva-sankar-10.github.io/DSA](https://siva-sankar-10.github.io/DSA/)

## Run locally

This is a static site with no build step or runtime dependency. Open `index.html` in a browser, or serve this directory with any static file server.

## Publish with GitHub Pages

The workflow at `.github/workflows/pages.yml` deploys the static site whenever changes reach `main`. In repository settings, set Pages' build and deployment source to **GitHub Actions**. No build command is required.

Keep `index.html`, `app.js`, `styles.css`, and the workflow at the repository root. The live URL appears under **Settings → Pages** after the workflow completes.

## Deploy to Vercel

Import this repository and choose **Other** as the framework preset. Leave the build command empty and use the project root as the output directory.

## Lessons and interactions

The current 25-lesson catalogue covers searching, array techniques, sorting, recursion, dynamic programming, graph traversal, data structures, backtracking, intervals, bit operations, and complexity analysis. Lessons pair worked examples with step navigation, playback, code line highlighting, and JavaScript/Python implementations. The Grid Paths lesson animates a perspective board, shows the active cell equation and filled-cell count, and keeps earlier reasoning available as the trace advances. Experiment controls let you change a target, window or board size, graph start node, or sorting sample. Bookmarks and completed lessons are saved in the browser.

## Privacy and transport

The site has no account or backend. Lesson progress and bookmarks stay in this browser's local storage; the app does not send them to a server. GitHub Pages serves the site over HTTPS, and the page applies a Content Security Policy that blocks scripts and network connections beyond the local site. End-to-end encryption is not part of this architecture because there is no private user data being sent between users or to a service. The optional Google Fonts stylesheet/font files are fetched from Google to match the interface typography.

## Quality checks

Run the unit and integration checks with Node.js 18 or newer:

```sh
node --test tests/site-quality.test.cjs
```

The suite validates lesson catalogue completeness, explanation and pseudocode-step links, required page elements, Grid Paths recurrence and renderer output, Knapsack's worked optimum against an exhaustive check, and the Pages artifact hand-off.

Lessons are data entries in `app.js`. Add the explanation, pseudocode, implementations, complexity notes, and trace steps to the catalogue. Extend the visual renderer or trace builder when a new algorithm needs its own model; the site intentionally uses different diagrams for arrays, graphs, grids, trees, stacks, and other structures.

## Project structure

```text
index.html       Application shell and accessible controls
styles.css       Responsive visual system
app.js           Lesson catalogue, trace builders, and interactions
favicon.svg      Forma mark
vercel.json      Static hosting settings
.github/         GitHub Pages deployment workflow
```

## License

MIT. See [LICENSE](LICENSE).
