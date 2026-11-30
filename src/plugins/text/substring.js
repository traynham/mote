export default {
	
	// Basic Information
	name: 'substring',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Returns a substring from the specified start and end indices.',
		syntax: '[substring(start, end): property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to get a substring from.'
			}
		],
		params: [
			{
				name: 'start',
				type: 'number',
				required: true,
				description: 'The starting index of the substring.'
			},
			{
				name: 'end',
				type: 'number',
				required: true,
				description: 'The ending index of the substring.'
			}
		],
		examples: [
			{
				payload: { example: 'exampleSubstring' },
				template: "[substring(0, 5): example]",
				output: "examp",
				note: 'This example retrieves the substring of "exampleSubstring" from index 0 to 5.'
			}
		]
	},

	onProcess({content, params}) {
		
		let [start = 0, end = 0] = params
		
		if(params.length !== 2) return content
		if(typeof content !== 'string') return content
		if(start + end === 0) return content
		
		return content.substring(parseInt(start), parseInt(end))
		
	}
	
}