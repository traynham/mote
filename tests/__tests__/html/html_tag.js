import { describe, expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'

const textSynth = await TextSynth()

test.each([
	['Node', source => textSynth.merge(source.template, source.payload)],
	['browser', source => new BrowserEngine().process(source.template, source.payload)]
])('keeps HTML tags and explicit payload lookups distinct on %s', (platform, render) => {
	const template = '[main][title][$title][/title][p][page.title] / [site.title][/p][br][img: src="/cover.png"][/main]'
	const payload = { title: 'Document', page: { title: 'Page' }, site: { title: 'Site' } }
	expect(render({ template, payload })).toBe('<main><title>Document</title><p>Page / Site</p><br><img src="/cover.png"></main>')
	expect(render({ template: '[$site.title] / [$missing]', payload })).toBe('Site / ')
})

test('supports the HTML var element alongside the assignment plugin', () => {
	expect(textSynth.merge("[var: value = 'x'][var]([$value])[/var]")).toBe('<var>(x)</var>')
})

// Turning off console.
//console.log = () => {}

describe('div plugin', () => {

	test('generates div tag with classes, id and attributes', () => {
		const input = '[div: .myClass, #myId, data-custom="customValue", name="content"]This is the div content[/div]'
		const expectedOutput = '<div data-custom="customValue" name="content" class="myClass" id="myId">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})

	test('generates div tag with classes and id shorthand', () => {
		const input = '[div: .myClass, #myId]This is the div content[/div]'
		const expectedOutput = '<div class="myClass" id="myId">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('generates div tag with id shorthand using underscores and dashes', () => {
		const input = '[div: #my-Id_12345]This is the div content[/div]'
		const expectedOutput = '<div id="my-Id_12345">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('generates div tag with classes shorthand and class attribute', () => {
		const input = '[div: .myClass, class="anotherClass bordered"]This is the div content[/div]'
		const expectedOutput = '<div class="anotherClass bordered myClass">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('generates div tag with classes shorthand using underscores and dashes', () => {
		const input = '[div: .my-Class, .another_class]This is the div content[/div]'
		const expectedOutput = '<div class="another_class my-Class">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('generates div tag with classes shorthand and class attribute with unique results', () => {
		const input = '[div: .myClass, class="anotherClass bordered myClass", .aDifferentClass]This is the div content[/div]'
		const expectedOutput = '<div class="aDifferentClass anotherClass bordered myClass">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('generates div tag with quoted values', () => {
		const input = `[div: 'required', -selected, "Some bad value"]This is the div content[/div]`
		const expectedOutput = '<div required "Some bad value" selected>This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('uses div tag by default', () => {
		const input = '[html_tag: .myClass, #myId]This is the div content[/html_tag]'
		const expectedOutput = '<div class="myClass" id="myId">This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('p tag from alias', () => {
		const input = '[p: .myClass, #myId]This is the p content[/p]'
		const expectedOutput = '<p class="myClass" id="myId">This is the p content</p>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('div tag with no params.', () => {
		const input = '[div]This is the div content[/div]'
		const expectedOutput = '<div>This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
	test('div tag with no params.', () => {
		const input = '[html_tag]This is the div content[/html_tag]'
		const expectedOutput = '<div>This is the div content</div>'
		expect(textSynth.merge(input, {})).toBe(expectedOutput)
	})
	
})
