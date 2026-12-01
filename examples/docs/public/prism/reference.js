import installMote from './mote.js'

if (globalThis.Prism) {
	installMote(Prism)
	Prism.highlightAllUnder(document.querySelector('.manual'))
}
