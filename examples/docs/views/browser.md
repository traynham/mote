---
title: "Browser rendering"
description: "Use the browser bundle, process templates, and render into the DOM."
group: "Guides"
url: "/docs/browser"
order: 80
layout: site.lay
block: body
md: false
---

# Browser rendering

The browser bundle is an ES module. Use `process()` to return a string or
`renderTo()` to update an element.

## Load Mote from jsDelivr

Import Mote from a GitHub release tag. This works in an ordinary HTML page.

[docCode]
<div id="greeting"></div>
<script type="module">
  import mote from 'https://cdn.jsdelivr.net/gh/traynham/mote@v1.0.0/src/dist/mote.js'

  mote.renderTo('#greeting', 'Hello, [name]!', { name: 'reader' })
</script>
[/docCode]

[Open the standalone CDN example](/assets/cdn-example.html). Pin the release
tag in published pages so your app uses a known version.

## Host the browser bundle yourself

Serve `src/dist/mote.js` from the released package and import it from your app's
asset URL. For example, this documentation site serves its local copy at
`/assets/mote.js`.

A browser render target gets its own collected stylesheet in the document head. The browser bundle loads the Markdown renderer and syntax-highlighting dependencies declared by the built-in Markdown plugin.

A plugin with an **onBrowser** handler can use browser APIs. Keep handlers shared through **onProcess** when the same code works in both runtimes. See [[Writing plugins]] for registration and dispatch.
