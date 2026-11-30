import { expect, jest, test } from '@jest/globals'
import TextSynth from '../index.js'
import { plugins as browserPlugins } from '../../../src/dist/plugins.js'

const textSynth = await TextSynth()

test('reports missing plugins and missing documentation', () => {
	expect(textSynth.merge("[man: 'unknown_plugin']")).toBe('unknown_plugin not found')
	textSynth.use({ name: 'undocumented', kind: 'single', onProcess: () => '' })
	expect(textSynth.merge("[man: 'undocumented']")).toBe('undocumented docs not found')
})

test('renders an HTML manual with the plugin name and usage sections', () => {
	const html = textSynth.merge("[man: 'markdown']")
	expect(html).toContain('<h1>markdown (1.0.0)</h1>')
	expect(html).toContain('<h2>Syntax</h2>')
	expect(html).toContain('<h2>Content</h2>')
	expect(html).toContain('-keepTabs')
	expect(html).toContain('&lbrack;markdown&rbrack;')
})

test('shows parameters and safely prints example payloads and output', () => {
	const html = textSynth.merge("[man: 'groupBy']")
	expect(html).toContain('&quot;kind&quot;: &quot;Fruit&quot;')
	expect(html).toContain('Fruit: 2; Uncategorized: 1;')
	expect(textSynth.merge("[man: 'count']")).toContain('<td>query</td>')
	expect(textSynth.merge("[man: 'html_tag']")).toContain('&lt;div')
})

test('every built-in provides the same nested documentation on Node and in the browser', () => {
	for (const plugin of Object.values(textSynth.plugins).filter(plugin => plugin.suite === 'Core')) {
		expect(plugin.docs).toEqual(expect.objectContaining({
			description: expect.any(String),
			syntax: expect.any(String)
		}))
		expect(browserPlugins[plugin.name].docs).toEqual(plugin.docs)
		expect(textSynth.merge(`[man: '${plugin.name}']`)).toContain(`<h1>${plugin.name}`)
		expect(plugin).not.toHaveProperty('syntax')
		expect(plugin).not.toHaveProperty('examples')
		expect(plugin.docs.examples ?? []).not.toEqual(expect.arrayContaining([expect.objectContaining({
			input: expect.anything()
		})]))
	}
})

test('renders older custom documentation and escapes its contents', () => {
	textSynth.use({
		name: 'legacyDocs',
		kind: 'single',
		description: 'A custom <template>',
		docs: { syntax: '[legacyDocs]', examples: [{ input: '[legacyDocs]' }] },
		onProcess: () => ''
	})
	const html = textSynth.merge("[man: 'legacyDocs']")
	expect(html).toContain('A custom &lt;template&gt;')
	expect(html.match(/&lbrack;legacyDocs&rbrack;/g)).toHaveLength(2)
})

test('renders a manual with only syntax metadata', () => {
	textSynth.use({ name: 'syntaxOnly', docs: { syntax: '[syntaxOnly]' }, onProcess: () => '' })
	expect(textSynth.merge("[man: 'syntaxOnly']")).toMatch(/^<h1>syntaxOnly<\/h1>\s*<table>/)
})

test.each(['text', 'markdown'])('dispatches the %s manual format', format => {
	const log = jest.spyOn(console, 'log').mockImplementation(() => {})
	try {
		expect(textSynth.merge(`[man: -${format}, 'markdown']`)).toBe('')
		expect(log).toHaveBeenCalledWith(`...doing man ${format} for markdown`)
	} finally {
		log.mockRestore()
	}
})
