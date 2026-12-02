import { examples } from '../examples.js'

export default function registerPlayground(app) {
	const presets = Object.fromEntries(Object.entries(examples).filter(([, example]) => example.browser !== false))
	app.get('/api/playground-presets', (req, res) => res.json(presets))
}
