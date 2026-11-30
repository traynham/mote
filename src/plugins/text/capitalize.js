export default {
	
	// Basic Information
	name: 'capitalize',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Capitalizes the first letter of a string.',
		syntax: '[capitalize: property.path]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The string to be capitalized.'
			}
		],
		examples: [
			{
				template: "[capitalize: 'hello world']",
				output: "Hello world",
				note: 'This example capitalizes the first letter of the string "hello world".'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') { return content }
		return content.charAt(0).toUpperCase() + content.slice(1);
	}
	
}