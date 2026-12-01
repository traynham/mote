const form = document.querySelector('.quick-search')
const input = form.querySelector('input')
const panel = document.querySelector('#quick-results')
let pending
let timer

function closeResults() {
	panel.hidden = true
	pending?.abort()
	clearTimeout(timer)
}

input.addEventListener('input', () => {
	closeResults()
	const query = input.value.trim()
	if (!query) return
	timer = setTimeout(async () => {
		pending = new AbortController()
		try {
			const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: pending.signal })
			if (!response.ok || query !== input.value.trim()) return
			const results = (await response.json()).slice(0, 6)
			const items = results.map(result => {
				const link = document.createElement('a')
				const category = document.createElement('small')
				link.href = result.url
				link.textContent = result.title
				category.textContent = result.group
				link.append(category)
				return link
			})
			if (!items.length) {
				const empty = document.createElement('p')
				empty.textContent = 'No matching pages'
				items.push(empty)
			}
			panel.replaceChildren(...items)
			panel.hidden = false
		} catch (error) {
			if (error.name !== 'AbortError') closeResults()
		}
	}, 140)
})

document.addEventListener('keydown', event => {
	if (event.key === 'Escape' && form.contains(document.activeElement)) {
		closeResults()
		input.focus()
	}
	if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
		!event.target.closest('input, textarea, select, [contenteditable]')) {
		event.preventDefault()
		input.focus()
	}
	if (event.key === 'ArrowDown' && event.target === input && !panel.hidden) {
		const first = panel.querySelector('a')
		if (first) {
			event.preventDefault()
			first.focus()
		}
	}
})
document.addEventListener('click', event => {
	if (!form.contains(event.target)) closeResults()
	const button = event.target.closest('[data-copy]')
	if (!button) return
	const sample = button.closest('.sample')
	const editor = sample.querySelector('textarea')
	const code = sample.querySelector('pre code')
	Promise.resolve().then(() => navigator.clipboard.writeText(editor?.value ?? code.textContent)).then(() => {
		button.textContent = 'Copied'
		setTimeout(() => { button.textContent = 'Copy' }, 1200)
	}).catch(() => {
		if (editor) {
			editor.select()
			return
		}
		const range = document.createRange()
		range.selectNodeContents(code)
		const selected = window.getSelection()
		selected.removeAllRanges()
		selected.addRange(range)
	})
})

if (document.querySelector('.sample [data-refresh]')) import('./sample-editor.js')

const mobile = matchMedia('(max-width: 740px)')
const navigation = document.querySelector('.mobile-nav')
function syncNavigation() { navigation.open = !mobile.matches }
syncNavigation()
mobile.addEventListener('change', syncNavigation)
