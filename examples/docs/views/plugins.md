---
title: "Writing plugins"
description: "Write Mote plugins, inspect handler requests and tag metadata, and generate manuals with docs."
group: "Guides"
url: "/docs/plugins"
order: 70
layout: site.lay
block: body
md: false
---

# Writing plugins

A Mote plugin is a JavaScript object with a tag name and a handler. Use `kind: 'single'` for a tag that takes its input inline. Use `kind: 'container'` for a tag that wraps a body.

## Write and register a handler

`onProcess(req)` runs synchronously and returns the value Mote inserts into the template. This example reads the first resolved input as `content` and checks for a flag in `cargo.flags`.

~~~js
// square.js
export default {
  name: 'square',
  kind: 'single',
  onProcess({ content, cargo }) {
    const squared = Number(content) ** 2
    return cargo?.flags.includes('label') ? 'Result: ' + squared : squared
  }
}
~~~

~~~js
import Mote from 'mote'
import square from './square.js'

const mote = await Mote()
mote.use(square)
console.log(mote.merge('[square: 5 -label]'))
~~~

This prints `Result: 25`.

Export an array to group several tags into one plugin package. Pass the array to `mote.use()` the same way you pass a single plugin. For Express, call `use()` on the engine returned by `expressMote(app)`. For browser templates, register the same package with the browser engine and call `process(template, payload)`.

## What onProcess receives

The handler receives one request object. `req.payload` is the active template data, such as `payload.user.name` and `payload.page.title`. Flags, attributes, and tag arguments come from the tag invocation and have their own request fields.

| Field | What it holds |
| --- | --- |
| `name` | The name used to invoke the tag, including an alias when the template uses one. |
| `content` | The first resolved inline input for a single tag. For a regular container, this is the rendered body as a string. |
| `contents` | The processed inline values for a single tag, in order. |
| `contentRaw` | The original body source for a container, including nested Mote syntax. |
| `params` | For a single tag, the values from its parenthesized arguments. For a container, the parsed opening header, which can mix resolved values and typed records. |
| `paramsRaw` | The unevaluated header string for a deferred container with `parameters: 'raw'`. |
| `cargo` | Parsed tag metadata, including flags, attributes, and selector shorthand. See the field table below. |
| `payload` | The active render data. Read named values directly from it or pass it to a nested render to preserve their scope. |
| `engine` | The active Mote engine. Use `engine.process(source, payload)` to evaluate nested source or `engine.runPlugin(name, args)` to invoke another plugin explicitly. |
| `render` | The active render context, when present. Its `data` Map is shared across the render. `target` can hold a DOM element when using browser `renderTo()`. |

Call syntax determines which fields are present. A value transformer such as <code>&#91;user.name.upper()&#93;</code> supplies `content`, `params`, `payload`, and `engine`, along with the active render context when available. Use defaults or optional chaining for fields you also want to access from a transformer or a direct `runPlugin()` call.

### Single tags

In <code>&#91;inspectCall: user.name, '!', tone='formal' -caps&#93;</code>, the first two arguments become `contents`, and `content` is the first of those values. The named setting is available as `cargo.attributes.tone`, and `cargo.flags.includes('caps')` tests for the flag. The input list filters out falsy values. If a plugin needs to distinguish `0` or `false` from an omitted input, use a parenthesized argument or read the value from the payload directly.

Try changing the payload name, the attribute, and the flag. The inspector prints a JSON view of the request and summarizes the engine and render context.

[docSample: 'inspectCall']

To see the distinction between parameters and content, try replacing the template with <code>&#91;inspectCall('label', 2): user.name&#93;</code>. The output shows `params` containing the string and number, while `content` still comes from `user.name`.

### Containers

Put settings in the opening tag and text or nested tags between the opening and closing tags. For a normal container, Mote processes the body before calling the handler. This example shows the rendered greeting in `content` and the source greeting in `contentRaw`. It also shows where the attribute, class, ID, flag, and header values land.

[docSample: 'inspectBody']

~~~js
export default {
  name: 'callout',
  kind: 'container',
  onProcess({ content, cargo }) {
    const heading = cargo.flags.includes('important') ? 'Important' : 'Note'
    return '<aside><strong>' + heading + '</strong> ' + content + '</aside>'
  }
}
~~~

Use it as <code>&#91;callout: -important&#93;Save a copy of &#91;page.title&#93;.&#91;/callout&#93;</code>. Mote inserts your handler’s return value directly. When you interpolate untrusted strings into generated HTML, escape them for the context where they appear.

### Cargo fields

