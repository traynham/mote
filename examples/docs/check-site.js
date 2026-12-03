import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createApp } from './index.js'
import Mote from 'mote'
import { loadPages } from './core/pages.js'
import { highlight } from './core/highlight.js'
import { examples, examplePlugins } from './examples.js'

let server
let origin

before(async () => {
	server = (await createApp()).listen(0, '127.0.0.1')
	await once(server, 'listening')
	origin = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
	if (server?.listening) await new Promise(resolve => server.close(resolve))
})

async function get(path, status = 200) {
	const response = await fetch(origin + path)
	assert.equal(response.status, status)
	return response
}

test('Mote and MoteScript color expressions and statement heads consistently', () => {
	const statements = [
		['var: step = 0', [['tag-name keyword', 'var'], ['binding', 'step'], ['number', '0']]],
		['while: step < 3', [['tag-name keyword', 'while'], ['variable', 'step'], ['operator', '&lt;']]],
		['loop.count', [['variable', 'loop'], ['member', 'count']]],
		['/while', [['tag-name keyword', '/while']]],
		['page.title.upper()', [['variable', 'page'], ['member', 'title'], ['transformer function', 'upper']]],
		["name || 'Guest'", [['variable', 'name'], ['operator', '||'], ['string', "'Guest'"]]],
		['if: account.active', [['tag-name keyword', 'if'], ['variable', 'account'], ['member', 'active']]],
		['else', [['tag-name keyword', 'else']]],
		['/if', [['tag-name keyword', '/if']]]
	]

	for (const [source, tokens] of statements) {
		for (const template of [`[${source}]`, `[%\n\t${source};\n%]`]) {
			const html = highlight(template)
			for (const [type, value] of tokens) {
				assert.ok(html.includes(`<span class="token ${type}">${value}</span>`), template)
			}
		}
	}
	assert.equal(highlight('Your account is active.'), 'Your account is active.')
	const title = highlight('[title][$title][/title]')
	assert.match(title, /class="token tag-name keyword">title<\/span>/)
	assert.match(title, /class="token operator">\$<\/span><span class="token variable">title<\/span>/)
	assert.match(title, /class="token tag-name keyword">\/title<\/span>/)
})

