# Mote documentation site

This Express site uses Mote for its HTML layout, Markdown guides, includes,
navigation loops, wiki links, collected CSS, custom example tags, and built-in
plugin manuals. Search uses view frontmatter, guide text, and the registered
plugins' documentation. The playground runs editable templates and JSON payloads in an isolated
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

- Add a `.md` view in `views/` with `title`, `description`, `url`, `group`,
  and `order` in its YAML frontmatter. The page route, sidebar, search, and
  wiki-link resolver all use that frontmatter.
- Use `.lay` for layouts and `.inc` for reusable includes.
- Add custom Express endpoints in `routes/`. Each JavaScript file exports a
  function that takes the Express app and registers its routes.
- Add runnable examples to `examples.js` and use the `docSample` tag in the view.
- Update built-in manuals and flag examples in the plugin's `docs` object.
- After editing the downloadable skill or Nova extensions, rebuild the ZIPs
  with `bash scripts/package-docs-downloads.sh` from the repository root.
- Run `npm --prefix examples/docs test` to check routes, search, and examples.
