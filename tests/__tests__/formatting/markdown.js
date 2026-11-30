import { describe, expect, jest, test } from '@jest/globals'
import MarkdownIt from 'markdown-it'
import markdownItAttrs from 'markdown-it-attrs'
import markdown from '../../../src/plugins/formatting/markdown.js'
import TextSynth from '../index.js'

const textSynth = await TextSynth()

// Test payload
const payload = {
	data: {
		mdContent: "## Header 2 \n**Bold Text**\n*Italic Text*",
		null: null,
		undefined: undefined
	}
}

// Turning off console.
console.log = () => {}

describe('markdown plugin', () => {

	test('converts markdown to HTML', () => {
		const input = `[markdown]${payload.data.mdContent}[/markdown]`
		const expectedOutput = `<h2>Header 2</h2>\n<p><strong>Bold Text</strong>\n<em>Italic Text</em></p>\n`
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})

	test('allows Markdown blocks to start with parentheses or contain a link named for the enclosing tag', () => {
		const source = '[markdown](Intro)\n\n[markdown](/docs)[/markdown]'
		expect(textSynth.merge(source)).toBe('<p>(Intro)</p>\n<p><a href="/docs">markdown</a></p>\n')
	})

	test('resolves wiki links per render and preserves ordinary merge tags', () => {
		const source = '[markdown][[Guide|Read & learn]] [[Missing]] [name][/markdown]'
		const resolveWikiLink = target => target === 'Guide' ? '/docs/guide' : undefined
		expect(textSynth.merge(source, { name: 'Jesse', _synth: { resolveWikiLink } })).toBe(
			'<p><a class="wikilink" href="/docs/guide">Read &amp; learn</a> <span class="wikilink wikilink--missing">Missing</span> Jesse</p>\n'
		)
		expect(textSynth.merge(source, { name: 'Jesse' })).toBe(
			'<p>[[Guide|Read &amp; learn]] [[Missing]] Jesse</p>\n'
		)
	})

	test('leaves code spans and ordinary links alone and rejects off-site destinations', () => {
		const source = '[md]`[[Guide]]` [Guide](/docs/guide) [[Elsewhere]][/md]'
		const resolveWikiLink = () => '//example.com'
		expect(textSynth.merge(source, { _synth: { resolveWikiLink } })).toBe(
			'<p><code>[[Guide]]</code> <a href="/docs/guide">Guide</a> <span class="wikilink wikilink--missing">Elsewhere</span></p>\n'
		)
	})

	test('keeps malformed and blank targets literal and falls back to the trimmed title', () => {
		const resolveWikiLink = jest.fn(() => '/docs/guide')
		const source = '[markdown][[|Read]] [[   ]] [[ Guide |   ]][/markdown]'
		expect(textSynth.merge(source, { _synth: { resolveWikiLink } })).toBe(
			'<p>[[|Read]] [[   ]] <a class="wikilink" href="/docs/guide">Guide</a></p>\n'
		)
		expect(resolveWikiLink.mock.calls).toEqual([['Guide']])
	})

	test.each(['https://example.com', '/\\example.com', '/docs/white space'])(
		'renders an invalid resolver URL as a missing link (%s)',
		url => {
			const resolveWikiLink = () => url
			expect(textSynth.merge('[markdown][[Guide]][/markdown]', { _synth: { resolveWikiLink } })).toBe(
				'<p><span class="wikilink wikilink--missing">Guide</span></p>\n'
			)
		}
	)

	test('starts with browser Markdown globals and highlights rendered code when Prism is available', async () => {
		const browserPlugin = { ...markdown }
		const highlightAll = jest.fn()
		const originalProcess = globalThis.process
		const originalWindow = globalThis.window
		try {
			globalThis.window = { markdownit: MarkdownIt, markdownItAttrs }
			globalThis.process = undefined
			const startup = browserPlugin.onStartup()
			globalThis.process = originalProcess
			await startup

			const payload = { _synth: { resolveWikiLink: () => '/docs/guide' } }
			const html = browserPlugin.onProcess({ content: '[[Guide]]', engine: textSynth, payload })
			expect(html).toBe('<p><a class="wikilink" href="/docs/guide">Guide</a></p>\n')

			browserPlugin.onRender()
			globalThis.window.Prism = { highlightAll }
			browserPlugin.onRender()
			expect(highlightAll).toHaveBeenCalledTimes(1)
		} finally {
			globalThis.process = originalProcess
			if (originalWindow === undefined) delete globalThis.window
			else globalThis.window = originalWindow
		}
	})
	
})
