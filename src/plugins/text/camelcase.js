export default {
	
	// Basic Information
	name: 'camelcase',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string to camelCase.',
		syntax: '[camelcase: property.path]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The string to be converted to camelCase.'
			}
		],
		examples: [
			{
				template: "[camelcase: 'hello world']",
				output: "helloWorld",
				note: 'This example converts the string "hello world" to "helloWorld".'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) => index === 0 ? match.toLowerCase() : match.toUpperCase()).replace(/\s+/g, '');
	}

}