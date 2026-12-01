# Mote documentation site

This Express site uses Mote for its HTML layout, Markdown guides, includes,
navigation loops, wiki links, collected CSS, custom example tags, and built-in
plugin manuals. Search indexes frontmatter, guide text, and plugin manuals at
startup. The playground runs editable templates and JSON payloads in an isolated
browser worker. Its preset templates come from the example catalog.

## Run locally

Requires Node.js 24 or newer. From the Mote checkout root:

~~~sh
npm install
npm install --prefix examples/docs
npm --prefix examples/docs start
~~~

Open http://127.0.0.1:3102. Set `HOST` and `PORT` for your hosting environment.
The app imports `mote` as a normal dependency. Its local file dependency points
at the checkout so the documentation stays in sync with the engine.

## Maintain the site

- Add a Markdown view in `views/` with title, description, and group in its YAML
  frontmatter, then add its route in `core/catalog.js`.
- Add runnable examples to `core/examples.js` and reference them with the
  documentation sample plugin.
- Update built-in manuals in the plugins' `docs` objects.
- Run `npm --prefix examples/docs test` to check routes, search, and examples.
