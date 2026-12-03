# Template authoring

Use `.md` for views, including views with embedded HTML. Use `.lay` for layouts,
`.inc` for includes, and `.txt` for plain-text documents. Use two spaces for YAML
nesting. Group page markup by section and keep shared wrapper markup in layouts.

## Views, layouts, and includes

A view can declare its page title, layout, and target block:

```yaml
---
title: Welcome
layout: site.lay
block: body
md: false
---
```

Use `[page.title]` for page-specific data and `[site.title]` for site-wide data.
On Node, explicit route page values take precedence over leading view
declarations, view frontmatter, and layout defaults. Include metadata is scoped
to the fragment. Keep wrapper HTML in the layout and put Markdown conversion on
the body block:

```html
<main>
  [block: 'body' -markdown][/block]
</main>
```

`[include: 'partials/card.inc']` inherits the current payload. To supply local
overrides, pass an object as the second argument and use `-scoped`:

```mote
[include: 'partials/card.inc', cardProps -scoped]
```

If `cardProps` contains `{ heading: 'First card' }`, the partial can read
`[heading]`. Top-level assignments remain local. Nested objects are shared by
reference.

## Values and control flow

- `[name]` and `[page.title]` read payload values. Use `[$title]` for a key that
  shares a name with an HTML element.
- `[name || 'Guest']` falls back on a falsy value. Use a conditional comparison
  when `0` or `false` must be preserved.
- `[count > 0 ? 'Has items' : 'Empty']` chooses between two values.
- `[each: item using items]` creates a named iterator. Use `loop.index` for the
  zero-based index and `loop.count` for a one-based count. `loop.first`,
  `loop.last`, and `loop.length` let you format output by position.
- `[while: step < 3]` reevaluates its condition each iteration. Update the
  condition inside the loop and use `loop.index`, `loop.count`, or `loop.first`
  where useful.
- Chain value transformers such as `[page.title.upper()]` or
  `[items.join(', ')]`. Check the built-in plugin manuals for exact names.

## MoteScript and whitespace

Use a compact block for statements that should render without formatting
whitespace. Semicolons can separate statements on one line.

```mote
[%
  var: step = 0

  while: step < 3
    loop.count; var: step = loop.count
  /while
%]
```

The result is `123`. Quoted whitespace stays part of its value. Outside
MoteScript, Mote removes one immediate line ending after each recognized tag
unless the engine is created with `trimTagReturns: false`. Check the exact
rendered text for Markdown, emails, and generated files.

Use the existing Markdown link and image syntax. For wiki links such as
`[[Getting started|Start here]]`, configure a synchronous
`_synth.resolveWikiLink` in the payload to resolve a document title to a
root-relative URL. Unknown links remain visible as unresolved links.
