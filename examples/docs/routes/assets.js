import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import express from 'express'

const publicDirectory = new URL('../public/', import.meta.url)
const fromMote = createRequire(import.meta.resolve('mote'))
const fromMatter = createRequire(fromMote.resolve('@11ty/gray-matter'))
const yamlPackage = pathToFileURL(fromMatter.resolve('js-yaml/package.json'))

const vendor = {
	'js-yaml.js': fileURLToPath(new URL('dist/js-yaml.min.js', yamlPackage)),
	'markdown-it.js': fromMote.resolve('markdown-it/dist/markdown-it.min.js'),
	'markdown-it-attrs.js': fromMote.resolve('markdown-it-attrs/markdown-it-attrs.browser.js'),
	'prism.js': fileURLToPath(import.meta.resolve('prismjs')),
	'prism-json.js': fileURLToPath(import.meta.resolve('prismjs/components/prism-json.js'))
}

export default function registerAssets(app) {
	const assets = express.Router()
	assets.get('/mote.js', (req, res) => {
		res.sendFile(fileURLToPath(new URL('./src/dist/mote.js', import.meta.resolve('mote'))))
	})
	for (const [name, file] of Object.entries(vendor)) {
		assets.get('/vendor/' + name, (req, res) => res.sendFile(file, { maxAge: '1h' }))
	}
	assets.get('/playground-worker.js', (req, res) => {
		res.set('Content-Security-Policy', "default-src 'none'; script-src 'self'; connect-src 'none'")
		res.sendFile(fileURLToPath(new URL('playground-worker.js', publicDirectory)))
	})
	assets.use(express.static(fileURLToPath(publicDirectory)))
	app.use('/assets', assets)
}
