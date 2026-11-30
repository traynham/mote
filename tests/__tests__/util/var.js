import { expect, describe, test } from '@jest/globals';
import TextSynth from '../index.js';

const textSynth = await TextSynth()
const payload = {}

// Turning off console.
console.log = () => {}

describe('var plugin', () => {
	
	test('set a var', async () => {
		const input = "[var: stuff = 'blah'] Stuff: [stuff]"
		const result = await textSynth.merge(input, payload)		
		expect(result.trim()).toBe('Stuff: blah')
	})
	
	test('fail set var when no assignment is passed', async () => {
		const input = "[var: stuff ]"
		const result = await textSynth.merge(input, payload)		
		expect(result.trim()).toBe('ERROR: "var" tag requires a valid asignment parameter.')
	})

	test('assigns typed literals and payload references without reinterpreting a quoted string', async () => {
		const mote = await TextSynth()
		const inspect = []
		mote.use({
			name: 'inspectVars',
			kind: 'single',
			onProcess: ({ payload }) => {
				inspect.push(...['word', 'number', 'enabled', 'empty', 'missing', 'items', 'object', 'copy'].map(key => payload[key]))
				return ''
			}
		})
		const input = '[var: word = "existing", number = -1.25e2, enabled = false, empty = null, missing = undefined,' +
			'items = [1, {"nested": [true]}], object = {"title": "Example"}, copy = data.object][inspectVars]'
		const data = { object: { title: 'From payload' } }
		expect(mote.merge(input, { existing: 'Different value', data })).toBe('')
		expect(inspect).toEqual(['existing', -125, false, null, undefined, [1, { nested: [true] }], { title: 'Example' }, data.object])
	})

})
