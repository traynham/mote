export function corePlugins(mote) {
	return Object.values(mote.plugins)
		.filter(plugin => plugin.suite === 'Core' && plugin.docs)
		.sort((a, b) => a.name.localeCompare(b.name))
}
