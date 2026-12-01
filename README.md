# Mote

Mote is an extensible text templating engine with an intuitive syntax and built-in plugin support, enabling seamless merging and manipulation of data to generate dynamic content for various applications.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
  - [Basic Usage](#basic-usage)
  - [Wiki Links in Markdown](#wiki-links-in-markdown)
  - [Plugins](#plugins)
  - [Creating Custom Plugins](#creating-custom-plugins)
  - [Express.js Integration](#expressjs-integration)
- [Options](#options)
- [API](#api)
- [Contributing](#contributing)
- [License](#license)

## Features

- Simple and intuitive templating syntax
- Built-in support for plugins, allowing for powerful text manipulation
- Square-bracket tags with Markdown and HTML support
- Ability to remove tabs and trailing new lines from the output
- Express.js integration

## Installation

Node.js 24 or newer is required. This beta is tested on Node.js 24.21.0.

Until this project's npm package name is finalized, install from its GitHub
repository. The registry package named `mote` currently belongs to another project.

```bash
npm install github:traynham/mote#v1.0.0
```

## Usage

### Basic Usage

Import the Mote library and create a new instance:

```javascript
import { Mote } from 'mote';

const mote = await Mote();

const template = 'Hello, [name]!';
const data = { name: 'World' };

const output = mote.merge(template, data);
console.log(output); // Output: Hello, World!

```

Runnable [Node, plugin package, command-line, and Express starters](examples/starters/) are available in the repository. The [documentation site](examples/docs/) is a larger Mote-powered example.

### Brackets in CSS and JavaScript

Mote treats complete `<style>` and `<script>` elements as literal code. For
example, `<style>a[title] { color: blue; }</style>` preserves the attribute
selector while tags in the surrounding template still merge.

Attribute comparisons such as `[title^="Intro"]` also work outside a
`<style>` element. A bare `[title]` uses the same spelling as a Mote tag, so
keep presence selectors inside a `<style>` element or an external stylesheet.

### Wiki Links in Markdown

Pass a synchronous `_synth.resolveWikiLink` function in the render payload to
enable `[[Page Title]]` and `[[Page Title|link text]]`. Use the same published
document index as your site router. Return a root-relative URL for an existing
document or `undefined` for a missing one.

```js
const documents = new Map([['Getting Started', '/docs/getting-started']])
const payload = {
	_synth: { resolveWikiLink: title => documents.get(title) }
}
const template = '[markdown][[Getting Started|Start here]] or [[Coming Soon]][/markdown]'

// Node Mote instance
mote.merge(template, payload)

// Browser bundle at src/dist/mote.js
mote.process(template, payload)
```

Existing documents render as links. Missing documents render as text. Style
both states in your site's stylesheet.

```css
a.wikilink { color: #0645ad; }
.wikilink--missing { color: #b32424; }
```

With no resolver, wiki markup stays visible as text.

### Plugins

Mote comes with built-in plugins that can be used to manipulate text within your templates:

```javascript
import { Mote } from 'mote';

const mote = await Mote();

const template = 'Hello, [uppercase:name]!';
const data = { name: 'world' };

const output = mote.merge(template, data);
console.log(output); // Output: Hello, WORLD!

```

### Creating Custom Plugins

Create custom plugins to extend Mote's functionality:

```javascript
import { Mote } from 'mote';

const mote = await Mote();

const reversePlugin = {
	name: 'reverse',
	kind: 'single',
	onProcess: ({ content }) => content.split('').reverse().join(''),
};

mote.use(reversePlugin);

const template = 'Hello, [reverse:name]!';
const data = { name: 'world' };

const output = mote.merge(template, data);
console.log(output); // Output: Hello, dlrow!

```

### Plugin Packages

A plugin module can default-export a single plugin object or an array of plugin
objects. For example, a `math-tags.js` module could export:

```js
export default [
	{ name: 'square', kind: 'single', onProcess: ({ content }) => content ** 2 },
	{ name: 'cube', kind: 'single', onProcess: ({ content }) => content ** 3 }
]
```

Register the package with the same call on Node and in the browser:

```js
import mathTags from './math-tags.js'

mote.use(mathTags)
```

`[square: 4]` now renders as `16`, and `[cube: 3]` renders as `27`. You
can chain `.use()` calls or pass multiple plugins or packages in one call.
On Node, files in the configured plugins directory can also export arrays.
Automatic directory loading runs startup hooks during engine initialization.
`.use()` registers tags synchronously.

### Plugin Handlers

Use `onProcess(req)` for work shared by Node and the browser. Add
`onServer(req)` or `onBrowser(req)` when a tag needs runtime-specific
behavior.

```js
export default {
	name: 'runtimeLabel',
	kind: 'single',
	onServer: () => 'Server',
	onBrowser: () => 'Browser'
}
```

Mote tries the current runtime's handler first, then `onProcess(req)`, then
legacy `processor(req)`. Tags, value transformers, and `runPlugin()` all use
this order. A plugin with a handler for only one runtime renders an empty
string on the other runtime. Mote skips definitions with no callable handler
and reports a warning.

Container plugins can set `body: 'literal'` to receive their body exactly
as template text. Set `ownsContent: true` when the plugin needs to decide
when to render its body, which is passed as `req.contentRaw`. A deferred
container can also set `parameters: 'raw'` to receive the text after its
colon as `req.paramsRaw`.

During rendering, `req.render.data` is a per-render map shared by nested
templates. A plugin's optional `onRenderOutput(html, render)` runs once
after the outermost render and returns the final HTML. In browser
`renderTo()` calls, `render.target` holds the destination element.

### Plugin Manuals and Flags

Put plugin documentation under `docs` so `[man: 'pluginName']` can display it.
Use `description`, `syntax`, `flags` (a name-to-description object), `content`,
`params`, and `examples`. Examples use `template`, with optional `payload`,
`output`, and `note`.

| Flag | Example | Behavior |
| --- | --- | --- |
| `-pretty` | `[stringify: data, -pretty]` | Indents JSON with two spaces. |
| `-table` | `[log: data, -table]` | Logs data with `console.table`. |
| `-keys` | `[pay: -keys]` | Lists payload keys. |
| `-keepTabs` | `[markdown: -keepTabs]…[/markdown]` | Preserves tabs that reach the Markdown plugin. On Node, set `removeTabs: false` to keep leading tabs during template preprocessing. |
| `-markdown` | `[block: 'body', -markdown]…[/block]` | Renders the block as Markdown. |
| `-removeTabs` | `[include: 'partial.synth', -removeTabs]` | Removes tabs from the included source on Node. |
| `-markdown` | `[include: '/partial.md', -markdown]` | Renders an include as Markdown in the browser. |
| `-html` | `[man: 'each', -html]` | Displays the HTML manual, which is also the default. |

HTML tags accept `.class`, `#id`, and boolean attributes written as flags,
such as `[button: -disabled]Save[/button]`.

HTML names are reserved for markup. Use `[$title]` to look up a payload
variable that shares an HTML name, or `[$site.title]` for an explicit dotted
lookup. `[page.title]` and `[site.title]` continue to read separate objects.

```text
[title][$title][/title]
[main][h1][page.title][/h1][img: src='/cover.png', alt='Cover'][/main]
```

Void elements such as `[br]`, `[img: src='/cover.png']`, and `[link: href=site.css]`
emit only an opening tag. `[var]x[/var]` renders the HTML element, and
`[var: name = 'x']` assigns a template variable.

### Loop Positions

Inside `[each]`, `[loop.index]` matches the existing zero-based `[index]`,
and `[loop.count]` is the one-based iteration position. `[loop.first]` and
`[loop.last]` are booleans, and `[loop.length]` is the number of entries
being iterated. A single entry is both first and last.

```text
[each: items][value][if: !loop.last], [/if][/each]
```

### While Loops and Variables

`[var]` assigns a top-level value. It accepts quoted strings, numbers,
booleans, `null`, `undefined`, JSON arrays and objects, and references to
values in the current payload.

```text
[var: state = {"name": "Mote"}, items = [1, 2], step = 0]
[while: step < 3][loop.count][var: step = loop.count][/while]
```

`[while]` checks the condition before each iteration. The body can update
variables for the next check. It exposes `loop.index`, `loop.count`,
and `loop.first`. The final position and total length are only available in
`[each]`, where the collection is known. A while loop is limited to 1,000
iterations by default.

### Value Transformers

A value transformer calls a plugin on the preceding value. For example,
`[page.title.upper()]` looks up the page title and returns it in uppercase.

### MoteScript

Use a MoteScript block, delimited by `[% … %]`, to write a sequence of Mote tags without a pair of brackets
around each statement. A newline or semicolon separates statements, and
indentation and blank lines are ignored. Quoted strings and balanced JSON or
argument groups can contain separators. Output produced by each statement is
concatenated, including any spaces it emits.

```text
[%
	var: step = 0

	while: step < 3
		loop.count; var: step = loop.count;
	/while
%]
```

This emits `123`. Use ordinary bracket tags when surrounding template
whitespace is part of the output.

Mote removes one line ending immediately after each recognized tag by
default. Blank lines beyond that first line ending are preserved. To preserve
tag line endings in whitespace-sensitive templates, initialize Node with
`await Mote({ trimTagReturns: false })` or pass the same option to
`expressMote(app, options)`. In the browser, use
`new Engine({ trimTagReturns: false })` from the browser bundle.

### Missing-value diagnostics

Direct lookups of undefined values still render as empty text. To log them,
pass a synchronous callback to `Mote()`, `expressMote()`, or the browser
`Engine` constructor:

```js
const mote = await Mote({
	onMissingValue({ path, template, line, column }) {
		console.warn(`${template ?? '<template>'}:${line}:${column} Missing value: ${path}`)
	}
})
```

Line and column are relative to the source fragment being rendered. Conditions,
intentional fallbacks, and values such as `false`, `0`, and `null` do not emit
these diagnostics.

### Scoped includes

Pass an object as the second argument with `-scoped` to give just that include
additional values. For example, with render data
`{ cardProps: { title: 'Welcome', compact: true } }`:

```mote
[include: 'partials/card.synth', cardProps -scoped]
```

Inside the partial, `[$title]` and `[compact]` read the supplied values.
Other keys come from the surrounding payload. The overrides and top-level
assignments stay inside the include. This is a shallow scope, so nested
objects are shared by reference.

### Collected CSS

Use `[css]…[/css]` in views, layouts, and includes to collect literal styles.
Mote preserves their rendered order and emits one stylesheet before
`</head>`. A standalone fragment gets the stylesheet before its markup.
In the browser, `renderTo()` manages one stylesheet in the document head
for each render target.

```text
[css]a[title] { text-decoration: underline; }[/css]
```

### Command-Line Tool

```sh
mote view.md --data payload.json --output index.html
printf 'Hello [name]' | mote - --data payload.json
```

From this repository, run the same commands with `node bin/mote.js`.
`--views` sets the directory used to resolve layouts and includes.

### Express.js Integration

Use Mote as a templating engine in your Express.js application:

```javascript
import express from 'express';
import { expressMote } from 'mote';

const app = express();
const mote = await expressMote(app, {
	extensions: ['md', 'lay'],
	viewEngine: 'md'
});

// Optional: expose the instance to your routes.
app.set('textMerger', mote);

// Your Express.js routes and configurations

app.listen(3000, () => {
	console.log('Server started on port 3000');
});
```

### Shared Page Values

On Node, pass page values in the render payload or declare quoted strings at
the start of the view body, after its optional YAML frontmatter.

```js
res.render('book', { page: { title: 'Route title' } })
```

```text
[page.title = "View title"]

# [page.title]
```

The route payload takes precedence, followed by leading view declarations,
view frontmatter, and layout defaults. An `undefined` route value falls back
to the view; an empty string is an explicit override. The view and its layout
read the resolved values. An include can override values using its own
frontmatter or leading declarations, and its overrides apply only inside
that include and its descendants.

Set `layout`, `block`, `md`, `cache`, and `importJSON` in the main view's
frontmatter or render payload. These control how the view is processed.

## Options

Mote can be customized using the following options:

- `flush_comments`: Remove comments before processing (default: `true`)
- `removeTabs`: Remove leading tabs before processing (default: `true`)
- `debug`: Enable debug logging (default: `false`)
- `plugins`: Custom plugins directory name (default: `plugins`)
- `views`: Views directory name (default: `views`)

## API

- `Mote(options)`: Creates a new instance
- `expressMote(app, options)`: Creates a new instance and registers Express view engines
- `expressMoteEngine(filePath, options, callback)`: Low-level Express view engine
- `mote.merge(template, data)`: Merges the template and data, returning the merged output
- `mote.use(pluginOrArray, ...others)`: Registers plugin objects or arrays and returns the Mote instance
- `mote.mergeFile(filePath, data)`: Renders a template file with the given data

## Beta.4 Migration

Frontmatter now uses the maintained Eleventy gray-matter fork with YAML 4.
YAML and JSON, dates, aliases, layouts, blocks, and Markdown are covered by
regression tests. See [frontmatter migration notes](docs/frontmatter-migration.md)
for indentation, numeric, binary, and JavaScript-frontmatter compatibility changes.

Production dependencies have a clean npm audit. A development-only `sprintf-js`
advisory remains through Jest's coverage tooling; do not use forced dependency
downgrades to clear it. See [release notes](CHANGELOG.md).

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) to get started.

## License

Mote is released under the [MIT License](LICENSE).
