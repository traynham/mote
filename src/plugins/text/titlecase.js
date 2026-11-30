export default {
	
	// Basic Information
	name: 'titlecase',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string to title case, capitalizing the first letter of each word.',
		syntax: '[titlecase: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to convert to title case.'
			}
		],
		examples: [
			{
				payload: { example: 'example title case' },
				template: "[titlecase: example]",
				output: "Example Title Case",
				note: 'This example converts "example title case" to "Example Title Case".'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/\w\S*/g, word => word.charAt(0).toUpperCase() + word.substr(1).toLowerCase())
	}
	
}