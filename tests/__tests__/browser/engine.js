import { afterEach, beforeEach, expect, jest, test } from '@jest/globals'
import { Engine } from '../../../src/dist/engine.js'
import css from '../../../src/plugins/formatting/css.js'

let originalWindow
let originalDocument
let originalXHR

beforeEach(() => {
	originalWindow = globalThis.window
	originalDocument = globalThis.document
	originalXHR = globalThis.XMLHttpRequest
	globalThis.window = {}
})

afterEach(() => {
	for (const [key, value] of Object.entries({
		window: originalWindow,
		document: originalDocument,
		XMLHttpRequest: originalXHR
	})) {
		if (value === undefined) delete globalThis[key]
		else globalThis[key] = value
	}
	jest.restoreAllMocks()
})

test.each([true, false])('initializes browser plugin assets with an existing stylesheet: %s', async hasStyle => {
	const mote = new Engine()
	const firstStyle = hasStyle ? {} : null
	const startup = jest.fn()
	const appendChild = jest.fn(node => node.onload?.())
	const insertBefore = jest.fn()
	globalThis.document = {
		head: { querySelector: () => firstStyle, appendChild, insertBefore },
		querySelector: selector => selector.includes('loaded.js') ? {} : null,
		createElement: tag => ({ tag })
	}

	const assets = {
		browserStyles: ['/theme.css'],
		browserScripts: ['/loaded.js', '/new.js']
	}
	mote.detectEnvironment()
	await mote.initializePlugins({ one: { ...assets, onStartup: startup }, two: assets, three: {} })

	expect(mote.env.platform).toBe('browser')
	const link = expect.objectContaining({ tag: 'link', href: '/theme.css', rel: 'stylesheet' })
	const script = expect.objectContaining({ tag: 'script', src: '/new.js', async: false })
	if (hasStyle) {
		expect(insertBefore.mock.calls).toEqual([[link, firstStyle]])
		expect(appendChild.mock.calls).toEqual([[script]])
	} else {
		expect(appendChild.mock.calls).toEqual([[link], [script]])
		expect(insertBefore).not.toHaveBeenCalled()
	}
	expect(startup).toHaveBeenCalledTimes(1)
})

test('renders into nodes and runs onRender once per original plugin', () => {
	const mote = new Engine()
	const onRender = jest.fn()
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
	const node = {}
	globalThis.window = { Prism: { highlightAll: jest.fn() } }
	globalThis.document = { querySelector: jest.fn(() => node) }

	mote.use([null, { name: 'label', aliases: ['tag_label'], kind: 'single', onProcess: () => 'Ready', onRender }])
	expect(mote.renderTo('#target', '[tag_label]')).toBe(node)
	expect(node.innerHTML).toBe('Ready')
	expect(globalThis.document.querySelector).toHaveBeenCalledWith('#target')
	expect(mote.renderTo(node, 'Hello [name]', { name: 'Mote' })).toBe(node)
	expect(node.innerHTML).toBe('Hello Mote')
	expect(onRender).toHaveBeenCalledTimes(2)
	expect(warn).toHaveBeenCalledTimes(1)
})

test('updates a single head stylesheet per target and removes it when no styles remain', () => {
	const mote = new Engine().use(css)
	const node = {}
	const style = { remove: jest.fn() }
	globalThis.document = {
		head: { appendChild: jest.fn() },
		createElement: jest.fn(() => style)
	}
	expect(mote.renderTo(node, '[css]a { color: red; }[/css]First').innerHTML).toBe('First')
	expect(mote.renderTo(node, '[css]a { color: blue; }[/css]Second').innerHTML).toBe('Second')
	expect(style.textContent).toBe('a { color: blue; }')
	expect(globalThis.document.head.appendChild).toHaveBeenCalledTimes(1)
	expect(mote.renderTo(node, 'Third').innerHTML).toBe('Third')
	expect(style.remove).toHaveBeenCalledTimes(1)
})

test('passes request data to direct browser plugin calls', () => {
	const mote = new Engine()
	const onProcess = jest.fn(({ content }) => content ?? 'default')
	mote.use({ name: 'fixture', kind: 'single', onProcess })

	expect(mote.runPlugin('fixture')).toBe('default')
	const args = { cargo: { flags: [] }, content: 'Value', params: [], payload: {} }
	expect(mote.runPlugin('fixture', args)).toBe('Value')
	expect(onProcess).toHaveBeenLastCalledWith({ ...args, engine: mote })
	expect(() => mote.runPlugin('missing')).toThrow('Plugin "missing" does not exist.')
})

test.each([
	[200, 'Partial'],
	[404, 'ERROR: Failed to load /partial.md: 404']
])('reads browser partials with HTTP status %i', (status, expected) => {
	const open = jest.fn()
	const send = jest.fn()
	globalThis.XMLHttpRequest = class {
		open = open
		send = send
		status = status
		responseText = 'Partial'
	}

	expect(new Engine().fetchSync('/partial.md')).toBe(expected)
	expect(open).toHaveBeenCalledWith('GET', '/partial.md', false)
	expect(send).toHaveBeenCalledWith(null)
})

test('removes comments and strips leading tabs only when requested', () => {
	const mote = new Engine()
	expect(mote.removeComments('https://example.com // note\n/* block */<!-- html -->Mote')).toBe('https://example.com \nMote')
	expect(mote.removeLeadingTabs('\tOne\n\t\tTwo')).toBe('\tOne\n\t\tTwo')
	mote.options.removeTabs = true
	expect(mote.removeLeadingTabs('\tOne\n\t\tTwo')).toBe('One\nTwo')
})
