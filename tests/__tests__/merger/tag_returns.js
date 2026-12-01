import { expect, test } from '@jest/globals'
import Mote from '../index.js'
import { Engine as BrowserEngine } from '../../../src/dist/engine.js'

const mote = await Mote({ throwErrors: true })
const preservingMote = await Mote({ throwErrors: true, trimTagReturns: false })
const browser = new BrowserEngine()
const preservingBrowser = new BrowserEngine({ trimTagReturns: false })

test.each([mote, browser])('trims one immediate line ending after an executable tag', engine => {
	const payload = { person: 'Ada', active: true }
	expect(engine.process('[person]\r\n[person]\r[person]\n\nEnd', payload)).toBe('AdaAdaAda\nEnd')
	expect(engine.process('[if: active]\nYes[/if]\nEnd', payload)).toBe('YesEnd')
	expect(engine.process('[person] \nEnd', payload)).toBe('Ada \nEnd')
	expect(engine.process('[Example label](./guide)\nEnd', payload)).toBe('[Example label](./guide)\nEnd')
	expect(engine.process('<style>\na[title] {}\n</style>\nEnd', payload)).toBe('<style>\na[title] {}\n</style>\nEnd')
})

test.each([preservingMote, preservingBrowser])('can preserve tag line endings, including in nested bodies', engine => {
	const payload = { person: 'Ada', active: true }
	expect(engine.process('[if: active]\r\n[person]\n[/if]\nEnd', payload)).toBe('\r\nAda\n\nEnd')
	expect(engine.process('[div]\n[person]\n[/div]\nEnd', payload)).toBe('<div>\nAda\n</div>\nEnd')
})
