import { expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'
import whilePlugin from '../../../src/plugins/iteration/while.js'

const source = '[var: step = 0][while: step < 3][loop.index]/[loop.count]/[loop.first];[var: step = loop.count][/while][step]'

test('rechecks the condition after each body and exposes its loop position', async () => {
	const mote = await TextSynth()
	expect(mote.merge(source)).toBe('0/1/true;1/2/false;2/3/false;3')
	expect(new BrowserEngine().process(source)).toBe('0/1/true;1/2/false;2/3/false;3')
})

test('skips false loops and keeps nested iteration metadata scoped', async () => {
	const mote = await TextSynth()
	const nested = '[each: item using rows][var: step = 0][while: step < item][loop.count][var: step = loop.count][/while]:[loop.count];[/each]'
	expect(mote.merge(nested, { rows: [2, 3] })).toBe('12:1;123:2;')
	const skipped = "[var: step = 0][if: false][while: true][var: step = 9][/while][/if][while: false]bad[/while][step]"
	expect(mote.merge(skipped)).toBe('0')
})

test('supports nested while loops and restores the outer loop position', async () => {
	const mote = await TextSynth()
	const nested = '[var: outer = 0][while: outer < 2][var: outer = loop.count, inner = 0][while: inner < outer][loop.count][var: inner = loop.count][/while]:[loop.count];[/while]'
	expect(mote.merge(nested)).toBe('1:1;12:2;')
})

test('recognizes closing markers inside literal code and stops nonterminating loops', async () => {
	const mote = await TextSynth({ throwErrors: true })
	const literal = '<script>const sample = "[/while]";</script>'
	expect(mote.merge(`[var: running = true][while: running]${literal}[var: running = false][/while]`)).toBe(literal)
	mote.pluginSettings('while', { maxIterations: 2 })
	expect(() => mote.merge('[while: true]never stops[/while]')).toThrow('while exceeded 2 iterations')
	expect(() => mote.merge('[while: true][/while]')).toThrow('while exceeded 2 iterations')
	expect(mote.merge(source.replace('step < 3', 'step < 2'))).toBe('0/1/true;1/2/false;2')
})

test('requires a condition and validates its iteration limit', async () => {
	const mote = await TextSynth({ throwErrors: true })
	expect(() => mote.merge('[while][/while]')).toThrow('while requires a condition')
	mote.pluginSettings('while', { maxIterations: 0 })
	expect(() => mote.merge('[while: true]Body[/while]')).toThrow('while maxIterations must be a positive integer')
})

test('parses the same condition and deferred body under a different registered name', async () => {
	const mote = await TextSynth()
	delete mote.plugins.while
	delete mote.tags.while
	mote.use({ ...whilePlugin, name: 'repeatIf', aliases: ['repeatWhile'] })
	expect(mote.merge('[var: step = 0][repeatWhile: step < 2][loop.count][var: step = loop.count][/repeatWhile]')).toBe('12')
})
