# Mote for Nova

Syntax highlighting for Mote templates and MoteScript, with Markdown, HTML,
YAML frontmatter, CSS, and JavaScript in the same document.

The Mote syntax recognizes `.md` views, `.lay` layouts, `.inc` fragments, and
`.mote` templates.
For a plain text template, select Mote in Nova's syntax menu.

The extension requires Nova 12 or newer. Its Tree-sitter libraries include
Apple silicon and Intel builds. Third-party notices are in `Licenses/`.

## Install from a trusted local checkout

The native parsers have ad hoc signatures. macOS Gatekeeper can block them
when the bundle comes from a downloaded ZIP. For development, use the bundle
in a trusted Git checkout. From the repository root, run:

```sh
nova extension activate editors/nova/Mote.novaextension
```

Open a Mote document and select **Mote** in Nova's syntax menu if needed.
Public distribution of the native parsers requires Developer ID signing and
[Apple notarization](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution).
