import { describe, expect, jest, test } from '@jest/globals'
import { readFileSync } from 'node:fs'
import peggy from 'peggy'
import TextSynth from '../index.js'

// Turning off console.
console.log = () => {}

await TextSynth({
	debug: true
})

describe('TextMerger default', () => {

	test('initializes plugins with startup hooks', async () => {
		const textSynth = await TextSynth()
		const onStartup = jest.fn()
		await textSynth.initializePlugins({ first: {}, second: { onStartup } })
		expect(onStartup).toHaveBeenCalledTimes(1)
	})

	test('reports trace events when using a trace-enabled grammar', async () => {
		const textSynth = await TextSynth()
		const grammar = readFileSync(new URL('../../../src/grammar.peggy', import.meta.url), 'utf8')
		textSynth.parser = peggy.generate(grammar, { trace: true })
		const log = jest.spyOn(console, 'log').mockImplementation(() => {})
		try {
			expect(textSynth.merge('Hello [name]', { name: 'Mote' })).toBe('Hello Mote')
			expect(log).toHaveBeenCalledWith('Trace items:', expect.objectContaining({
				type: 'rule.match',
				rule: 'start'
			}))
		} finally {
			log.mockRestore()
		}
	})

	test('detects the browser platform when a window is present', async () => {
		const textSynth = await TextSynth()
		const originalWindow = globalThis.window
		try {
			globalThis.window = {}
			textSynth.detectEnvironment()
			expect(textSynth.env.platform).toBe('browser')
		} finally {
			if (originalWindow === undefined) delete globalThis.window
			else globalThis.window = originalWindow
		}
	})

	test('check default delimiters', async () => {
		const textSynth_default = await TextSynth()
		expect(textSynth_default.options.delimiters.raw.start).toBe('[')
	})
	
})

describe('TextMerger custom settings', () => {

	// test('check verbose value', async () => {
	// 	const textSynth_verbose = await TextSynth({verbose: true})
	// 	expect(textSynth_verbose.verbose).toBe(true)		
	// })
	
	test('check custom plugin path value', async () => {
		const textSynth_delimiters = await TextSynth({plugins: '/my_plugins'})
		expect(textSynth_delimiters.options.paths.plugins).toBe('/my_plugins')
	})
	
	test('Throw validation on validateURL() method', async () => {
		let synth = await TextSynth()
		const result = await synth.validateURL('www.bogus.com')
		expect(result.err.code).toBe(400)
	})
	
	test('throw error using mismatched tags', async () => {
		const textSynth = await TextSynth()
		const input = '[div]This is the div content[/p]'
		const expectedOutput = 'Error: CONTAINER › Mismatched tags div and p'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
})
