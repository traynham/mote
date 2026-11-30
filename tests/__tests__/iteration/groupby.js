import { describe, expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import groupBy from '../../../src/plugins/iteration/groupby.js'

const textSynth = await TextSynth()

describe('groupBy plugin', () => {
	test('groups repeated keys and collects items without a key', () => {
		const rows = [{ kind: 'A' }, { kind: 'A' }, { kind: 'B' }, null, {}]
		const template = '[groupBy: kind using rows][each: group using items][group.key]=[group.value.length];[/each][/groupBy]'
		expect(textSynth.merge(template, { rows })).toBe('A=2;B=1;Uncategorized=2;')
	})

	test('rejects a non-array source', () => {
		const template = '[groupBy: kind using rows]Content[/groupBy]'
		expect(textSynth.merge(template, { rows: 'invalid' })).toBe(
			'<pre>groupBy error: expected array, got string</pre>'
		)
	})

	test('requires a grouping key', () => {
		expect(groupBy.onProcess({ cargo: { using: { value: [] } } })).toBe(
			'<pre>groupBy error: missing "using" key</pre>'
		)
	})
})
