export function createEditor(textarea, language, { compact = false } = {}) {
	const prism = globalThis.Prism
	const grammar = prism?.languages[language]
	if (!grammar) return { refresh() {} }

	const editor = document.createElement('div')
	editor.className = 'code-editor'
	editor.classList.toggle('code-editor-compact', compact)
	const gutter = document.createElement('div')
	gutter.className = 'code-gutter'
	const highlight = document.createElement('pre')
	highlight.className = 'code-highlight'
	const code = document.createElement('code')
	code.className = `language-${language}`
	for (const element of [gutter, highlight]) element.setAttribute('aria-hidden', 'true')
	highlight.append(code)
	textarea.before(editor)
	editor.append(gutter, highlight, textarea)

	let escapeTab = false
	function syncScroll() {
		highlight.scrollTop = textarea.scrollTop
		highlight.scrollLeft = textarea.scrollLeft
		gutter.scrollTop = textarea.scrollTop
	}
	function refresh() {
		const source = textarea.value
		code.innerHTML = prism.highlight(source, grammar, language)
		code.append('\n')
		const lines = source.split('\n').length
		if (compact) editor.style.setProperty('--editor-lines', Math.min(lines, 18))
		else gutter.textContent = Array.from({ length: lines }, (_, index) => index + 1).join('\n')
		syncScroll()
	}

	textarea.addEventListener('input', refresh)
	textarea.addEventListener('scroll', syncScroll)
	textarea.addEventListener('blur', () => { escapeTab = false })
	textarea.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			escapeTab = true
			return
		}
		const allowTab = escapeTab
		escapeTab = false
		if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return

		const { selectionStart: start, selectionEnd: end, value } = textarea
		let insert
		if (event.key === 'Tab' && !compact && !allowTab) insert = '  '
		else if (event.key === 'Enter') {
			const lineStart = value.lastIndexOf('\n', start - 1) + 1
			const indent = /^[ \t]*/.exec(value.slice(lineStart, start))[0]
			if (indent) insert = '\n' + indent
		}
		if (insert === undefined) return
		if (value.length - (end - start) + insert.length > textarea.maxLength) return
		event.preventDefault()
		textarea.setRangeText(insert, start, end, 'end')
		refresh()
	})

	refresh()
	return { refresh }
}
