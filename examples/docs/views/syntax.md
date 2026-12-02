---
title: "Template syntax"
description: "Payload lookups, single and container tags, value transformers, and Markdown."
group: "Guides"
url: "/docs/syntax"
order: 40
layout: site.lay
block: body
md: false
---

# Template syntax

A template combines ordinary text and square-bracket tags. Use a dotted path to read a nested value. A value transformer calls a plugin with the preceding value, and a fallback expression can supply a default.

[docSample: 'transform']

## Tag names and literal text

Paired HTML tags render elements. Prefix a path with a dollar sign to force a payload lookup when the key shares a tag name. Escape HTML before rendering data that should appear as text.

[docSample: 'escape']

## Format JSON

The stringify plugin accepts a pretty-print flag for readable JSON.

[docSample: 'json']

## Markdown, CSS, and scripts

Mote can render Markdown explicitly or automatically for Markdown views. Inline Markdown links and images pass through to markdown-it. Complete HTML script and style elements preserve literal brackets. For styles that belong in the document head, see [[Pages and layouts]].
