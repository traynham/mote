import { afterAll, describe, expect, test, jest } from '@jest/globals'
import TextSynth from '../index.js'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'


jest.useRealTimers() // Ensure we're using real timers

const textSynth = await TextSynth()
const root = mkdtempSync(join(tmpdir(), 'mote-cache-test-'))
afterAll(() => rmSync(root, { recursive: true, force: true }))

textSynth.pluginSettings(
	'cache', 
	{
		cacheFolder: join(root, 'nested', 'cache'),
		cacheDuration: 1, // days
		cacheCleanup: true
	}
)

// Turning off console.
console.log = () => {}

const template = `
	[cache]
		[markdown]
			# Header
		[/markdown]
	[/cache]
`
const template2 = `
	[cache]
		[markdown]
			## Header 2
		[/markdown]
	[/cache]
`


describe('cache plugin', () => {
	test('writes the first page render without recursively merging the cache wrapper', async () => {
		const engine = await TextSynth()
		engine.pluginSettings('cache', { cacheFolder: join(root, 'page-cache') })
		const input = '---\ncache: true\n---\nHello [name]'
		expect(engine.merge(input, { name: 'Ada' })).toBe('Hello Ada')
		expect(engine.merge(input, { name: 'Ada' })).toBe('Hello Ada')
		expect(engine.merge(input, { name: 'Grace' })).toBe('Hello Grace')
	})

	test('caches the content and serves it if not expired', async () => {
		const input = template
		const firstResult = await textSynth.merge(input, {})
		expect(firstResult.trim()).toBe('<h1>Header</h1>')
		const secondResult = await textSynth.merge(input, {})
		expect(secondResult.trim()).toBe('<h1>Header</h1>')
	})
	
	test('caches the content and serves it if not expired', async () => {
		const input = template2
		const firstResult = textSynth.merge(input, {})
		expect(firstResult.trim()).toBe('<h2>Header 2</h2>')
		const secondResult = textSynth.merge(input, {})
		expect(secondResult.trim()).toBe('<h2>Header 2</h2>')
	})
	
})
