import { fileURLToPath, pathToFileURL } from 'node:url'
import express from 'express'
import { expressMote } from 'mote'
import motePackage from 'mote/package.json' with { type: 'json' }
import { loadPages, navigation, views } from './core/pages.js'
import registerDocumentationTags from './plugins/_register.js'
import registerRoutes from './routes/index.js'

export async function createApp() {
	const app = express()
	app.disable('x-powered-by')
	app.set('views', fileURLToPath(views))

	const mote = await expressMote(app, { throwErrors: true })
	app.set('mote', mote)
	await registerDocumentationTags(mote)

	const pages = await loadPages(mote)
	app.set('pages', pages)
	app.locals.navigation = navigation(pages)
	app.locals.site = {
		name: 'Mote',
		version: motePackage.version,
		repository: motePackage.repository.url.replace(/^git\+/, '').replace(/\.git$/, ''),
		install: `npm install github:traynham/mote#v${motePackage.version}`
	}

	const urls = new Map(pages.map(({ title, url }) => [title.toLowerCase(), url]))
	app.use((req, res, next) => {
		res.locals._synth = { resolveWikiLink: title => urls.get(title.toLowerCase()) }
		next()
	})

	await registerRoutes(app)
	app.use((req, res) => res.status(404).render('not-found'))
	return app
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const app = await createApp()
	const host = process.env.HOST ?? '127.0.0.1'
	const port = Number(process.env.PORT ?? 3102)
	const server = app.listen(port, host, error => {
		if (error) {
			console.error(error.message)
			process.exitCode = 1
			return
		}
		console.log(`Mote docs http://${host}:${server.address().port}`)
	})
}
