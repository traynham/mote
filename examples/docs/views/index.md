---
title: "Overview"
description: "Mote is the Modular Template Engine, powered by JavaScript plugins and built for Node and the browser."
group: "Start here"
url: "/"
order: 10
layout: site.lay
block: body
md: false
---

[css]
.hero { background-image: linear-gradient(#315e4612 1px, transparent 1px), linear-gradient(90deg, #315e4612 1px, transparent 1px); background-size: 28px 28px; }
[/css]

<section class="hero">
<div class="hero-copy">
<h1>Mote</h1>
<p><strong>Modular Template Engine</strong> for Node and the browser. Use square-bracket tags to turn Markdown, HTML, or plain text into pages and documents from your data.</p>
<div class="hero-actions"><a class="primary" href="/docs/getting-started">Get started <span aria-hidden="true">→</span></a><a href="/playground">Open the Playground</a></div>
</div>
[docSample: 'hello']
</section>
<section class="intro">
<h2>What you can build</h2>
<p>Use Mote for a Markdown documentation site, Express views with shared layouts, or plain-text emails and reports. In the example above, change the name in the JSON payload and refresh the output to see how a template and its data work together.</p>
<div class="cards">
<a href="/docs/syntax"><h3>Render content from data</h3><p>Insert values, format text, and use loops and conditions. Use MoteScript to put several statements in one block.</p></a>
<a href="/docs/layouts"><h3>Compose a site</h3><p>Share layouts and partials across pages. Set page data in YAML frontmatter or pass it from an Express route.</p></a>
<a href="/docs/plugins"><h3>Add your own tags</h3><p>Most of Mote’s features, including loops, Markdown, and layouts, are JavaScript plugins. Use the same plugin API to add your own tags.</p></a>
</div>
</section>

<section class="intro">
<h2>Run Mote where you need it</h2>
<p>Use it as a Node library or an Express view engine, render a file from the command line, or load the browser module to render with data already on the page.</p>
<pre><code>[site.install]</code></pre>
<p><a href="/docs/cli">Command-line guide</a> · <a href="/docs/browser">Browser guide</a> · <a href="/reference">Built-in tag reference</a></p>
</section>

<section class="intro">
<h2>See how this site is built</h2>
<p>Mote renders this site's layout, navigation, Markdown guides, and plugin manuals. The documentation app is included in the repository under <code>examples/docs</code>.</p>
<p><a href="[site.repository]/tree/main/examples/docs">Browse the documentation site source</a></p>
</section>
