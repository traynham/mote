# Mote starters

From the repository root, run `npm install` with Node.js 24 or newer.

- `node examples/starters/basic.js` prints a merged Markdown template.
- `node examples/starters/plugins.js` registers a package of math tags and a runtime-specific tag.
- `node bin/mote.js examples/starters/control-flow.synth` renders a template with typed variables, loops, and a value transformer.
- `npm run express_example` serves the starter at `http://127.0.0.1:3101/`.
  The home page demonstrates route-supplied page values and an unresolved wiki link.
  The guide uses frontmatter. Both pages share a layout, site values, and CSS
  collected from the layout and an include. Set `PORT` to use another port.
