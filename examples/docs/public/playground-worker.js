/* The worker has no page DOM and cannot fetch data. */
importScripts('/assets/vendor/markdown-it.js', '/assets/vendor/markdown-it-attrs.js')
globalThis.window = { markdownit: globalThis.markdownit, markdownItAttrs: globalThis.markdownItAttrs }
globalThis.document = {
	head: { querySelector: () => null, appendChild() {} },
	createElement: () => ({}),
	querySelector: () => ({})
}
const runtime = Promise.all([import('/assets/mote.js'), import('/assets/example-plugins.js')]).then(([{ default: mote }, { examplePlugins }]) => {
	delete mote.plugins.include
	return mote.use(examplePlugins)
})

self.addEventListener('message', async ({ data }) => {
	try {
		const mote = await runtime
		let { template, payload } = data
		const frontmatter = data.frontmatter && /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(template)
		if (frontmatter?.index === 0) {
			importScripts('/assets/vendor/js-yaml.js')
			const defaults = globalThis.jsyaml.load(frontmatter[1], { schema: globalThis.jsyaml.JSON_SCHEMA })
			payload = { ...payload, page: { ...defaults, ...payload.page } }
			template = template.slice(frontmatter[0].length)
		}
		const output = mote.process(template, payload, { throwErrors: true })
		self.postMessage({ output: output.slice(0, 40000) })
	} catch (error) {
		self.postMessage({ error: error.message })
	}
})
