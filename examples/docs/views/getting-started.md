---
title: "Getting started"
description: "Install Mote, render your first template, and run the Express example."
group: "Start here"
url: "/docs/getting-started"
order: 20
layout: site.lay
block: body
md: false
---

# Getting started

Render your first template with Node.js 24 or newer. Install this repository with npm, then import the package by name in your application.

<pre><code>[site.install]</code></pre>

[docCode]
import Mote from 'mote'

const mote = await Mote()
const html = mote.merge('Hello, [name]!', { name: 'reader' })
[/docCode]
[docSample: 'hello']

## Use Express

Register the view engine with Express and pass ordinary render data through the route. The Express starter in the repository includes two Markdown pages, a shared layout, and CSS from an include.

~~~js
import express from 'express'
import { expressMote } from 'mote'

const app = express()
await expressMote(app)
app.locals.site = { title: 'My site' }

app.get('/', (req, res) => {
    res.render('index', { page: { title: 'Welcome' } })
})
app.listen(3100)
~~~

Next, read [[Template syntax]] or [[Pages and layouts]].
