export default Object.freeze([
	Object.freeze({
		name: 'square',
		aliases: 'squared',
		kind: 'single',
		onProcess: ({ content }) => content ** 2
	}),
	Object.freeze({
		name: 'cube',
		kind: 'single',
		onProcess: ({ content }) => content ** 3
	})
])
