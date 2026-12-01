import { describe, expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import include from '../../../src/plugins/util/include.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'


const textSynth = await TextSynth()

const payload = {
  _synth: {
	views: './tests/support/views'
  }
}

// Turning off console.
console.log = () => {}

describe('include plugin', () => {
	test('requires an object for an explicitly scoped include', async () => {
		const mote = await TextSynth({ throwErrors: true })
		expect(() => mote.merge("[include: 'header.synth', 'invalid' -scoped]", payload)).toThrow(
			'The include -scoped flag requires a payload object'
		)
	})
	test('scopes an explicit payload to the include on Node', () => {
		const source = "[include: 'scoped-include.synth', props -scoped]|[name]|[local]"
		expect(textSynth.merge(source, {
			...payload, name: 'Parent', prefix: 'Hello', props: { name: 'Ada', count: 0, ready: false }
		})).toBe('Hello Ada (0, false)|Parent|')
	})

	test('scopes an explicit payload to the include in the browser', () => {
		const browser = new BrowserEngine()
		browser.env.platform = 'browser'
		browser.fetchSync = () => '[prefix] [name] ([$count], [ready])[var: local = true]'
		const source = "[include: '/partial.synth', props -scoped]|[name]|[local]"
		expect(browser.process(source, {
			name: 'Parent', prefix: 'Hello', props: { name: 'Ada', count: 0, ready: false }
		})).toBe('Hello Ada (0, false)|Parent|')
	})

	test('merges a browser include as plain text when Markdown is disabled', () => {
		const engine = {
			env: { platform: 'browser' },
			fetchSync: () => 'Hello [name]',
			process: textSynth.process.bind(textSynth)
		}
		expect(include.onBrowser({
			content: '/partial.synth',
			cargo: { flags: [] },
			payload: { name: 'Jesse' },
			engine
		})).toBe('Hello Jesse')
	})

	test('reports a missing browser include path', () => {
		expect(include.onBrowser({ engine: { env: { platform: 'browser' } } })).toBe(
			'ERROR: No file specified for include tag'
		)
	})

	test('resolves wiki links in browser Markdown includes with the render payload', () => {
		const resolveWikiLink = title => title === 'Guide' ? '/docs/guide' : undefined
		const engine = {
			env: { platform: 'browser' },
			fetchSync: () => '[[Guide]]',
			process: textSynth.process.bind(textSynth),
			runPlugin: textSynth.runPlugin.bind(textSynth)
		}
		expect(include.onBrowser({
			content: '/partial.md',
			cargo: { flags: ['markdown'] },
			payload: { _synth: { resolveWikiLink } },
			engine
		})).toBe('<p><a class="wikilink" href="/docs/guide">Guide</a></p>\n')
	})
	
	test('Include header.synth.', async () => {
		const input = "[include: 'header.synth']"
		const result = await textSynth.merge(input, payload)		
		expect(result.trim()).toBe('This is the header.')
	})
	
	test('Include header.synth.', async () => {
		const input = "[include: -removeTabs, 'header2.synth']"
		const result = await textSynth.merge(input, payload)		
		expect(result.trim()).toBe('This is the header.')
	})

	test('Include file requires an extension.', async () => {
		const input = "[include: 'header']"
		const result = await textSynth.merge(input, payload)
		expect(result.trim()).toBe('ERROR: Include file name requires an extension.')
	})
	
	test('Include header.js should fail.', async () => {
		const input = "[include: 'header.js']"
		const result = await textSynth.merge(input, payload)
		expect(result).toBe('ERROR: Include file does not exist: tests/support/views/header.js')
	})
	
	test('Include with no content should throw error.', async () => {
		const input = "[include:]"
		const result = await textSynth.merge(input, payload)
		//expect(result.trim()).toBe('undefined')
		//expect(result.trim()).toBe('ERROR: "include" tag expected content.')
		expect(result.trim()).toBe('ERROR: No file specified for include tag')
	})
	
	test('Include with no content should throw error, with string.', async () => {
		const input = "[include: '']"
		const result = await textSynth.merge(input, payload)
		expect(result.trim()).toBe('ERROR: No file specified for include tag')
	})
	
})
