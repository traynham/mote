import Mote from 'mote'
import { examples, examplePlugins } from '../examples.js'
import { highlight } from '../core/highlight.js'
import samplePlugin from './_sample.js'
import codePlugin from './_code.js'

export default async function registerDocumentationTags(mote) {
	const demo = await Mote({ throwErrors: true })
	demo.use(examplePlugins)

	const samples = {}
	for (const [name, example] of Object.entries(examples)) {
		const output = demo.merge(example.template, structuredClone(example.payload))
		samples[name] = { ...example, output }
	}

	mote.use(samplePlugin(samples), codePlugin, {
		name: 'docSnippet',
		kind: 'single',
		onProcess({ content }) {
			return `<pre><code class="language-mote">${highlight(content)}</code></pre>\n`
		}
	})
}
