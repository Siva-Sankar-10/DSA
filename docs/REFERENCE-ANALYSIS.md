# Forma lesson experience: requirements and analysis

This note records the teaching patterns observed in the Grid Paths and Knapsack lessons at [Byte-Sized Algorithms](https://byte-sized-algorithms.vercel.app/). Forma follows the instructional patterns with original copy, diagrams, motion, and a distinct warm forest palette.

## What the reference does well

### The lesson is a sequence, not a page of notes

Grid Paths opens with a concrete robot-on-a-board question, then builds from the known start, establishes edge cases, derives the recurrence, fills the table, reads the result, and closes with variations and cost. Knapsack starts from a packing decision, defines its subproblem, compares take and skip, fills the table, reconstructs the choices, and explains the cost. Each step answers one question and prepares the next.

### All teaching surfaces share one step state

Advancing the lesson changes the explanation, active code line, diagram state, progress, caption, and available navigation together. Earlier steps remain available through the lesson timeline. The diagram carries cumulative work forward, so the learner can see how the final answer was built.

### Visuals explain a data structure's meaning

Grid Paths uses a custom isometric board with row and column labels, cells rising as values are established, and the current arithmetic emphasized. Knapsack uses a subproblem table whose axes represent item choices and capacity. This makes the table's shape interpretable before the recurrence is applied.

### The interface keeps orientation

The course drawer groups related lessons and shows the current course location. The lesson timeline names steps, shows the current position, and lets learners jump backward or forward. The pseudocode remains close to the explanation, while a separate progress readout surfaces facts such as cells filled and final route count.

### Typography and motion support reading

The interface uses a clear Inter-style sans serif for prose, monospace for code, and a strong size hierarchy. Dark surfaces separate the diagram, explanation, and code. Motion is short and purposeful: computed cells appear, values update, the current step moves, and code emphasis follows. It honors reduced-motion preferences.

## Requirements adopted for Forma

1. Start each lesson with a recognizable, specific problem and explicit inputs.
2. Teach in short steps: setup, invariant/base case, one transition, repeated work, answer, and implications.
3. Keep lesson state in one model; explanation, visualization, caption, progress, and code focus update together.
4. Give every step a pseudocode line mapping; allow multi-line focus where a decision spans several lines.
5. Preserve prior reasoning in an expandable history while showing the latest step clearly.
6. Design a visualization for the concept: array boundaries for search, moving windows for range problems, a queue/frontier for BFS, a stack for DFS, a weighted graph for shortest paths, tables for dynamic programming, trees for recursion and heaps, and timelines for intervals.
7. Make visual state truthful: a cell should show only computed values; a graph should show visited and frontier nodes; a sorting animation should preserve a valid sequence of transformations.
8. Where useful, provide input experiments with validated ranges and regenerate every dependent trace field from the new input.
9. Include implementation in JavaScript and Python, pseudocode, complexity, a real worked example, and a final takeaway.
10. Provide keyboard, step timeline, back/next and playback controls; keep focusable controls labelled and honor reduced motion.
11. Keep search, course navigation, direct lesson links, bookmarks, and completion progress usable without an account.
12. Use original artwork and phrasing. Match the clarity and teaching approach rather than copying the reference's branded graphics or content verbatim.

## Forma's visual direction

Forma keeps the reference's readable typography, restrained dark surfaces, clear panel hierarchy, large lesson diagram, and synchronized step transitions. It replaces the coral/orange palette with sage and moss green, walnut and earth-brown surfaces, and a muted brass highlight for the active cell and secondary accents. Grid Paths uses an original CSS perspective board, with a current-cell equation and completion count.

## Security and encryption scope

Forma is a static site. It has no accounts, server-side user store, direct messaging, or confidential payloads to exchange. Lesson progress and bookmarks are stored in the learner's own browser. HTTPS encrypts transport between the browser and GitHub Pages. A restrictive Content Security Policy limits scripts to the site, blocks connection requests, and allows only the chosen font stylesheet and font host.

End-to-end encryption would not add a meaningful guarantee to this architecture because there is no private application data being sent between parties. If Forma later adds synced profiles, private notes, or messaging, define the data flow and threat model first; end-to-end encryption would then require client-side keys and a backend that stores ciphertext only.

## Verification plan

- **Unit:** check lesson shape, unique IDs, code-language examples, complexity notes, trace state, and pseudocode line references.
- **Algorithm checks:** validate every computed Grid Paths cell against the recurrence; compare the Knapsack sample answer with exhaustive subset enumeration.
- **Integration:** verify UI selectors exist in the shell or generated controls, Grid Paths rendering exposes the active equation and fill count, and the named Pages artifact matches at upload and deploy.
- **Manual interaction:** step through Grid Paths and Knapsack in the hosted interface; check keyboard navigation, playback, custom board sizes, language toggle, search, and reduced-motion behavior.
