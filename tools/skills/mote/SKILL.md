---
name: mote
description: Author, edit, and troubleshoot Mote templates, MoteScript, JavaScript tag plugins, and Node, Express, CLI, or browser integrations. Use for Mote square-bracket tags, Markdown views, layouts, include fragments, render payloads, or plugin manuals.
---

# Mote

Mote is the Modular Template Engine. Its JavaScript plugins provide tags for
Markdown, loops, layouts, and other render features.

1. Read the nearest views, layouts, package version, and render entry point.
2. Use Markdown views (`.md`), layouts (`.lay`), include fragments (`.inc`),
   or standalone plain text (`.txt`). Keep page wrappers in the layout.
3. Use template tags for presentation and pass application data in the payload.
   Keep reusable tag behavior in the plugin that owns it.
4. Test with representative payloads, including absent fields and empty
   collections. Verify both runtimes if the change promises Node and browser support.

## Common patterns

```mote
Hello, [name || 'Guest']!
[page.title.upper()]
[if: account.active]Active[else]Inactive[/if]
[each: item using items][item][if: !loop.last], [/if][/each]
[include: 'partials/card.inc', cardProps -scoped]
```

Use YAML frontmatter for view metadata. A layout can render a Markdown body with
`[block: 'body' -markdown][/block]`. Use `[$title]` when a payload key is also an HTML
tag name. Escape untrusted text where the output expects HTML, using
`[escape_html: value]` for HTML text. URL and JavaScript contexts have different
encoding requirements.

Mote trims one immediate line ending after a tag by default. Use
`trimTagReturns: false` where line breaks are part of the output. MoteScript
uses `[%` and `%]` with newline or semicolon separators.

## References

- Read [Templates](references/templates.md) for MoteScript, layouts, includes,
  whitespace, and the template authoring style.
- Read [Integration and plugins](references/integration.md) for Node, Express,
  CLI, the browser bundle, plugin hooks, handler data, and manual metadata.
