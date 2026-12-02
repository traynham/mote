import { readdir, readFile } from 'node:fs/promises'

export const views = new URL('../views/', import.meta.url)

export async function loadPages(mote) {
	const files = (await readdir(views)).filter(file => file.endsWith('.md'))
	const pages = []
	for (const file of files) {
		const source = await readFile(new URL(file, views), 'utf8')
		const { page, content } = mote.readPageTemplate(source)
		if (page.url) pages.push({ ...page, view: file.slice(0, -3), text: content })
	}
	return pages.sort((a, b) => a.order - b.order)
}

export function navigation(pages) {
	const groups = new Map()
	for (const { group, title, url } of pages) {
		if (!groups.has(group)) groups.set(group, { title: group, items: [] })
		groups.get(group).items.push({ title, url })
	}
	return [...groups.values()]
}
