---
title: "Plugin reference"
description: "Browse manuals generated from the registered built-in plugins."
group: "Reference"
url: "/reference"
order: 100
layout: site.lay
block: body
md: false
---

<h1>Plugin reference</h1>
<p class="lead">Explore the built-in tags. The manuals are rendered from each plugin’s documentation metadata.</p>
<div class="reference-grid">
[each: category using categories]
<section class="reference-card">
<h2>[category.title]</h2>
<ul>[each: entry using category.items]<li><a href="/reference/[entry.name]">[entry.name]</a></li>[/each]</ul>
</section>
[/each]
</div>
