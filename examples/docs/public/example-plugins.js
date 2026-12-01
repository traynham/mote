function inspect({ name, content, contents, contentRaw, params, paramsRaw, cargo, payload, engine, render }) {
	return JSON.stringify({
		name, content, contents, contentRaw, params, paramsRaw, cargo,
		payload: { user: payload.user },
		platform: engine.env.platform,
		hasRenderContext: Boolean(render)
	}, null, 2)
}

export const examplePlugins = [
	{
		name: 'square',
		kind: 'single',
		docs: {
			description: 'Squares a number and optionally labels the result.',
			syntax: '[square: number -label]',
			flags: { label: 'Prefix the result with Result:.' },
			content: [
				{ name: 'number', type: 'number', required: true, description: 'Number to square.' }
			],
			params: [],
			examples: [
				{
					template: '[square: user.score -label]',
					payload: { user: { score: 5 } },
					output: 'Result: 25',
					note: 'Resolves the score from the render payload.'
				}
			]
		},
		onProcess({ content, cargo }) {
			const squared = Number(content) ** 2
			return cargo?.flags.includes('label') ? 'Result: ' + squared : squared
		}
	},
	{
		name: 'runtimeLabel',
		kind: 'single',
		docs: { description: 'Describe the active runtime.', syntax: '[runtimeLabel]' },
		onServer: () => 'Node',
		onBrowser: () => 'Browser'
	},
	{
		name: 'inspectCall',
		kind: 'single',
		onProcess: inspect
	},
	{
		name: 'inspectBody',
		kind: 'container',
		onProcess: inspect
	},
	{
		name: 'inspectRaw',
		kind: 'container',
		ownsContent: true,
		parameters: 'raw',
		onProcess: inspect
	}
]
