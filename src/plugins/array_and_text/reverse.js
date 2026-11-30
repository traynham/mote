export default {
	
	// Basic Information
	name: 'reverse',
	author: 'Jesse Traynham',
	category: 'Array/Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Reverses a string or the order of elements in an array.',
		syntax: '[reverse: property.path]',
		content: [
			{
				name: 'content',
				type: 'any',
				required: true,
				description: 'The input value, which should be a string or an array.'
			}
		],
		examples: [
			{
				payload: "{ title: 'Hello World' }",
				template: '[reverse: title]',
				output: 'dlroW olleH',
				note: 'The string is reversed.'
			},
			{
				payload: "{ numbers: [1, 2, 3, 4, 5] }",
				template: '[reverse: numbers]',
				output: "5,4,3,2,1",
				note: 'The order of elements in the array is reversed.'
			}
		]
	},

	// Processor logic
	onProcess(req) {
		let {content} = req
		if(!content){ return ''}
		return Array.isArray(content) ? content.reverse() : content.split('').reverse().join('')	
	}
}
