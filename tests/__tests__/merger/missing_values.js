import { expect, jest, test } from '@jest/globals'
import Mote from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'

test('reports unresolved output lookups without altering rendered content', async () => {
	const onMissingValue = jest.fn()
	const template = "Hello\n[user.name] | [$title] | [name || 'Guest'] | [empty] | [enabled] | [$count]"
	const payload = { empty: null, enabled: false, count: 0 }

	for (const engine of [await Mote({ onMissingValue }), new BrowserEngine({ onMissingValue })]) {
		onMissingValue.mockClear()
		expect(engine.process(template, payload)).toBe('Hello\n |  | Guest |  | false | 0')
		expect(onMissingValue.mock.calls.map(([event]) => [event.path, event.line, event.column])).toEqual([
			['user.name', 2, 1], ['title', 2, 15]
		])
	}
})

test('keeps visitor output quiet even if the diagnostic handler throws', async () => {
	const mote = await Mote({ throwErrors: true, onMissingValue() { throw new Error('logger unavailable') } })
	expect(mote.merge('Before [missing] after.')).toBe('Before  after.')
})