| Field | Default | What to read |
| --- | --- | --- |
| `attributes` | `{}` | Named settings such as `tone='formal'`, keyed by attribute name. |
| `flags` | <code>&#91;&#93;</code> | Switch names such as `caps` from `-caps`. Flags have no value. |
| `classes` | <code>&#91;&#93;</code> | Class names from container header shorthand such as `.featured`. |
| `id` | `''` | The ID from container header shorthand such as `#welcome`. |
| `assignment` | `{}` | Named assignments collected from a single tag’s inline arguments. Use `attributes` for ordinary named options. |
| `values` | <code>&#91;&#93;</code> | Plain parsed header values, including strings and numbers. |
| `params` | <code>&#91;&#93;</code> | Resolved field values and nullish entries from parsed header arguments. |
| `condition` | `null` | A parsed condition when the tag grammar supplies one, as with the built-in `if` tag. |
| `using` | `null` | A binding record when supplied by the parser. Loop plugins can parse their own header syntax. |
| `extra` | <code>&#91;&#93;</code> | Other entries that the parser did not categorize. |

The defaults shown apply when the tag parser builds `cargo`. Container header shorthand is illustrated in the inspector above. Prefer named options in `cargo.attributes` and switches in `cargo.flags` when designing a new tag API.

## Control when the body is evaluated

Use `body: 'literal'` when the body is input text such as CSS. The handler can read the literal text in `content`. Use `ownsContent: true` when your handler decides whether or how often to evaluate its body. Read `contentRaw` and call `engine.process(contentRaw, payload)` when you want to evaluate it.

Add `parameters: 'raw'` to a deferred container to define your own header syntax. The inspector below receives the entire header as `paramsRaw`. Its `content` is empty and its nested lookup is still visible in `contentRaw`. The built-in `while` tag uses this pattern to evaluate its condition and body on each iteration.

[docSample: 'inspectRaw']

This deferred container renders its body only when the payload includes a user name.

~~~js
export default {
  name: 'forNamedUser',
  kind: 'container',
  ownsContent: true,
  parameters: 'raw',
  onProcess({ contentRaw, engine, payload }) {
    if (!payload.user?.name) return ''
    return engine.process(contentRaw, payload)
  }
}
~~~

Use it as <code>&#91;forNamedUser&#93;Hello &#91;user.name&#93;!&#91;/forNamedUser&#93;</code>.

For work that spans tags, store intermediate data under a plugin-specific key in `req.render.data`. Implement `onRenderOutput(output, render)` to read that state and return the completed document. The CSS plugin uses this hook to collect styles and emit one style element.

## Select a runtime

Implement `onProcess` for shared behavior, `onServer` for Node, or `onBrowser` for the browser. The active environment’s handler takes precedence. If it is absent, Mote uses `onProcess` when available. You can omit `onProcess` when you provide runtime-specific handlers. An invocation without a handler for the active runtime returns an empty string. Older plugins can still supply `processor` as a final fallback.

[docSample: 'math']

## Write the plugin manual with docs

Put manual content under the plugin’s `docs` key. Keep executable settings such as `name`, `kind`, `aliases`, `version`, and handlers at the plugin’s top level. The manual reads the documentation metadata. Your handler reads and validates the actual invocation.

This `docs` object can go on the `square` plugin above.

~~~js
docs: {
  description: 'Squares a number and optionally labels the result.',
  syntax: '[square: number -label]',
  flags: {
    label: 'Prefix the result with Result:.'
  },
  content: [
    {
      name: 'number',
      type: 'number',
      required: true,
      description: 'Number to square.'
    }
  ],
  params: [],
  examples: [
    {
      template: '[square: user.score -label]',
      payload: { user: { score: 5 } },
      output: 'Result: 25',
      note: 'Resolves the score from the render payload.'
    }
  ]
}
~~~

| Docs key | What to supply |
| --- | --- |
| `description` | A short explanation of what the tag does. |
| `syntax` | A call signature that shows the tag’s supported forms. |
| `flags` | An object keyed by flag name without the leading dash. Each value describes the flag’s behavior. |
| `content` | Field descriptions for inline input or the container body. Each entry has `name`, `type`, `required`, and `description`. A type can be a string or an array of strings. |
| `params` | Field descriptions for parenthesized parameters or header options, using the same shape as `content`. Include named attributes here when the plugin accepts them. |
| `examples` | An array of sample calls. Use `template`, with optional `payload`, `output`, and `note`. The manual displays the output you provide. |

After registering your plugin, call the built-in `man` tag with the plugin name, for example <code>&#91;man: 'square'&#93;</code>. The [[Plugin reference]] uses that renderer for the built-in tags.
