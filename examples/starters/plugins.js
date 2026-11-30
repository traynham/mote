import Mote from '../../index.js'
import math from './plugins/math.js'

const mote = await Mote()
mote.use(math, {
	name: 'runtimeLabel',
	kind: 'single',
	onServer: () => 'Node',
	onBrowser: () => 'Browser'
})

console.log(mote.merge('[runtimeLabel] rendered [square: 4] and [cube: 3].'))
