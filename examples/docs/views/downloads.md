---
title: "Downloads"
description: "Download the Mote authoring skill, Mote and Peggy syntax for Nova, and the Mote grammar for Prism."
group: "Start here"
url: "/downloads"
order: 35
layout: site.lay
block: body
md: false
---

# Downloads

## Mote authoring skill

<a class="primary" href="/assets/downloads/mote-skill.zip" download>Download the Mote skill</a>

Use this skill for Mote templates, MoteScript, JavaScript plugins, and Node,
Express, CLI, and browser integrations. The archive includes a template style
guide and runnable examples. Extract the `mote` directory into a skills
directory supported by your coding assistant. Tools that support project skills
can load it from a repository as well.

<p><a href="[site.repository]/tree/main/tools/skills/mote">Browse the skill source on GitHub</a></p>

## Mote for Nova

<a class="primary" href="/assets/downloads/mote-regex-nova.zip" download>Download Mote Regex for Nova</a>

Extract the ZIP, open `MoteRegex.novaextension`, and choose **Mote Regex** in Nova's
syntax menu. The extension highlights bracket tags, MoteScript, Markdown, HTML,
YAML frontmatter, and fenced JavaScript. The download contains no native libraries.

## Peggy for Nova

<a class="primary" href="/assets/downloads/peggy-nova.zip" download>Download Peggy for Nova</a>

A separate extension for `.peggy` and `.pegjs` grammar files. It highlights
rules, labels, operators, strings, character classes, comments, and common
JavaScript tokens in actions. Extract the archive and open
`Peggy.novaextension` in Nova.

<p><a href="[site.repository]/tree/main/editors/nova">Browse the extension source on GitHub</a></p>

## Mote for Prism

<a class="primary" href="/assets/prism/mote.js" download="prism-mote.js">Download the Prism module</a>

Use the same grammar that highlights Mote and MoteScript in these docs. Load
Prism and a Prism theme, register the module, and give each code block the
`language-mote` class. The example imports a release-pinned copy from jsDelivr.

[docCode]
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.30.0/themes/prism.css">
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.30.0/prism.js" data-manual></script>
<pre><code class="language-mote">Hello, [name]!</code></pre>
<script type="module">
  import installMote from 'https://cdn.jsdelivr.net/gh/traynham/mote@v1.0.0/examples/docs/public/prism/mote.js'

  installMote(window.Prism)
  window.Prism.highlightAll()
</script>
[/docCode]
