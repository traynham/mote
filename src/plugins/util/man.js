export default {
	name: 'man',
	author: 'Jesse Traynham',
	category: 'Info',
	kind: 'single',
	version: '1.0.0',

	docs: {
		flagExamples: [{ template: "[man: 'each' -html]", note: 'Render an HTML manual. HTML is also the default.' }],
		description: 'Display the manual for a plugin.',
		syntax: "[man: 'plugin']",
		flags: {
			html: 'Render HTML. This is the default.',
			text: 'Reserved for text output.',
			markdown: 'Reserved for Markdown output.'
		},
		content: [
			{ name: 'plugin', type: 'string', required: true, description: 'Name of the plugin to document.' }
		]
	},

	onProcess(req) {
		const plugin = req.engine.plugins[req.content]

		if (!plugin) {
			console.log(`${req.content} not found`)
			return `${req.content} not found`
		}

		if (!plugin.docs) {
			console.log(`${req.content} docs not found`)
			return `${req.content} docs not found`
		}

		const { flags } = req.cargo
		if (flags.includes('text')) return this.onText(plugin)
		if (flags.includes('markdown')) return this.onMarkdown(plugin)
		return this.onHTML(plugin, req)
	},

	onText(plugin) {
		console.log(`...doing man text for ${plugin.name}`)
	},

	onMarkdown(plugin) {
		console.log(`...doing man markdown for ${plugin.name}`)
	},

	onHTML(plugin, req) {
		const { docs } = plugin
		const escape = value => {
			const content = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value ?? '')
			return req.engine.runPlugin('escape_html', { content })
		}
		const code = (value, language) => `<pre><code${language ? ` class="language-${language}"` : ''}>${escape(value)}</code></pre>`
		const table = (columns, rows) => {
			if (!rows.length) return '<p><em>None</em></p>'
			const head = columns.map(column => `<th>${column}</th>`).join('')
			const body = rows.map(row => `<tr>${row.map(value => `<td>${escape(value)}</td>`).join('')}</tr>`).join('\n')
			return `<table><thead><tr>${head}</tr></thead><tbody>\n${body}\n</tbody></table>`
		}
		const fields = items => table(['Name', 'Type', 'Required', 'Description'], (items ?? []).map(field => [
			field.name,
			Array.isArray(field.type) ? field.type.join(', ') : field.type,
			field.required,
			field.description
		]))
		const examples = (docs.examples ?? []).map(example => [
			code(example.template ?? example.input, 'mote'),
			example.payload !== undefined ? '<p>Payload</p>' + code(example.payload, typeof example.payload === 'object' ? 'json' : undefined) : '',
			example.output !== undefined ? '<p>Output</p>' + code(example.output) : '',
			example.note ? `<p>${escape(example.note)}</p>` : ''
		].join('')).join('\n')

		const heading = plugin.version ? `${plugin.name} (${plugin.version})` : plugin.name
		const description = docs.description ?? plugin.description
		return [
			`<h1>${escape(heading)}</h1>`,
			description ? `<p>${escape(description)}</p>` : '',
			table(['Field', 'Value'], [
				['Author', plugin.author],
				['Category', plugin.category],
				['Kind', plugin.kind],
				['Aliases', [].concat(plugin.aliases ?? []).join(', ')]
			]),
			'<h2>Syntax</h2>',
			code(docs.syntax, 'mote'),
			'<h2>Flags</h2>',
			table(['Flag', 'Description'], Object.entries(docs.flags ?? {}).map(([flag, text]) => [`-${flag}`, text])),
			'<h2>Content</h2>',
			fields(docs.content),
			'<h2>Parameters</h2>',
			fields(docs.params),
			'<h2>Examples</h2>',
			examples || '<p><em>None</em></p>'
		].join('\n')
	}
}
