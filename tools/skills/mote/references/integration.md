# Runtime integration and plugins

## Entry points

Mote 1.0 requires Node.js 24 or newer for its Node APIs. Install the tagged
GitHub version with `npm install github:traynham/mote#v1.0.0`.

```js
import Mote from 'mote'

const mote = await Mote()
console.log(mote.merge('Hello, [name]!', { name: 'Ada' }))
```

For Express, initialize once with `await expressMote(app)`, set the app's views
directory, and call `res.render('index', { page: { title: 'Welcome' } })` from the
route. Page files use `.md` and layout files use `.lay`.

For the CLI, use `mote view.md --data payload.json --output index.html`. Use
`mote - --data payload.json` to read the template from stdin. A standalone
plain-text template may use `.txt`.

For browser rendering, import the versioned ES module directly. Use
`mote.process(template, payload)` for text or `mote.renderTo(selector, template,
payload)` for the DOM.

```js
import mote from 'https://cdn.jsdelivr.net/gh/traynham/mote@v1.0.0/src/dist/mote.js'

mote.renderTo('#greeting', 'Hello, [name]!', { name: 'Ada' })
```

Keep Express routes near their handlers. Supply diagnostics through the optional
`onMissingValue({ path, template, line, column })` callback on the engine. Direct
undefined lookups still render as empty text. Intentional fallbacks stay quiet.

## Write and register a tag

Register a plugin object or an array with `mote.use()`. A single tag reads
inline content. A regular container reads its rendered body. Use
`onProcess(req)` for shared behavior. The active runtime's `onServer` or
`onBrowser` takes precedence when present.

```js
export default {
  name: 'square',
  kind: 'single',
  onProcess({ content, cargo }) {
    const result = Number(content) ** 2
    return cargo?.flags.includes('label') ? 'Result: ' + result : result
  },
  docs: {
    description: 'Square a number.',
    syntax: '[square: number -label]',
    flags: { label: 'Prefix the result with Result:.' },
    content: [{ name: 'number', type: 'number', required: true, description: 'Number to square.' }],
    examples: [{ template: '[square: 5 -label]', output: 'Result: 25' }]
  }
}
```

Generate the manual with `[man: 'square']` after registration. Keep executable
settings at the plugin's top level and descriptions, syntax, flags, input
fields, parameters, and examples under `docs`.

## Read the handler request

| Field | Use |
| --- | --- |
| `payload` | Active render data such as `payload.page.title`. |
| `content` | First resolved inline value or rendered container body. |
| `contents` | Ordered resolved inline input for a single tag. |
| `params` | Parenthesized single-tag arguments or parsed container header values. |
| `cargo` | Tag metadata such as `flags`, `attributes`, `classes`, and `id`. |
| `contentRaw`, `paramsRaw` | Raw body or, for deferred containers with raw parameters, raw header. |
| `engine`, `render` | Active engine and, when present, render-local context. |

Use `body: 'literal'` for text that should pass through untouched. Use
`ownsContent: true` when the handler decides whether and when to run its body.
Use `parameters: 'raw'` with a deferred container when it needs its own header
syntax. Store per-render data in `req.render.data` and use `onRenderOutput()` for
plugin work that needs all rendered blocks, as the CSS plugin does.

Check the installed engine, its README, and the generated reference before
adding syntax or relying on undocumented parser behavior.
