import { describe, expect, test } from '@jest/globals'
import TextSynth from '../index.js'

const textSynth = await TextSynth()

// Test payload
const payload = {
	user: {
		hobbies: ['Cycling', 'Photography', 'Reading'],
		details: {
			name: "John Doe",
			age: 30
		}
	},
	null: null,
	undefined: undefined
}

// Turning off console.
console.log = () => {}

describe('each plugin', () => {

	test('Iterates over an array', () => {
		const input = `[each: user.hobbies]- [value][/each]`
		const expectedOutput = `- Cycling- Photography- Reading`
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
	test('Iterates over an array using custom variable name', () => {
		const input = `[each: hobby using user.hobbies]- [hobby][/each]`
		const expectedOutput = `- Cycling- Photography- Reading`
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})

	test('Iterates over an object with line ending preservation', async () => {
		const preservingMote = await TextSynth({ trimTagReturns: false })
		const input = `[each: user.details][key]: [value]\n[/each]`
		const expectedOutput = `name: John Doe\nage: 30\n`
		expect(preservingMote.merge(input, payload)).toBe(expectedOutput)
	})

	test.each([
		['user.hobbies', '0/1 1/2 2/3 '],
		['user.details', '0/1 1/2 ']
	])('exposes zero-based index and one-based count for %s', (source, expected) => {
		const input = `[each: ${source}][index]/[loop.count] [/each]`
		expect(textSynth.merge(input, payload)).toBe(expected)
	})

	test('restarts count in nested loops and preserves the outer position', () => {
		const input = '[each: row using rows][loop.count]:[each: item using row][loop.count][/each]:[loop.count];[/each]'
		expect(textSynth.merge(input, { rows: [[10, 20], [30]] })).toBe('1:12:1;2:1:2;')
	})

	test.each([
		[['A', 'B'], '0/1/2:true:false:A, 1/2/2:false:true:B'],
		[{ a: 'A', b: 'B' }, '0/1/2:true:false:A, 1/2/2:false:true:B'],
		[['A'], '0/1/1:true:true:A'],
		[[], '']
	])('exposes positions and boundaries for %p', (items, expected) => {
		const input = '[each: items][loop.index]/[loop.count]/[loop.length]:[loop.first]:[loop.last]:[value][if: !loop.last], [/if][/each]'
		expect(textSynth.merge(input, { items })).toBe(expected)
	})

	test('uses actual rendered items for sparse array boundaries', () => {
		const items = []
		items[2] = 'Only'
		items.length = 4
		const input = '[each: items][index]/[loop.count]/[loop.length]:[loop.first]:[loop.last][/each]'
		expect(textSynth.merge(input, { items })).toBe('2/1/1:true:true')
	})

	test('returns an empty string when the content is null', () => {
		const input = `[each: null]- [value][/each]`
		const expectedOutput = ``
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})

	test('returns an empty string when the content is undefined', () => {
		const input = `[each: undefined]- [value][/each]`
		const expectedOutput = ``
		expect(textSynth.merge(input, payload)).toBe(expectedOutput)
	})
	
})
