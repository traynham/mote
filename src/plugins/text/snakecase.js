export default {
	
	// Basic Information
	name: 'snakecase',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string to snake_case.',
		syntax: '[snakecase: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to convert to snake_case.'
			}
		],
		examples: [
			{
				payload: { example: 'exampleTextForSnakeCase' },
				template: "[snakecase: example]",
				output: "example_text_for_snake_case",
				note: 'This example converts "exampleTextForSnakeCase" to snake_case.'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/([a-z])([A-Z])/g, '$1_$2').replace(/\s+/g, '_').toLowerCase();
	}

}