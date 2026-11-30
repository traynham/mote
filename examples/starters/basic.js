import Mote from '../../index.js'

const mote = await Mote()
const template = '[markdown]# Hello, [name]![/markdown]'

console.log(mote.merge(template, { name: 'Mote' }))
