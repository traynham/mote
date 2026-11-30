import { describe, expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import layout from '../../../src/plugins/layouts/layout.js'

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const textSynth = await TextSynth()

// Get the directory of the current module
const __dirname = dirname(fileURLToPath(import.meta.url));

// Mock payload
const payload = {
	_synth: {
		views: join(__dirname, './views')
	}
}

// Turning off console.
console.log = () => {}

describe('layout plugin', () => {
	
	test('Replaces block placeholders with block content', () => {
		const input = `[layout: "main.synth"] [block_set: "title"]Page Title[/block_set] [block_set: "body"]Page content[/block_set] [/layout]`
		const expectedOutput = '<head></head>\n<title>Page Title</title>\n<div>Page content</div>'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	test('Use payload.page.block', () => {
		
		let payload = {
			_synth: {
				views: join(__dirname, './views')
			},
			layout: `# [block: 'title']Default Title[/block][block: 'body']Default Body[/block]`,
		}
		
		const input = `---\nblock: "body"\n---\n[block_set: "title"]Page Title[/block_set]This is the body`
		const expectedOutput = '# Page TitleThis is the body'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	test('Keeps default content if no block_set is provided', () => {
		const input = `[layout: "main.synth"] [/layout]`
		const expectedOutput = '<head></head>\n<title>Default Title</title>\n<div>Default body</div>'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	
	test('Error issue when layout content is empty.', () => {
		const input = `[layout: "main.synth"][/layout]`
		const expectedOutput = '<head></head>\n<title>Default Title</title>\n<div>Default body</div>'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})

	test('Appends content with block_append', () => {
		const input = `[layout: "main.synth"][block_append: "body"]Additional content[/block_append][/layout]`
		const expectedOutput = '<head></head>\n<title>Default Title</title>\n<div>Default bodyAdditional content</div>'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	test('Prepends content with block_prepend', () => {
		const input = `[layout: "main.synth"] [block_prepend: "body"]Additional content[/block_prepend] [/layout]`
		const expectedOutput = '<head></head>\n<title>Default Title</title>\n<div>Additional contentDefault body</div>'
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	test('Throws error if layout file not found', () => {
		const input = `[layout: "missing.synth"] [block_set: "title"]Page Title[/block_set] [block_set: "body"]Page content[/block_set] [/layout]`
		const output = textSynth.merge(input, payload)
		expect(output).toMatch(/^ERROR: Layout file does not exist:/)
	})
	
	test('Block test', () => {
		const input = `[block: 'body']Body Block[/block]`
		const output = textSynth.merge(input, payload)
		expect(output).toBe('Body Block')
	})

	test.each(['block_set', 'block_append', 'block_prepend'])('ignores %s when there is no layout', tag => {
		const input = `[${tag}: 'body']Inner[/${tag}]Outer`
		expect(textSynth.merge(input)).toBe('Outer')
	})

	test('loads a browser layout from its template path', () => {
		const engine = {
			env: { platform: 'browser' },
			fetchSync: path => path === '/main.synth' ? '<main>Layout</main>' : undefined
		}
		expect(layout.loadLayout({}, [{ value: '/main.synth' }], { engine })).toBe('<main>Layout</main>')
	})
	
	test('Block -markdown flag test', () => {
		const input = `[block: 'body', -markdown]# Body Block[/block]`
		const output = textSynth.merge(input, payload)
		expect(output).toBe('<h1>Body Block</h1>\n')
	})

	test('resolves wiki links in Markdown blocks with the render payload', () => {
		const input = "[block: 'body', -markdown][[Guide]][/block]"
		const resolveWikiLink = title => title === 'Guide' ? '/docs/guide' : undefined
		expect(textSynth.merge(input, { _synth: { resolveWikiLink } })).toBe(
			'<p><a class="wikilink" href="/docs/guide">Guide</a></p>\n'
		)
	})

})
