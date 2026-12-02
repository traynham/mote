---
title: Search documentation
description: Find guides and plugin manuals.
layout: site.lay
block: body
md: false
---

<h1>Search documentation</h1>
<form class="search-page" action="/search" method="get" role="search">
<label for="search-query">Search guides and plugins</label>
<div><input id="search-query" name="q" type="search" maxlength="120" value="[escape_html: search.query]"><button class="primary">Search</button></div>
</form>
[if: search.query]
[if: search.results.length]
<div class="search-list">
[each: result using search.results]
<a href="[result.url]"><small>[result.group]</small><strong>[result.title]</strong><span>[escape_html: result.description]</span></a>
[/each]
</div>
[else]<p>No results. Try a plugin name or a term such as CSS, layouts, or loops.</p>[/if]
[/if]
