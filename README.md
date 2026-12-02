# Ouroboros documentation site

Dependency-free static handbook for the **current** Ouroboros / Chimera checkout. Style is fixed in `styles.css`; verified example data and modular sections live in the scripts below.

Canonical language rules: `docs/spec/`. Design history: `docs/decisions/`. Status: `docs/STATUS.md`. Coverage inventory: `docs/_coverage.md`.

## View locally

Open `index.html` in a browser, or serve this folder with any static file server. Keep `index.html`, `styles.css`, `examples-data.js`, `content.js`, `pages-tokens.js`, `pages-guide.js`, `pages-stdlib.js`, `pages-cookbook.js`, `reference.js`, `app.js`, and the logo files together. The site does not call external services.

```text
# example
npx --yes serve "docs/Doc Site"
```

## Editing & layout

- `examples-data.js` (`window.OURO_EXAMPLES`): verified Ouroboros programs, expected outputs / diagnostics, and C++ / C# / Python equivalents, kept in 1:1 sync with `tests/docs-examples/`.
- `content.js`: shared rendering helpers (`ex`, `compBar`, `tokEntry`, `optPair`, `code`, `table`, `note`, `choose`, `card`) and Section 1 (`Overview & Getting Started`).
- `pages-tokens.js`: Section 2 (`Token Reference` — Keywords, Operators, Punctuation & Comments, Literals).
- `pages-guide.js`: Section 3 (`Language Guide`).
- `pages-stdlib.js`: Section 4 (`Standard Library Reference`).
- `pages-cookbook.js`: Sections 5–7 (`Patterns & Cookbook`, `Optimization Guide`, `Common Mistakes & Errors`).
- `reference.js` (`window.OURO_API`): searchable builtin index entries (`Print`, `Exit`).
- Do not reintroduce retired dialects (`|>`, `fn`/`mut`/`let`, ECS, HTTP, `@Math`, etc.) unless they are settled in the ledger and specified.

## Verification

Every example in `examples-data.js` is checked automatically by the `docs-examples` step in `.\scripts\check.cmd` (`scripts/gate/Program.DocsExamples.cs`):

- Builds and runs each `tests/docs-examples/<category>/<id>/` test against Chimera Stage 0 (`run` and `build`, or expected compile-fail error code and line).
- Verifies 1:1 parity between `tests/docs-examples/`, `examples-data.js`, and `ex('...')` references across the Doc Site scripts.
