import { expect, jest, test } from '@jest/globals'
import TextSynth from '../index.js'

const textSynth = await TextSynth()

test.each(['node', 'browser'])('reports the %s engine platform', platform => {
	const log = jest.spyOn(console, 'log').mockImplementation(() => {})
	const originalPlatform = textSynth.env.platform
	try {
		textSynth.env.platform = platform
		expect(textSynth.merge('[plat]')).toBe(platform)
	} finally {
		textSynth.env.platform = originalPlatform
		log.mockRestore()
	}
})
