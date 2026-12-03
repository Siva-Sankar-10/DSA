# Forma

Forma is a small, visual field guide to data structures and algorithms. It pairs an explanation with a trace you can step through, pseudocode, language examples, and complexity notes.

## Run locally

This is a static site: no build step, runtime dependency, or environment variable is needed. Open `index.html` in a browser, or serve this directory with any static file server.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. Once the site files are at the repository root, push to the `main` branch. In the repository settings, open **Pages** and set the source to **GitHub Actions**. The workflow publishes the static site; no build command or hosting account is needed.

To add the site to the supplied empty `DSA` repository, upload the **contents** of this directory so that `index.html` and `.github` are at the repository root. After the first successful workflow run, GitHub Pages shows the published address under **Settings → Pages**. The workflow also runs for future pushes to `main`.

## Deploy to Vercel (optional)

Import the repository in Vercel and set the project root to the directory containing `index.html`. Leave the framework preset as **Other**. There is no build command; the output directory is the project root.

To make this directory the root of a repository, move its contents to the repository root before importing it. To deploy as a monorepo project, keep the directory and use `dsa-learning-site` as the Vercel root directory.

## Lessons

The current library covers searching, sorting, recursion, graph traversal, core data structures, dynamic programming, and growth analysis. It is a curated starting set rather than an exhaustive catalogue of every algorithm.

Lesson content and trace builders live in `app.js`. Each lesson entry contains its explanation, pseudocode, JavaScript and Python implementations, complexity notes, and a trace kind. Add an entry to `lessons`, then extend `buildTrace()` when the new lesson needs a custom animation. The interface creates the library navigation from that catalogue.

The visualiser supports editable numeric input, step-by-step and timed playback, playback speed, keyboard navigation (← / →), lesson search (/), bookmarks saved in local storage, and direct links using hash routes.

## Project structure

```text
index.html       Application shell and accessible controls
styles.css       Responsive visual system
app.js           Lesson catalogue and trace engine
favicon.svg      Forma mark
vercel.json      Static hosting settings
.github/         GitHub Pages deployment workflow
```

## License

MIT. See [LICENSE](LICENSE).
