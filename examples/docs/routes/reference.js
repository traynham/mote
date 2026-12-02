import { corePlugins } from '../core/plugins.js'

export default function registerReference(app) {
	const mote = app.get('mote')

	app.get('/reference', (req, res) => {
		const categories = new Map()
		for (const plugin of corePlugins(mote)) {
			if (!categories.has(plugin.category)) categories.set(plugin.category, { title: plugin.category, items: [] })
			categories.get(plugin.category).items.push(plugin)
		}
		const ordered = [...categories.values()].sort((a, b) => a.title.localeCompare(b.title))
		res.render('reference', { categories: ordered, currentPath: '/reference' })
	})

	app.get('/reference/:name', (req, res, next) => {
		const plugin = corePlugins(mote).find(entry => entry.name === req.params.name)
		if (!plugin) return next()
		res.render('manual', {
			page: { title: plugin.name, description: plugin.docs.description },
			currentPath: '/reference',
			manual: plugin
		})
	})
}
