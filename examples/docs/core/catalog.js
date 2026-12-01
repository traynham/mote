import { readFile } from 'node:fs/promises'

const routes = {
	index: '/',
	'getting-started': '/docs/getting-started',
	syntax: '/docs/syntax',
	'control-flow': '/docs/control-flow',
	layouts: '/docs/layouts',
	plugins: '/docs/plugins',
	browser: '/docs/browser',
	cli: '/docs/cli',
	playground: '/playground',
	reference: '/reference'
}

export const views = new URL('../views/', import.meta.url)

export async function loadPages(mote) {
	return Promise.all(Object.entries(routes).map(async ([id, url]) => {
		const source = await readFile(new URL(`${id}.md`, views), 'utf8')
		const { page, content } = mote.readPageTemplate(source)
		return { ...page, id, url, text: content }
	}))
}

export function navigation(pages, active) {
	return [...new Set(pages.map(page => page.group))].map(group => ({
		title: group,
		items: pages.filter(page => page.group === group).map(page => ({ ...page, active: page.id === active }))
	}))
}

export function searchIndex(pages, manuals) {
	return [...pages, ...manuals.map(({ searchText, ...manual }) => ({ ...manual, group: 'Plugin', text: searchText }))]
}

export function searchPages(index, query) {
	const terms = query.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) ?? []
	if (!terms.length) return []
	return index.flatMap(({ text, ...page }) => {
		const title = page.title.toLowerCase()
		const summary = page.description.toLowerCase()
		const body = text.toLowerCase()
		const scores = terms.map(term => title.includes(term) ? 8 : summary.includes(term) ? 4 : body.includes(term) ? 1 : 0)
		return scores.includes(0) ? [] : [{ ...page, score: scores.reduce((sum, score) => sum + score, 0) }]
	}).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 16)
}
