const trigger = document.querySelector('[data-open-search]')
const palette = document.querySelector('#search-palette')
const form = palette.querySelector('form')
const input = palette.querySelector('input')
const results = palette.querySelector('.palette-results')
const status = palette.querySelector('[role="status"]')
let previousFocus
let pending
let timer

if (/Mac|iPhone|iPad/.test(navigator.platform)) trigger.querySelector('kbd').textContent = '⌘ K'

function openSearch() {
	if (palette.open) return
	previousFocus = document.activeElement
	palette.showModal()
	input.select()
}

function stopSearch() {
	clearTimeout(timer)
	pending?.abort()
	pending = undefined
}

trigger.addEventListener('click', event => {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
	event.preventDefault()
	openSearch()
})

document.addEventListener('keydown', event => {
	if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
		event.preventDefault()
		openSearch()
	}
})

palette.querySelector('[data-close-search]').addEventListener('click', () => palette.close())
palette.addEventListener('click', event => {
	if (event.target === palette) palette.close()
})
palette.addEventListener('close', () => {
	stopSearch()
	form.reset()
	results.replaceChildren()
	status.textContent = ''
	previousFocus?.focus()
})

input.addEventListener('input', () => {
	stopSearch()
	results.replaceChildren()
	const query = input.value.trim()
	status.textContent = query ? 'Searching…' : ''
	if (!query) return

	timer = setTimeout(async () => {
		const request = new AbortController()
		pending = request
		try {
			const response = await fetch('/api/search?q=' + encodeURIComponent(query), { signal: request.signal })
			if (!response.ok) throw new Error('Search failed')
			const matches = (await response.json()).slice(0, 8)
			if (pending !== request) return
			for (const match of matches) {
				const item = document.createElement('li')
				const link = document.createElement('a')
				const group = document.createElement('small')
				link.href = match.url
				link.textContent = match.title
				group.textContent = match.group
				link.append(group)
				item.append(link)
				results.append(item)
			}
			status.textContent = matches.length ? '' : 'No matching pages.'
		} catch (error) {
			if (pending === request) status.textContent = 'Search is unavailable. Try the full results page.'
		}
	}, 140)
})

palette.addEventListener('keydown', event => {
	if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
	const links = [...results.querySelectorAll('a')]
	const focused = links.indexOf(document.activeElement)
	if (!links.length || (focused < 0 && event.target !== input)) return
	event.preventDefault()
	if (event.key === 'ArrowDown') (links[focused + 1] ?? input).focus()
	else (focused === 0 ? input : links[focused < 0 ? links.length - 1 : focused - 1]).focus()
})

input.addEventListener('keydown', event => {
	if (event.key !== 'Enter' || event.isComposing) return
	const first = results.querySelector('a')
	if (!first) return
	event.preventDefault()
	first.click()
})
