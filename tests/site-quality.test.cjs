const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const app = fs.readFileSync('app.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const studioCss = fs.readFileSync('studio.css', 'utf8');
const workflow = fs.readFileSync('.github/workflows/pages.yml', 'utf8');

function loadLessons() {
  const start = app.indexOf('const lessons=[');
  const end = app.indexOf('\n];', start) + 2;
  assert.ok(start >= 0 && end > start, 'lesson catalogue must be present');
  const source = app.slice(start, end).replace('const lessons=', 'lessons=');
  const context = {
    step: (title, tag, copy, caption, state, line = 1) => ({ title, tag, copy, caption, state, line }),
    lesson: (id, title, group, topic, kind, subtitle, idea, pseudo, js, py, complexity, steps, extra = {}) => ({
      id, title, group, topic, kind, subtitle, idea, pseudo, js, py, complexity, steps, ...extra,
    }),
  };
  return vm.runInNewContext(`${source}; lessons;`, context);
}

const lessons = loadLessons();

test('catalogue has distinct, complete lesson records', () => {
  assert.equal(lessons.length, 25);
  assert.equal(new Set(lessons.map((item) => item.id)).size, lessons.length);
  for (const item of lessons) {
    assert.ok(item.title && item.subtitle && item.idea && item.example, `${item.id} has context`);
    assert.ok(item.pseudo && item.js && item.py, `${item.id} has pseudocode and both implementations`);
    assert.ok(Array.isArray(item.complexity) && item.complexity.length >= 2, `${item.id} explains complexity`);
    assert.ok(item.steps.length >= 3, `${item.id} is taught in multiple steps`);
  }
});

test('every trace step links an explanation, caption, state, and pseudocode line', () => {
  for (const item of lessons) {
    const lineCount = item.pseudo.split('\n').length;
    item.steps.forEach((trace, index) => {
      assert.ok(trace.title && trace.tag && trace.copy && trace.caption, `${item.id} step ${index + 1} has narrative`);
      assert.ok(trace.state && typeof trace.state === 'object', `${item.id} step ${index + 1} has visualization state`);
      assert.ok(Number.isInteger(trace.line) && trace.line >= 1 && trace.line <= lineCount, `${item.id} step ${index + 1} maps to pseudocode`);
    });
  }
});

test('all application selectors resolve to an element in the page shell', () => {
  const selectors = [...app.matchAll(/\$\('#([\w-]+)'\)/g)].map((match) => match[1]);
  const missing = [...new Set(selectors)].filter((id) => !new RegExp(`id=["']${id}["']`).test(`${html}\n${app}`));
  assert.deepEqual(missing, []);
});

test('Grid Paths trace fills only mathematically valid cells and ends at ten', () => {
  const grid = lessons.find((item) => item.id === 'grid-paths');
  for (const trace of grid.steps) {
    const { rows, cols, values, focus } = trace.state;
    assert.equal(values.length, rows);
    assert.ok(values.every((row) => row.length === cols));
    assert.ok(focus[0] < rows && focus[1] < cols);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const value = values[r][c];
      if (value == null) continue;
      if (r === 0 || c === 0) assert.equal(value, 1);
      else assert.equal(value, values[r - 1][c] + values[r][c - 1]);
    }
  }
  assert.equal(grid.steps.at(-1).state.values.at(-1).at(-1), 10);
});

