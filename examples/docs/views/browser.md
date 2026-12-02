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

Serve the packaged **src/dist/mote.js** file as a browser module. It exports a ready-to-use engine. Use **process()** to return a string or **renderTo()** to update a destination element.

~~~html
<div id="greeting"></div>
<script type="module" src="/greeting.js"></script>
~~~


[docCode]
import mote from '/assets/mote.js'
import math from './math.js'

mote.use(math)
mote.renderTo('#greeting', 'Hello, [name]!', { name: 'reader' })
[/docCode]

A browser render target gets its own collected stylesheet in the document head. The browser bundle loads the Markdown renderer and syntax-highlighting dependencies declared by the built-in Markdown plugin.

A plugin with an **onBrowser** handler can use browser APIs. Keep handlers shared through **onProcess** when the same code works in both runtimes. See [[Writing plugins]] for registration and dispatch.
