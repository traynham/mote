---
title: Playground
description: Edit Mote templates and JSON payloads and render them in your browser.
group: Start here
url: "/playground"
order: 30
layout: site.lay
block: body
md: false
---

# Playground

Edit a template and its JSON payload, then select **Run template**. The browser runs Mote locally and displays the resulting source.

<section class="playground" aria-label="Mote playground">
	<div class="play-controls">
		<label for="play-preset">Example</label>
		<select id="play-preset"></select>
		<button type="button" class="primary" id="play-run">Run template</button>
	</div>
	<div class="play-editors">
		<div>
			<label for="play-template">Mote template</label>
			<textarea id="play-template" spellcheck="false" autocapitalize="off" maxlength="12000" wrap="off" aria-describedby="play-shortcuts"></textarea>
		</div>
		<div>
			<label for="play-payload">JSON payload</label>
			<textarea id="play-payload" spellcheck="false" autocapitalize="off" maxlength="12000" wrap="off" aria-describedby="play-shortcuts"></textarea>
		</div>
	</div>
	<p id="play-shortcuts" class="play-shortcuts">Tab indents. Press Esc, then Tab to move focus. Ctrl or ⌘ + Enter runs the template.</p>
	<p class="play-status" id="play-status" role="status"></p>
	<h2>Rendered output</h2>
	<pre tabindex="0"><code id="play-output"></code></pre>
</section>

<script src="/assets/playground.js" type="module"></script>
