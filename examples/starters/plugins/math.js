export default [
	{ name: 'square', kind: 'single', onProcess: ({ content }) => content ** 2 },
	{ name: 'cube', kind: 'single', onProcess: ({ content }) => content ** 3 }
]
