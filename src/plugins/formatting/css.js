export default {
	name: 'css',
	category: 'Formatting',
	kind: 'container',
	body: 'literal',
	version: '1.0.0',
	docs: {
		description: 'Collect literal CSS into one stylesheet for the current render.',
		syntax: '[css]body { color: black; }[/css]'
	},
	onProcess({ content, render }) {
		const css = content.trim()
		if (!render || !css) return ''
		const key = css.split('').map(char => char.charCodeAt(0).toString(16).padStart(4, '0')).join('')
		this.getRenderStyles(render).blocks.set(key, css)
		return `\uE000mote-css:${key}\uE001`
	},

	getRenderStyles(render) {
		const namespace = 'mote:css'
		if (!render.data.has(namespace)) render.data.set(namespace, { blocks: new Map(), finalized: false })
		return render.data.get(namespace)
	},

	onRenderOutput(html, render) {
		const state = this.getRenderStyles(render)
		if (state.finalized) return html
		state.finalized = true

		const marker = /\uE000mote-css:((?:[0-9a-f]{4})+)\uE001/g
		const paragraph = /<p>\s*((?:\uE000mote-css:[0-9a-f]+\uE001\s*)+)<\/p>\n?/g
		const styles = []
		const output = html.replace(paragraph, (block, tokens) =>
			[...tokens.matchAll(marker)].every(([, key]) => state.blocks.has(key)) ? tokens : block
		).replace(marker, (token, key) => {
			if (!state.blocks.has(key)) return token
			styles.push(state.blocks.get(key))
			return ''
		})
		const css = styles.join('\n')
		if (render.target) return this.updateTarget(output, css, render.target)
		if (!css) return output

		const style = `<style>\n${css.replace(/<\/style/gi, close => close.replace('/', '\\/'))}\n</style>\n`
		const elements = output.matchAll(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/head\s*>/gi)
		const head = [...elements].find(element => /^<\/head/i.test(element[0]))
		return head ? output.slice(0, head.index) + style + output.slice(head.index) : style + output
	},

	updateTarget(html, css, target) {
		const targets = this.targets ??= new WeakMap()
		let style = targets.get(target)
		if (!css) {
			style?.remove()
			targets.delete(target)
			return html
		}
		if (!style) {
			style = document.createElement('style')
			document.head.appendChild(style)
			targets.set(target, style)
		}
		style.textContent = css
		return html
	}
}