test('Grid Paths renderer and navigation surface stay connected', () => {
  const start = app.indexOf('function renderGrid(');
  const end = app.indexOf('\nfunction filledCount', start);
  const render = new Function('filledCount', `return (${app.slice(start, end).trim()})`)((values) => values.flat().filter((v) => v != null).length);
  const values = [[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]];
  const output = render({ rows: 3, cols: 4, values, focus: [2, 3] });
  assert.equal((output.match(/class="grid-cell/g) || []).length, 12);
  assert.match(output, /4 \+ 6 = 10/);
  assert.match(output, /12 of 12 cells filled/);
  assert.match(output, /grid-cell current/);
  assert.match(app, /lineMap=\{'grid-paths':\[1,2,5,5,6\]/);
  assert.match(html, /id="trace-history"/);
});

test('custom Grid Paths experiments clamp input and build valid traces for independent boards', () => {
  const start = app.indexOf('function rebuildGrid(');
  const end = app.indexOf('\nfunction rebuildGraph', start);
  const traceBuilder = new Function('step', 'initial', 'renderStep', 'gridSize', `let selected=initial, stepIndex=0; ${app.slice(start, end)}; return (rows, cols) => { rebuildGrid(rows, cols); return selected; };`);
  for (const [rows, cols, expected] of [[2, 2, 2], [4, 5, 35], [6, 7, 462], [99, 8, 462], [0, 1, 2]]) {
    const build = traceBuilder((title, tag, copy, caption, visual, line) => ({ title, tag, copy, caption, state: visual, line }), { steps: [] }, () => {}, [3, 4]);
    const state = build(rows, cols);
    const final = state.steps.at(-1).state;
    assert.equal(final.rows, Math.min(6, Math.max(2, rows)));
    assert.equal(final.cols, Math.min(7, Math.max(2, cols)));
    assert.equal(final.values.at(-1).at(-1), expected);
    assert.equal(state.steps.length, (final.rows - 1) * (final.cols - 1) + 2);
    for (const trace of state.steps) {
      for (let r = 1; r < trace.state.rows; r++) for (let c = 1; c < trace.state.cols; c++) {
        const value = trace.state.values[r][c];
        if (value != null) assert.equal(value, trace.state.values[r - 1][c] + trace.state.values[r][c - 1]);
      }
    }
  }
});

test('Knapsack trace agrees with an exhaustive independent solution', () => {
  const items = lessons.find((item) => item.id === 'knapsack');
  const weights = [3, 2, 4];
  const values = [6, 4, 5];
  let best = 0;
  for (let mask = 0; mask < (1 << weights.length); mask++) {
    let weight = 0, value = 0;
    weights.forEach((w, i) => { if (mask & (1 << i)) { weight += w; value += values[i]; } });
    if (weight <= 5) best = Math.max(best, value);
  }
  assert.equal(best, 10);
  assert.equal(items.steps.at(-1).state.values.at(-1).at(-1), best);
});

test('GitHub Pages deployment uses one run-specific artifact for upload and deploy', () => {
  const artifactNames = [...workflow.matchAll(/name: (github-pages-\$\{\{ github\.run_id \}\}-\$\{\{ github\.run_attempt \}\})/g)].map((match) => match[1]);
  const deployedName = workflow.match(/artifact_name: (github-pages-\$\{\{ github\.run_id \}\}-\$\{\{ github\.run_attempt \}\})/)?.[1];
  assert.equal(artifactNames.length, 2);
  assert.equal(deployedName, artifactNames[0]);
  assert.equal(artifactNames[1], artifactNames[0]);
  assert.match(workflow, /Let Pages index the artifact[\s\S]*run: sleep 5[\s\S]*artifact_name/);
  assert.match(workflow, /workflow_dispatch/);
});

test('visual system retains reduced-motion support and the requested earthy palette', () => {
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /--green:#b7d68f/);
  assert.match(css, /--coral:#c98755/);
  assert.match(html, /Inter/);
  assert.match(html, /JetBrains\+Mono/);
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /connect-src 'none'/);
});

test('lesson studio keeps the full-width trace, linked teaching panels, and responsive layout', () => {
  assert.match(html, /href="\.\/studio\.css"/);
  assert.match(studioCss, /grid-template-areas:"header header" "visual visual" "concept concept" "problem problem" "pseudo insight"/);
  assert.match(studioCss, /grid-template-areas:"header" "visual" "concept" "problem" "pseudo" "insight"/);
  assert.match(studioCss, /--green:#c1df98/);
  assert.match(studioCss, /--blue:#d8b17d/);
  assert.match(studioCss, /prefers-reduced-motion:reduce/);
});

