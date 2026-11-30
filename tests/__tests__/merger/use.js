import { expect, jest, test } from '@jest/globals'
import TextSynth from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'
import arithmetic from '../../support/plugins/arithmetic.js'

const triple = {
	name: 'triple',
	kind: 'single',
	onProcess: ({ content }) => content * 3
}
const template = '[square: 4], [squared: 5], [cube: 3], [triple: 6]'

test.each([
	['Node', TextSynth],
	['browser', () => new BrowserEngine()]
])('registers a plugin package and a standalone plugin through %s use()', async (platform, create) => {
	const mote = await create()
	const another = await create()
	expect(mote.use(arithmetic).use(triple)).toBe(mote)
	expect(mote.process(template, {})).toBe('16, 25, 27, 18')
	expect(another.use(triple, arithmetic).process(template, {})).toBe('16, 25, 27, 18')
	expect((await create()).tags.square).toBeUndefined()
})

test('loads an array export from the Node plugins directory', async () => {
	const mote = await TextSynth({ plugins: 'tests/support/plugins' })
	expect(mote.merge('[squared: 4], [cube: 3]')).toBe('16, 27')
	expect(mote.plugins.square.suite).toBe('Custom')
	expect(mote.plugins.cube.suite).toBe('Custom')
})

test('skips unnamed entries and registers the rest of the package', async () => {
	const mote = await TextSynth()
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
	try {
		mote.use([null, {}, { name: '' }, triple])
		expect(mote.merge('[triple: 6]')).toBe('18')
		expect(warn).toHaveBeenCalledTimes(3)
	} finally {
		warn.mockRestore()
	}
})
