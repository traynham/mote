# Mote Regex for Nova

Extract the ZIP, open `MoteRegex.novaextension` in Nova, and select **Mote Regex**
from the syntax menu for a template. This prototype has a separate extension
identifier and uses manual syntax selection so it can coexist with your current
Mote and Markdown settings.

The grammar highlights Mote tags, MoteScript, common Markdown, YAML frontmatter,
and mixed HTML. HTML script and style elements have their own language regions.
A regex grammar provides highlighting and can approximate matching paired tags.
Tree-sitter remains available for structured parsing.

See `editors/fixtures/mote-regex.md` in the repository for a mixed-language sample.
