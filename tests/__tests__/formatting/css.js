import { expect, test } from '@jest/globals'
import TextSynth from '../index.js'
import css from '../../../src/plugins/formatting/css.js'

const mote = await TextSynth({ views: 'tests/support/views' })

test('collects CSS from layouts, views, and includes into the document head in output order', () => {
	const view = `---
layout: css-layout.lay
block: body
---
[include: 'css-partial.synth']
[css]p { color: blue; }[/css]
[css]p { color: red; }[/css]
[css]p { color: blue; }[/css]`
	const html = mote.merge(view)
	expect(html.match(/<style>/g)).toHaveLength(1)
	expect(html).toContain('<head><title>Example</title><style>')
	expect(html).toContain('body { margin: 0; }\na[title] { background: url(//example.invalid/cover.png); }\np { color: blue; }\np { color: red; }\np { color: blue; }')
	expect(html).toContain('</style>\n</head><body>Partial')
	expect(mote.merge('Next render')).toBe('Next render')
	expect(mote.merge('[css]  [/css]')).toBe('')
})

test('collects only emitted CSS and removes standalone Markdown placeholders', () => {
	const body = '[if: false][css]a { color: red; }[/css][/if][markdown]# Heading\n\n[css]a { color: blue; }[/css]\n\n[/markdown]'
	expect(mote.merge(body)).toBe('<style>\na { color: blue; }\n</style>\n<h1>Heading</h1>\n')
})

test('preserves raw CSS while finding the actual head closing tag', () => {
	const html = '<head><script>const literal = "</head>";</script></head>[css]p::before { content: "</style>"; }[/css]'
	expect(mote.merge(html)).toContain('<script>const literal = "</head>";</script><style>\np::before { content: "<\\/style>"; }\n</style>\n</head>')
})

test('leaves marker-like data alone and ignores collection outside a render', () => {
	const token = '\uE000mote-css:0061\uE001'
	expect(mote.merge('[markdown][labelValue][/markdown]', { labelValue: token })).toBe(`<p>${token}</p>\n`)
	expect(mote.runPlugin('css', { content: 'a {}' })).toBe('')
})

test('collects styles under a plugin alias after removing the built-in tag name', async () => {
	const renamed = await TextSynth()
	delete renamed.plugins.css
	delete renamed.tags.css
	expect(renamed.merge('Plain // comment')).toBe('Plain ')
	renamed.use({ ...css, name: 'theme', aliases: ['themeBlock'] })
	expect(renamed.merge('[themeBlock]a[title] { background: url(//example.invalid/a); }[/themeBlock]Body')).toBe(
		'<style>\na[title] { background: url(//example.invalid/a); }\n</style>\nBody'
	)
})

test('combines styles when a second registration uses the same plugin', async () => {
	const mote = await TextSynth()
	mote.use({ ...css, name: 'theme' })
	expect(mote.merge('[css]a {}[/css][theme]b {}[/theme]')).toBe('<style>\na {}\nb {}\n</style>\n')
})
