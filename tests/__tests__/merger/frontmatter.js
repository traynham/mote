import { describe, expect, test } from '@jest/globals'
import Matter from '@11ty/gray-matter'
import express from 'express'
import { fileURLToPath } from 'node:url'
import TextSynth, { expressMote } from '../index.js'

const mote = await TextSynth({ views: './tests/support/views' })
const document = (data, body = 'Body') => `---\n${data}\n---\n${body}`

describe('frontmatter compatibility', () => {
	test.each(['', 'Body', '----\nBody', '# Heading\n---\nBody'])('preserves ordinary content %p', input => {
		expect(Matter(input).content).toBe(input)
		expect(Matter(input).data).toEqual({})
	})

	test.each(['\n', '\r\n'])('handles BOM and line endings %p', newline => {
		const result = Matter(`\uFEFF---${newline}title: Book${newline}---${newline}Body`)
		expect(result.data).toEqual({ title: 'Book' })
		expect(result.content).toBe('Body')
	})

	test('retains dates, strings, booleans, nulls, arrays and nested values', () => {
		const result = Matter(document('date: 2026-10-06\ntitle: "[Adapted as a movie]"\nflag: yes\ntruth: true\nnothing: null\nitems: [one, two]\nnested:\n  value: 3'))
		expect(result.data).toEqual({ date: new Date('2026-10-06'), title: '[Adapted as a movie]', flag: 'yes', truth: true, nothing: null, items: ['one', 'two'], nested: { value: 3 } })
	})

	test('retains aliases, merge keys and multiline strings', () => {
		const result = Matter(document('defaults: &defaults\n  title: Book\npage:\n  <<: *defaults\nliteral: |\n  first\n  second\nfolded: >\n  first\n  second'))
		expect(result.data.page).toEqual({ title: 'Book' })
		expect(result.data.literal).toBe('first\nsecond\n')
		expect(result.data.folded).toBe('first second\n')
	})

	test('handles empty and comment-only frontmatter', () => {
		expect(Matter(document('# comment')).data).toEqual({})
		expect(Matter(document('')).content).toBe('Body')
	})

	test('keeps missing closing delimiter behavior', () => {
		const result = Matter('---\ntitle: Book')
		expect(result.data).toEqual({ title: 'Book' })
		expect(result.content).toBe('')
	})

	test('supports JSON frontmatter', () => {
		expect(mote.merge('---json\n{"title":"Book"}\n---\n[page.title]')).toBe('Book')
	})

	test.each(['name: one\nname: two', 'broken: [one', '\tname: Book'])('rejects malformed YAML %p', data => {
		expect(() => Matter(document(data), {})).toThrow()
	})

	test('defines YAML 4 number and binary semantics', () => {
		const result = Matter(document('decimal: 012\noctal: 0o12\ntime: 1:20\nraw: !!binary SGVsbG8='))
		expect(result.data.decimal).toBe(12)
		expect(result.data.octal).toBe(10)
		expect(result.data.time).toBe('1:20')
		expect(result.data.raw).toEqual(new Uint8Array([72, 101, 108, 108, 111]))
	})

	test('rejects JavaScript frontmatter', () => {
		expect(() => mote.merge('---javascript\n({title: "Book"})\n---\nBody')).toThrow(/JavaScript/)
	})

	test('renders frontmatter through layouts and blocks', () => {
		const template = document('block: body\ntitle: Book', '[page.title]')
		expect(mote.merge(template, { layout: '[block: "body"]Default[/block]' })).toBe('Book')
	})

	test('renders Markdown and allows frontmatter to disable it', () => {
		expect(mote.merge(document('md: true\ntitle: Book', '# [page.title]'))).toBe('<h1>Book</h1>\n')
		expect(mote.merge(document('md: false', '# Heading'), { _synth: { md: true } })).toBe('# Heading')
	})

	test('renders frontmatter from a file', () => {
		expect(mote.mergeFile('frontmatter.md')).toBe('<p>Book: one, two</p>\n')
	})

	test('selects a layout file and content block from frontmatter', () => {
		expect(mote.merge(document('layout: frontmatter-layout.lay\nblock: body\ntitle: Book', '[page.title]'))).toBe('<main>Book</main>\n')
	})

	test('merges route and view metadata over layout defaults and scopes includes locally', () => {
		const page = { title: 'Route title', label: '', section: undefined }
		const html = mote.mergeFile('shared-page.md', { page })
		expect(html).toContain('Layout Route title | Layout theme')
		expect(html).toContain('View Route title |  | YAML section | Layout theme')
		expect(html).toContain('Partial Partial title | Layout theme')
		expect(html).toContain('After include Route title')
		expect(page).toEqual({ title: 'Route title', label: '', section: undefined })
		expect(mote.mergeFile('shared-page.md')).toContain('View View title | View label | YAML section | Layout theme')
	})

	test('lets a route select a different layout before merging the view', () => {
		const html = mote.mergeFile('shared-page.md', { page: { layout: 'frontmatter-layout.lay' } })
		expect(html).toContain('<main>View View title')
		expect(html).not.toContain('Layout theme')
	})

	test('uses layout defaults inside explicit layout tags', () => {
		const source = "[layout: 'shared-page.lay'][block_set: 'body'][page.title] | [page.theme][/block_set][/layout]"
		const html = mote.merge(source, { page: { title: 'Explicit title' } })
		expect(html).toContain('Layout Explicit title | Layout theme')
		expect(html).toContain('\nExplicit title | Layout theme')
	})

	test('shares page values passed through the Express view engine', async () => {
		const app = express()
		await expressMote(app)
		app.set('views', fileURLToPath(new URL('../../support/views', import.meta.url)))
		const html = await new Promise((resolve, reject) => {
			app.render('shared-page', { page: { title: 'Express title' } }, (error, output) => {
				if (error) reject(error)
				else resolve(output)
			})
		})
		expect(html).toContain('Layout Express title | Layout theme')
		expect(html).toContain('After include Express title')
	})

	test('keeps declaration-like text in code and resolves structural metadata before rendering', () => {
		const source = '<script>const sample = \'[page.title = "example"]\';</script>[page.title]'
		expect(mote.merge(source, { page: { title: 'Actual' } })).toBe(source.replace('[page.title]', 'Actual'))
		expect(() => mote.merge("[page.layout = 'too-late.lay']\nBody")).toThrow('Set page.layout in frontmatter or the render payload')
		expect(mote.merge("[page.title = 'Declaration only']")).toBe('')
	})
})
