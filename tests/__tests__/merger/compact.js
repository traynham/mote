import { expect, test } from '@jest/globals'
import Mote from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'

const mote = await Mote({ throwErrors: true })
const loop = `[%
	var: step = 0

	while: step < 3
		loop.count; var: step = loop.count;
	/while
%]`

test('compacts multiline statements and semicolons on Node and in the browser', () => {
	expect(mote.merge(loop)).toBe('123')
	expect(new BrowserEngine().process(loop)).toBe('123')
	expect(mote.merge('Before [% ; \n %] after;')).toBe('Before  after;')
})

test('preserves quoted separators and parses multiline JSON and arguments', () => {
	const template = `[%
		var: items = [
			{"label": "a; b"},
			{"label": "%]"}
		]
		var: joiner = '; '
		each: row using items
			row.label
			if: !loop.last; joiner; /if
		/each
	%]`
	expect(mote.merge(template)).toBe('a; b; %]')
	expect(mote.merge("[% name.upper(\n); %]", { name: 'mote' })).toBe('MOTE')
	expect(mote.merge("[% var: value = 'path//; literal\n\tindent'; value %]")).toBe('path//; literal\n\tindent')
})

test('keeps compact syntax scoped to the selected branch and contains quoted close tags', () => {
	const template = "[if: false][% var: state = 'wrong' %][/if][if: true][% var: state = '[/if]'; state %][/if]"
	expect(mote.merge(template)).toBe('[/if]')
})

test('keeps regular template whitespace and semicolons with trimming disabled', async () => {
	const preservingMote = await Mote({ throwErrors: true, trimTagReturns: false })
	expect(preservingMote.merge('Hello;\n  [name]\n', { name: 'Mote' })).toBe('Hello;\n  Mote\n')
	expect(preservingMote.merge('[var: step = 0]\n\n[while: step < 2]\n  [loop.count]\n  [var: step = loop.count]\n[/while]')).toBe(
		'\n\n\n  1\n  \n\n  2\n  \n'
	)
})

test('reports malformed blocks and points parser errors into the original template', () => {
	expect(() => mote.merge("[% var: broken = 'open %]")).toThrow('Invalid or unterminated MoteScript block')
	expect(() => mote.merge('[% ordinary prose here %]')).toThrow('Expected a Mote tag or expression')
	try {
		mote.merge('Prefix\n[%\n  /while\n%]')
		throw new Error('Expected a parse error')
	} catch (error) {
		expect(error.message).toMatch(/^MoteScript:/)
		expect(error.location.start.line).toBe(3)
	}
	expect(() => mote.merge('[% if: true; /each %]')).toThrow('Mismatched tags')
})

test.each([
	['[% name %]', 'Mote'],
	['[% name; %]', 'Mote'],
	['[% ;name;;; %]', 'Mote'],
	['[% name\r\nname %]', 'MoteMote'],
	['[% var: separator = "; "; name; separator; name %]', 'Mote; Mote'],
	['[% var: values = {"items": [1, {"name": "x;y"}]}; values.items.1.name %]', 'x;y'],
	['[% title; $title; /title %]', '<title>Top-level</title>'],
	['[% name || "fallback" %]', 'Mote']
])('renders separator and lookup case %s consistently', (source, result) => {
	const payload = { name: 'Mote', title: 'Top-level' }
	expect(mote.merge(source, payload)).toBe(result)
	expect(new BrowserEngine().process(source, { ...payload })).toBe(result)
})

test('renders alternate branches inside a loop and restores the outer loop position', () => {
	const source = `[%
		each: row using rows
			loop.count
			var: step = 0
			while: step < row.limit
				if: loop.first; row.name
				else; loop.count
				/if
				var: step = loop.count
			/while
			loop.count
		/each
	%]`
	expect(mote.merge(source, { rows: [{ name: 'A', limit: 2 }, { name: 'B', limit: 1 }] })).toBe('1A212B2')
})

test.each([
	'<script>const source = "[% var: value = 1; value %]";</script>',
	'<style>p::before { content: "[% name %]"; }</style>',
	'[ignore][% name %][/ignore]'
])('preserves MoteScript syntax in literal content: %s', source => {
	const expected = source.startsWith('[ignore]') ? '[% name %]' : source
	expect(mote.merge(source, { name: 'Mote' })).toBe(expected)
})

test.each([
	'[% name',
	'[% name.upper( %]',
	'[% var: items = [1, 2 %]',
	'[% var: item = {"key": "value" %]'
])('rejects unterminated syntax: %s', source => {
	expect(() => mote.merge(source)).toThrow('Invalid or unterminated MoteScript block')
	expect(() => new BrowserEngine().process(source)).toThrow('Invalid or unterminated MoteScript block')
})
