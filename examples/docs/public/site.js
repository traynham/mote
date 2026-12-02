document.addEventListener('click', event => {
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
