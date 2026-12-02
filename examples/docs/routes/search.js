import { corePlugins } from '../core/plugins.js'

export default function registerSearch(app) {
	const mote = app.get('mote')

	function search(req) {
		const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : ''
		const terms = query.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) ?? []
		if (!terms.length) return { query, results: [] }

		const manuals = corePlugins(mote).map(({ name, docs }) => ({
			title: name,
			url: '/reference/' + name,
			description: docs.description,
			group: 'Plugin',
			text: JSON.stringify(docs)
		}))
		const entries = [...app.get('pages'), ...manuals]
		const results = []
		for (const { title, url, description = '', group, text } of entries) {
			const heading = title.toLowerCase()
			const summary = description.toLowerCase()
			const body = text.toLowerCase()
			const scores = terms.map(term => {
				if (heading.includes(term)) return 8
				if (summary.includes(term)) return 4
				return body.includes(term) ? 1 : 0
			})
			if (scores.includes(0)) continue
			const score = scores.reduce((sum, value) => sum + value, 0)
			results.push({ title, url, description, group, score })
		}
		results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
		return { query, results: results.slice(0, 16) }
	}

	app.get('/search', (req, res) => res.render('search', { search: search(req) }))
	app.get('/api/search', (req, res) => res.json(search(req).results))
}
