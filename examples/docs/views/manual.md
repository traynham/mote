---
layout: site.lay
block: body
md: false
---

<a class="back" href="/reference">← Plugin reference</a>
<div class="manual">[man: manual.name]</div>

[if: manual.docs.flagExamples.length > 0]
<section class="flag-examples">
	<h2>Flag examples</h2>
	[each: example using manual.docs.flagExamples]
		<p>[example.note]</p>
		[docSnippet: example.template]
	[/each]
</section>
[/if]

<script src="/assets/prism/reference.js" type="module"></script>
