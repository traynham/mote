export default {
	name: 'while',
	category: 'Iteration',
	kind: 'container',
	ownsContent: true,
	parameters: 'raw',
	version: '1.0.0',
	settings: { maxIterations: 1000 },

	docs: {
		description: 'Render the body repeatedly while its condition is truthy. The body can update variables for the next condition check.',
		syntax: '[while: condition]…[/while]',
		examples: [{
			template: '[var: step = 0][while: step < 3][loop.count][var: step = loop.count][/while]',
			output: '123'
		}]
	},

	onProcess({ paramsRaw: condition, contentRaw, payload, engine }) {
		if (!condition) throw new Error('while requires a condition')
		const { maxIterations } = this.settings
		if (!Number.isSafeInteger(maxIterations) || maxIterations < 1) {
			throw new Error('while maxIterations must be a positive integer')
		}
		const previousLoop = Object.getOwnPropertyDescriptor(payload, 'loop')
		const previousIndex = Object.getOwnPropertyDescriptor(payload, 'index')
		const output = []
		const evaluate = () => engine.process(`[${condition} ? '1' : '']`, payload)

		try {
			let result = evaluate()
			for (let index = 0; result === '1' && index < maxIterations; index++) {
				payload.index = index
				payload.loop = { index, count: index + 1, first: index === 0 }
				output.push(contentRaw ? engine.process(contentRaw, payload) : '')
				result = evaluate()
			}
			if (result === '1') throw new Error(`while exceeded ${maxIterations} iterations`)
			return output.join('') + result
		} finally {
			if (previousLoop) Object.defineProperty(payload, 'loop', previousLoop)
			else delete payload.loop
			if (previousIndex) Object.defineProperty(payload, 'index', previousIndex)
			else delete payload.index
		}
	}
}
