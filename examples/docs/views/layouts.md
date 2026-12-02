---
title: "Pages and layouts"
description: "Compose layouts, blocks, includes, YAML frontmatter, wiki links, and collected CSS."
group: "Guides"
url: "/docs/layouts"
order: 60
layout: site.lay
block: body
md: false
---

# Pages and layouts

A layout wraps your view and provides named blocks. A page selects its layout and target block in frontmatter or through its render payload. Includes render reusable partials and can keep their own local page overrides.

~~~yaml
---
layout: site.lay
block: body
title: Default title
---
~~~

## Resolve page values

Express route data has highest priority, followed by leading view declarations, view frontmatter, and layout defaults. Site-wide data such as the site title can go in Express app locals.

[docSample: 'page']

## Pass values to a partial

An include inherits the surrounding payload. To override selected keys for
one include, pass an object and the `-scoped` flag. For example, with
`cardProps: { title: 'Welcome', compact: true }` in the render payload:

[docSnippet: "[include: 'partials/card.inc', cardProps -scoped]"]

The partial can read <code>&#91;$title&#93;</code> and <code>&#91;compact&#93;</code>.
Those values and assignments made in the partial stay inside that include.

## Collect CSS from partials

Use the CSS tag in a view, layout, or include. Mote collects the literal rules in render order and emits one style element in the document head. This documentation page uses CSS from its own template.

[docSample: 'css']

## Link to a named document

Pass a synchronous resolver in the render payload at **_synth.resolveWikiLink**. It receives the target title and returns a root-relative URL when the page exists. Resolved links are anchors, and unresolved links are styled text.

Try [[Getting started|a resolved link]] and [[A missing page]].
