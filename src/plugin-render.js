const activeRenders = new WeakMap()

export function renderContext(engine) {
	return activeRenders.get(engine)
}

export function renderWithPlugins(engine, render, options) {
	if (activeRenders.has(engine)) return render()

	const context = { data: new Map(), target: options?.target }
	activeRenders.set(engine, context)
	try {
		let output = render()
		for (const plugin of Object.values(engine.plugins)) {
			if (plugin.variant !== 'alias' && typeof plugin.onRenderOutput === 'function') {
				output = plugin.onRenderOutput(output, context)
			}
		}
		return output
	} finally {
		activeRenders.delete(engine)
	}
}

export function transformOutsideLiteralBlocks(engine, source, transform) {
	const names = Object.keys(engine.tags).filter(name =>
		/^[a-zA-Z_]\w*$/.test(name) && engine.tags[name].kind === 'container' && engine.tags[name].body === 'literal'
	)
	const compact = String.raw`\[%(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|(?!%\])[^"'])*%\]`
	const literal = names.length ? `|\\[(${names.join('|')})[ \\t\\r\\n]*\\][\\s\\S]*?\\[/\\1\\]` : ''
	const blocks = new RegExp(compact + literal, 'g')
	let output = ''
	let offset = 0
	for (const block of source.matchAll(blocks)) {
		output += transform(source.slice(offset, block.index)) + block[0]
		offset = block.index + block[0].length
	}
	return output + transform(source.slice(offset))
}
