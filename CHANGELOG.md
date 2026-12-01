# Changelog

## 1.0.0

- Trim one line ending after a tag by default. Set `trimTagReturns: false` to preserve it.
- Add opt-in `onMissingValue` diagnostics that preserve silent output for unresolved lookups.
- Add optional scoped payload objects for includes on Node and in the browser.
- Fix first-render recursion when caching a page with YAML frontmatter.
- Add a searchable documentation site with editable examples and a MoteScript playground.

- Add MoteScript blocks with newline and optional semicolon separators.
- Add a command-line renderer with JSON payloads, standard input, and file output.
- Add typed `[var]` assignments and `[while]` loops with per-iteration metadata.
- Collect `[css]` blocks from views, layouts, and includes into one stylesheet.
- Document inline plugin calls such as `[page.title.upper()]` as value transformers.
- Standardize plugin dispatch on `onProcess()`, `onServer()`, and
  `onBrowser()`. Keep `processor()` as a fallback for existing packages.
- Add `loop.first`, `loop.last`, `loop.index`, and `loop.length` alongside
  the one-based `loop.count` in `[each]`.
- Reserve HTML element names for markup and support void elements. Use
  `[$title]` to read a payload key that shares a tag name.
- Preserve inline Markdown links and images alongside Mote tags. Add
  optional wiki-link resolution for both Node and the browser.
- Resolve shared Node page values before rendering with Express overrides,
  view declarations, frontmatter, and layout defaults. Scope include
  metadata to the include.
- Support plugin packages that export an array on Node and in the browser.
  Standardize plugin manuals under `docs` and document supported flags.
- Fix conditionals with negative numbers and preserve brackets in complete
  HTML style and script blocks.

## 1.0.0-beta.4

- Replace gray-matter with the maintained `@11ty/gray-matter` 2.x fork using
  YAML 4, removing `sprintf-js` from production dependencies.
- Add frontmatter regression tests for data types, aliases, content extraction,
  JSON, file rendering, layouts, blocks, and Markdown.
- Require Node.js 24 or newer; verify on 24.21.0 and upgrade Jest to 30.5.2.
- Include frontmatter migration documentation in the npm package.
- Update Mote metadata and the repository URL; correct the documented file API.
- Restrict shipped browser artifacts to the engine, parser, plugins, and bundle.
- Add an isolated npm tarball smoke test for Node and Express consumers.

Compatibility changes: YAML indentation requires spaces; leading-zero integers
are decimal, sexagesimal numbers become strings, binary data uses Uint8Array,
and JavaScript frontmatter is no longer supported. See
[migration notes](docs/frontmatter-migration.md).

The production audit is clean. Jest's development dependency chain still
contains unpatched `sprintf-js`; it is not installed by production consumers.
