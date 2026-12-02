import { readdir } from 'node:fs/promises'

export default async function registerRoutes(app) {
	const files = await readdir(new URL('./', import.meta.url), { withFileTypes: true })
	for (const file of files.sort((a, b) => a.name.localeCompare(b.name))) {
		if (!file.isFile() || file.name === 'index.js' || file.name.startsWith('_') || !file.name.endsWith('.js')) continue
		const { default: register } = await import(new URL(file.name, import.meta.url))
		await register(app)
	}
}
