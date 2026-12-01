import { createEditor } from './editor.js'
import installMote from './prism/mote.js'

const preset = document.querySelector('#play-preset')
const template = document.querySelector('#play-template')
const payload = document.querySelector('#play-payload')
const status = document.querySelector('#play-status')
const output = document.querySelector('#play-output')
const run = document.querySelector('#play-run')
if (globalThis.Prism) installMote(Prism)
const templateEditor = createEditor(template, 'mote')
const payloadEditor = createEditor(payload, 'json')

let worker
let timeout
let examples

function stop() {
	clearTimeout(timeout)
	worker?.terminate()
	worker = undefined
	run.disabled = false
}

function render() {
	stop()
	output.textContent = ''
	let data
	try {
		data = JSON.parse(payload.value)
		if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('Enter a JSON object.')
	} catch (error) {
		status.textContent = `Payload error: ${error.message}`
		return
	}
	run.disabled = true
	status.textContent = 'Rendering…'
	worker = new Worker('/assets/playground-worker.js')
	worker.addEventListener('message', ({ data: result }) => {
		stop()
		status.textContent = result.error || 'Render complete'
		output.textContent = result.output ?? ''
	})
	worker.addEventListener('error', () => {
		stop()
		status.textContent = 'The browser renderer could not start.'
	})
	timeout = setTimeout(() => {
		stop()
		status.textContent = 'Rendering timed out.'
	}, 3000)
	worker.postMessage({ template: template.value, payload: data })
}

function loadExample() {
	const example = examples[preset.value]
	template.value = example.template
	payload.value = JSON.stringify(example.payload ?? {}, null, 2)
	templateEditor.refresh()
	payloadEditor.refresh()
	render()
}

run.addEventListener('click', render)
preset.addEventListener('change', loadExample)
for (const field of [template, payload]) {
	field.addEventListener('keydown', event => {
		if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
			event.preventDefault()
			render()
		}
	})
}

try {
	const response = await fetch('/api/playground-presets')
	if (!response.ok) throw new Error('Could not load examples.')
	examples = await response.json()
	for (const [key, example] of Object.entries(examples)) preset.add(new Option(example.title, key))
	loadExample()
} catch (error) {
	status.textContent = error.message
}
