import { expect, test } from '@jest/globals'
import TextSynth from '../index.js'

const textSynth = await TextSynth()

test('lists payload keys without their values', () => {
	const html = textSynth.merge('[pay: -keys]', { name: 'Example' })
	expect(html).toContain('<h2>Payload Keys</h2>')
	expect(html).toContain('<li>name</li>')
	expect(html).not.toContain('Example')
})

test('shows selected payload values as JSON', () => {
	const html = textSynth.merge('[pay: name]', { name: 'Example', other: 'Hidden' })
	expect(html).toContain('language-json')
	expect(html).toContain('"Example"')
	expect(html).not.toContain('Hidden')
})

test('omits internal payload keys from the full dump', () => {
	const html = textSynth.merge('[pay]', { name: 'Example', settings: { private: 'Hidden' } })
	expect(html).toContain('"name"')
	expect(html).toContain('"Example"')
	expect(html).not.toContain('settings')
	expect(html).not.toContain('Hidden')
})
