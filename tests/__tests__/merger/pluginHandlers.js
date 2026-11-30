import { expect, jest, test } from '@jest/globals'
import TextSynth from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'
import cache from '../../../src/plugins/util/cache.js'

function createBrowserEngine() {
	const mote = new BrowserEngine()
	mote.env.platform = 'browser'
	return mote
}

test.each([
	['node', TextSynth, 'server'],
	['browser', createBrowserEngine, 'browser']
])('uses the same %s dispatch order for tags, aliases, transforms, and direct calls', async (platform, create, runtime) => {
	const mote = await create()
	mote.use([
		{
			name: 'runtimeLabel',
			aliases: ['runtime_alias'],
			kind: 'single',
			onServer({ content }) { return `server:${this.alias ?? this.name}:${content}` },
			onBrowser({ content }) { return `browser:${this.alias ?? this.name}:${content}` },
			onProcess: () => 'shared',
			processor: () => 'legacy'
		},
		{
			name: 'sharedLabel',
			kind: 'single',
			onProcess: () => 'shared',
			processor: () => 'legacy'
		},
		{
			name: 'legacyLabel',
			kind: 'single',
			processor: () => 'legacy'
		},
		{
			name: 'runtimeBox',
			kind: 'container',
			onServer: ({ content }) => `server:${content}`,
			onBrowser: ({ content }) => `browser:${content}`
		}
	])

	const source = '[runtime_alias: label] [label.runtimeLabel()] [runtimeBox]Inside[/runtimeBox]'
	expect(mote.process(source, { label: 'Mote' })).toBe(
		`${runtime}:runtime_alias:Mote ${runtime}:runtimeLabel:Mote ${runtime}:Inside`
	)
	expect(mote.runPlugin('runtime_alias', { content: 'API' })).toBe(`${runtime}:runtime_alias:API`)
	expect(mote.process('[sharedLabel] [legacyLabel]')).toBe('shared legacy')
})

test.each([
	['node', TextSynth, 'Server'],
	['browser', createBrowserEngine, 'Browser']
])('allows %s-specific plugins to omit a shared handler', async (platform, create, expected) => {
	const mote = await create()
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
	try {
		mote.use([
			{ name: 'nodeOnly', kind: 'single', onServer: () => 'Server' },
			{ name: 'browserOnly', kind: 'single', onBrowser: () => 'Browser' },
			{ name: 'invalid', onProcess: 'not callable' }
		])
		expect(mote.process('[nodeOnly][browserOnly]')).toBe(expected)
		const inactive = platform === 'node' ? 'browserOnly' : 'nodeOnly'
		expect(mote.runPlugin(inactive)).toBe('')
		expect(mote.tags.invalid).toBeUndefined()
		expect(warn).toHaveBeenCalledWith('Skipped plugin "invalid": expected onProcess, onServer, or onBrowser.')
	} finally {
		warn.mockRestore()
	}
})

test('keeps cached content visible and skips filesystem imports in the browser', () => {
	const mote = createBrowserEngine()
	expect(mote.process("[cache]Content[/cache][importJSON: 'data.json']")).toBe('Content')
	expect(mote.use(cache).process('[cache]Source plugin[/cache]')).toBe('Source plugin')
})