test('every guide renders through the Mote layout', async () => {
	for (const page of await loadPages(await Mote())) {
		const html = await (await get(page.url)).text()
		assert.ok(html.includes(`<title>${page.title} · Mote</title>`), page.url)
		assert.ok(html.includes('aria-current="page"'), page.url)
		assert.ok(!html.includes('SyntaxError:'), page.url)
	}
	const home = await (await get('/')).text()
	assert.match(home, /data-open-search aria-keyshortcuts="Meta\+K Control\+K"/)
	assert.match(home, /<dialog class="search-palette" id="search-palette"/)
	assert.match(home, /<div class="content-scroll">\s*<main id="content"/)
	assert.match(home, /<section class="hero">\s*<div class="hero-copy">\s*<h1>Mote<\/h1>/)
	assert.match(home, /<strong>Modular Template Engine<\/strong>/)
	assert.match(home, /<h2>What you can build<\/h2>/)
	assert.match(home, /npm install github:traynham\/mote#v/)
	assert.match(home, /Hello, reader!/)
	assert.match(home, /language-json/)
	assert.match(home, /language-mote/)
	assert.match(home, /<style>[\s\S]*background-size: 28px 28px;[\s\S]*<\/style>/)
	const layouts = await (await get('/docs/layouts')).text()
	assert.match(layouts, /<h2>Pass values to a partial<\/h2>/)
	assert.match(layouts, /class="token flag keyword">-scoped<\/span>/)
	assert.match(layouts, /class="wikilink" href="\/docs\/getting-started"/)
	assert.match(layouts, /wikilink--missing/)
	const loops = await (await get('/docs/control-flow')).text()
	assert.match(loops, /class="token compact-block"/)
	assert.match(loops, /<pre>123<\/pre>/)
})

test('multiline samples preserve blank lines and indentation through Markdown', async () => {
	const html = await (await get('/docs/control-flow')).text()
	const demo = await Mote()
	for (const sample of [examples.while, examples.compact]) {
		const figure = [...html.matchAll(/<figure class="sample">[\s\S]*?<\/figure>/g)]
			.find(([markup]) => markup.includes(`<figcaption>${sample.title}</figcaption>`))?.[0]
		assert.ok(figure, sample.title)
		assert.ok(figure.includes(`<pre><code class="language-mote">${highlight(sample.template).replaceAll('\n', '&#10;')}</code></pre>`))
		const output = demo.merge(sample.template).replaceAll('\n', '&#10;')
		assert.ok(figure.includes(`<pre>${output}</pre>`))
		assert.match(figure, /<span>Output<\/span><button[^>]+data-refresh hidden>Refresh<\/button>/)
	}
})

test('offers separate Nova extensions, the Mote skill, and the Prism module', async () => {
	const page = await (await get('/downloads')).text()
	assert.match(page, /Download the Mote skill/)
	assert.match(page, /Download Mote Regex for Nova/)
	assert.match(page, /Download Peggy for Nova/)
	for (const name of ['mote-skill', 'mote-regex-nova', 'peggy-nova']) {
		const path = '/assets/downloads/' + name + '.zip'
		assert.ok(page.includes(path))
		const archive = Buffer.from(await (await get(path)).arrayBuffer())
		assert.equal(archive.subarray(0, 2).toString(), 'PK')
	}
	assert.ok(!page.includes('/assets/downloads/mote-nova.zip'))
	await get('/assets/downloads/mote-nova.zip', 404)
	assert.match(page, /href="\/assets\/prism\/mote\.js" download="prism-mote\.js"/)
	assert.ok(page.includes('https://cdn.jsdelivr.net/gh/traynham/mote@v1.0.0/examples/docs/public/prism/mote.js'))
	assert.match(await (await get('/assets/prism/mote.js')).text(), /export default function installMote/)
})

test('documents and serves a standalone version-pinned CDN example', async () => {
	const url = 'https://cdn.jsdelivr.net/gh/traynham/mote@v1.0.0/src/dist/mote.js'
	const guide = await (await get('/docs/browser')).text()
	assert.ok(guide.includes(url))
	assert.ok(guide.includes('/assets/cdn-example.html'))
	const example = await (await get('/assets/cdn-example.html')).text()
	assert.ok(example.includes(url))
})

test('renders reference manuals and serves styles and browser scripts', async () => {
	const html = await (await get('/reference/each')).text()
	assert.match(html, /<h1>each /)
	assert.match(html, /<h2>Examples<\/h2>/)
	const block = await (await get('/reference/block')).text()
	assert.match(block, /Flag examples/)
	assert.match(block, /class="token flag keyword">-markdown/)
	const include = await (await get('/reference/include')).text()
	assert.match(include, /class="token flag keyword">-scoped/)
	await get('/assets/site.css')
	await get('/assets/site.js')
	await get('/assets/search.js')
	await get('/assets/mote.js')
	await get('/reference/absent', 404)
})

test('plugin guide demonstrates the handler request and renders docs metadata', async () => {
	const html = await (await get('/docs/plugins')).text()
	for (const key of ['inspectCall', 'inspectBody', 'inspectRaw']) {
		assert.ok(html.includes(`<figcaption>${examples[key].title}</figcaption>`))
	}
	assert.match(html, /Write the plugin manual with docs/)
	assert.ok(html.includes("<code>[man: 'square']</code>"))
	assert.match(html, /\[square: user\.score -label\]/)
	assert.ok(html.includes('\n  <span class="token function">onProcess</span>'))
	assert.ok(html.includes('\n    <span class="token keyword">const</span> squared'))
	assert.ok(html.includes('\n      <span class="token literal-property property">template</span>'))
	const mote = await Mote({ throwErrors: true })
	mote.use(examplePlugins)
	const inspect = ({ template, payload }) => JSON.parse(mote.merge(template, structuredClone(payload)))
	const call = inspect(examples.inspectCall)
	assert.deepEqual(call.contents, ['Ada', '!'])
	assert.deepEqual(call.cargo.attributes, { tone: 'formal' })
	assert.deepEqual(call.cargo.flags, ['caps'])
	assert.deepEqual(call.payload.user, { name: 'Ada' })
	const container = inspect(examples.inspectBody)
	assert.equal(container.content, 'Hello Ada!')
	assert.equal(container.contentRaw, 'Hello [user.name]!')
	assert.deepEqual(container.cargo.classes, ['featured'])
	assert.equal(container.cargo.id, 'welcome')
	const deferred = inspect(examples.inspectRaw)
	assert.equal(deferred.paramsRaw, "user.name != 'Guest'")
	assert.equal(deferred.contentRaw, 'Hello [user.name]!')
	assert.equal(deferred.content, '')
	assert.equal(mote.merge('[square: 5 -label]'), 'Result: 25')
	const manual = mote.merge("[man: 'square']")
	assert.match(manual, /<td>-label<\/td>/)
	assert.match(manual, /Result: 25/)
})

test('serves the playground, presets, and an isolated local browser worker', async () => {
	const html = await (await get('/playground')).text()
	assert.match(html, /<h1>Playground<\/h1>/)
	assert.match(html, /id="play-template"/)
	assert.match(html, /id="play-shortcuts"/)
	await get('/assets/editor.js')
	await get('/assets/sample-editor.js')
	const presets = await (await get('/api/playground-presets')).json()
	assert.equal(presets.hello.template, 'Hello, [name]!')
	assert.equal(presets.page, undefined)
	assert.ok(presets.math)
	assert.match(presets.compact.template, /^\[%/)
	await get('/assets/example-plugins.js')
	assert.match((await get('/assets/playground-worker.js')).headers.get('content-security-policy'), /connect-src 'none'/)
	await get('/assets/vendor/markdown-it.js')
	await get('/assets/vendor/markdown-it-attrs.js')
	await get('/assets/vendor/js-yaml.js')
})

test('search finds guides and plugins and safely echoes search text', async () => {
	const index = await (await get('/api/search?q=layout')).json()
	assert.ok(index.some(item => item.url === '/docs/layouts'))
	assert.ok(index.some(item => item.url === '/reference/layout'))
	const result = await (await get('/search?q=layout')).text()
	assert.match(result, /class="search-list"/)
	const escaped = await (await get('/search?q=' + encodeURIComponent('"><script>bad()</script>'))).text()
	assert.doesNotMatch(escaped, /<script>bad/)
	assert.match(escaped, /No results/)
})
