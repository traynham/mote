import { fileURLToPath } from 'node:url'
import express from 'express'
import { expressMote } from '../../../index.js'

const app = express()
await expressMote(app)
app.set('views', fileURLToPath(new URL('./views/', import.meta.url)))

app.locals.site = { title: 'Mote Starter' }

const documents = new Map([
	['Home', '/'],
	['Guide', '/guide']
])
const resolveWikiLink = title => documents.get(title)

app.get('/', (req, res) => {
	res.render('index', {
		page: { title: 'Welcome to Mote' },
		_synth: { resolveWikiLink }
	})
})

app.get('/guide', (req, res) => {
	res.render('guide', { _synth: { resolveWikiLink } })
})

const port = Number(process.env.PORT ?? 3101)
app.listen(port, '127.0.0.1', () => {
	console.log(`Mote starter listening on http://127.0.0.1:${port}`)
})
