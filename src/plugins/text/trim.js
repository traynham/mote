export default {
	
	// Basic Information
	name: 'trim',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Trims whitespace from the beginning and end of a string.',
		syntax: '[trim: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to trim.'
			}
		],
		examples: [
			{
				payload: { example: ' example trim ' },
				template: "[trim: example]",
				output: "example trim",
				note: 'This example trims the whitespace from the string " example trim ".'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.trim()
	}

}