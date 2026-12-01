import { readFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import express from 'express'
import Mote, { expressMote } from 'mote'
import { loadPages, navigation, searchIndex, searchPages, views } from './core/catalog.js'
import { examples, examplePlugins } from './core/examples.js'
import samplePlugin from './plugins/_sample.js'
import codePlugin from './plugins/_code.js'
import { highlight } from './core/highlight.js'
import { flagExamples } from './core/flags.js'

export async function createApp() {
	const app = express()
	app.disable('x-powered-by')
	const mote = await expressMote(app, { throwErrors: true })
	const demo = await Mote({ throwErrors: true })
	demo.use(examplePlugins)
	const samples = Object.fromEntries(Object.entries(examples).map(([key, example]) => [
		key, { ...example, output: demo.merge(example.template, structuredClone(example.payload)) }
	]))
	mote.use(samplePlugin(samples), codePlugin, {
		name: 'docSnippet',
		kind: 'single',
		onProcess: ({ content }) => `<pre><code class="language-mote">${highlight(content)}</code></pre>`
	})
	app.set('views', fileURLToPath(views))
	app.get('/assets/mote.js', (req, res) => res.sendFile(fileURLToPath(new URL('./src/dist/mote.js', import.meta.resolve('mote')))))
	const fromMote = createRequire(import.meta.resolve('mote'))
	const fromMatter = createRequire(fromMote.resolve('@11ty/gray-matter'))
	const vendor = {
		'js-yaml.js': fileURLToPath(new URL('dist/js-yaml.min.js', pathToFileURL(fromMatter.resolve('js-yaml/package.json')))),
		'markdown-it.js': fromMote.resolve('markdown-it/dist/markdown-it.min.js'),
		'markdown-it-attrs.js': fromMote.resolve('markdown-it-attrs/markdown-it-attrs.browser.js'),
		'prism.js': fileURLToPath(import.meta.resolve('prismjs')),
		'prism-json.js': fileURLToPath(import.meta.resolve('prismjs/components/prism-json.js'))
	}
	for (const [name, file] of Object.entries(vendor)) {
		app.get(`/assets/vendor/${name}`, (req, res) => res.sendFile(file, { maxAge: '1h' }))
	}
	app.get('/assets/playground-worker.js', (req, res) => {
		res.set('Content-Security-Policy', "default-src 'none'; script-src 'self'; connect-src 'none'")
		res.sendFile(fileURLToPath(new URL('./public/playground-worker.js', import.meta.url)))
	})
	app.use('/assets', express.static(fileURLToPath(new URL('./public/', import.meta.url))))

	const { version } = JSON.parse(await readFile(new URL(import.meta.resolve('mote/package.json')), 'utf8'))
	const site = { name: 'Mote', version, repository: 'https://github.com/traynham/mote' }
	const manuals = Object.values(mote.plugins).filter(plugin => plugin.suite === 'Core' && plugin.docs)
		.map(plugin => ({
			name: plugin.name, title: plugin.name, url: `/reference/${plugin.name}`,
			category: plugin.category, description: plugin.docs.description, searchText: JSON.stringify(plugin.docs),
			flagExamples: flagExamples[plugin.name] ?? []
		})).sort((a, b) => a.name.localeCompare(b.name))
	const manualByName = new Map(manuals.map(manual => [manual.name, manual]))
	const categories = [...new Set(manuals.map(manual => manual.category))].sort()
		.map(title => ({ title, items: manuals.filter(manual => manual.category === title) }))
	const pages = await loadPages(mote)
	const documents = new Map(pages.map(page => [page.title.toLowerCase(), page.url]))
	const resolveWikiLink = title => documents.get(title.toLowerCase())
	const index = searchIndex(pages, manuals)
	const query = req => typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : ''

	const render = (res, view, page, data = {}) => res.render(view, {
		site, page: { layout: 'site.lay', block: 'body', md: false, ...page },
		navigation: navigation(pages, page.id), _synth: { resolveWikiLink }, ...data
	})

	for (const page of pages) {
		app.get(page.url, (req, res) => render(res, page.id, { id: page.id }, { categories }))
	}
	app.get('/reference/:name', (req, res, next) => {
		const manual = manualByName.get(req.params.name)
		if (!manual) return next()
		render(res, 'manual', { ...manual, id: 'reference' }, { manual })
	})
	app.get('/search', (req, res) => {
		const term = query(req)
		render(res, 'search', { id: 'search', title: 'Search documentation', description: 'Find guides and plugin manuals.' }, {
			search: { query: term, results: searchPages(index, term) }
		})
	})
	const browserExamples = Object.fromEntries(Object.entries(examples).filter(([, example]) => example.browser !== false))
	app.get('/api/playground-presets', (req, res) => res.json(browserExamples))
	app.get('/api/search', (req, res) => res.json(searchPages(index, query(req))))
	app.use((req, res) => render(res.status(404), 'not-found', { title: 'Page not found', description: 'This page does not exist.' }))
	return app
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const app = await createApp()
	const port = Number(process.env.PORT ?? 3102)
	const host = process.env.HOST ?? '127.0.0.1'
	const server = app.listen(port, host, error => {
		if (error) {
			console.error(error.message)
			process.exitCode = 1
			return
		}
		console.log(`Mote docs http://${host}:${server.address().port}`)
	})
}
