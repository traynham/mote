import { createEditor } from './editor.js'
import installMote from './prism/mote.js'

if (globalThis.Prism && globalThis.Worker) {
	installMote(Prism)
	for (const sample of document.querySelectorAll('.sample')) setupSample(sample)
}

function setupSample(sample) {
	const refresh = sample.querySelector('[data-refresh]')
	if (!refresh) return
	const source = sample.querySelector('pre')
	const payloadPanel = sample.querySelector('[data-payload]')
	const payloadSource = payloadPanel.querySelector('pre')
	const output = sample.querySelector('.sample-result pre')
	const status = sample.querySelector('[role="status"]')
	const title = sample.querySelector('figcaption').textContent
	const field = edit(source, 'mote', `${title} template`)
	const payloadField = edit(payloadSource, 'json', `${title} payload`)
	payloadPanel.hidden = false
	refresh.hidden = false
	refresh.setAttribute('aria-label', `Refresh output for ${title}`)

	let active
	let lastInput = readInput()

	function readInput() {
		return JSON.stringify([field.value, payloadField.value])
	}

	function render() {
		const template = field.value
		const input = readInput()
		if (active?.input === input) return
		active?.close()
		lastInput = input
		let payload
		try {
			payload = JSON.parse(payloadField.value)
			if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('Enter a JSON object.')
		} catch (error) {
			status.textContent = `Payload error: ${error.message}`
			return
		}
		status.textContent = 'Rendering…'
		const worker = new Worker('/assets/playground-worker.js')
		const timeout = setTimeout(() => finish({ error: 'Rendering timed out.' }), 3000)
		active = { input, close }

		function close() {
			clearTimeout(timeout)
			worker.terminate()
			active = undefined
		}

		function finish({ error, output: result }) {
			if (active?.close !== close) return
			close()
			status.textContent = error || 'Output updated.'
			if (error) {
				output.textContent = ''
			} else if (output.hasAttribute('data-json')) {
				output.innerHTML = Prism.highlight(result, Prism.languages.json, 'json')
			} else {
				output.textContent = result
			}
		}

		worker.addEventListener('message', ({ data }) => finish(data))
		worker.addEventListener('error', () => finish({ error: 'The browser renderer could not start.' }))
		worker.postMessage({ template, payload, frontmatter: sample.hasAttribute('data-frontmatter') })
	}

	refresh.addEventListener('click', render)
	for (const editor of [field, payloadField]) {
		editor.addEventListener('blur', () => {
			if (readInput() !== lastInput) render()
		})
		editor.addEventListener('keydown', event => {
			if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
				event.preventDefault()
				render()
			}
		})
	}
}

function edit(source, language, label) {
	const field = document.createElement('textarea')
	field.value = source.textContent
	field.maxLength = 12000
	field.spellcheck = false
	field.autocapitalize = 'off'
	field.wrap = 'off'
	field.setAttribute('aria-label', label)
	field.setAttribute('aria-description', 'Edits run when you leave the editor. Press Control or Command plus Enter to run now.')
	source.replaceWith(field)
	createEditor(field, language, { compact: true })
	return field
}
