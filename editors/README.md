# Nova extensions

`nova/Mote.novaextension` is the Mote extension adapted from the
[mote-syntaxes workspace](https://github.com/traynham/mote-syntaxes). It contains
the original highlighting queries and modified Markdown and YAML side parsers.
The native libraries include Apple silicon and Intel builds.
The Tree-sitter bundle is available here for development.

`nova/Peggy.novaextension` is an independent extension with its own manifest
and regex syntax. It does not need Mote to highlight a Peggy grammar.

`nova/MoteRegex.novaextension` is a separate Mote prototype with no native
libraries. Use manual syntax selection in Nova to compare the two versions
with `fixtures/mote-regex.md`.

## Updating the Mote parser

The Mote grammar, external scanner, and generated parser are in
`tree-sitter-mote/`. When you change the grammar, from the repository root run:

```sh
npm --prefix editors/tree-sitter-mote install
npm --prefix editors/tree-sitter-mote run generate -- --abi 14
npm --prefix editors/tree-sitter-mote test
bash editors/build-mote-parser.sh
nova extension validate editors/nova/Mote.novaextension
```

The build script rebuilds the Mote library. Markdown and YAML sources and their
build instructions are in the mote-syntaxes workspace. Keep the upstream
licenses with the bundle if you replace those libraries.
