---
title: "Command line"
description: "Render templates with the mote command, JSON payloads, and standard input."
group: "Guides"
url: "/docs/cli"
order: 90
layout: site.lay
block: body
md: false
---

# Command line

The package exposes a **mote** executable. In a checkout, run **node bin/mote.js** with the same arguments.

[docCode]
mote view.md --data payload.json --output index.html
mote view.md --views ./templates
printf 'Hello, [name]!' | mote - --data payload.json
[/docCode]

~~~json
{ "name": "reader", "site": { "title": "My site" } }
~~~

| Argument | Purpose |
| --- | --- |
| Template path or dash | Read a file or standard input. |
| --data or -d | Load a JSON object as the render payload. |
| --views | Set the base directory for layouts and includes. |
| --output or -o | Write to a file. Output goes to stdout by default. |
| --help or -h | Print command usage. |

Syntax errors go to stderr with a nonzero exit code. To practice with a complete template, run the control-flow starter in the repository.

~~~sh
node bin/mote.js examples/starters/control-flow.txt
~~~
