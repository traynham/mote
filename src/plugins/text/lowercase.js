export default {
	
	// Basic Information
	name: 'lowercase',
	aliases: 'lower',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string to lowercase.',
		syntax: '[lowercase: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to be converted to lowercase.'
			}
		],
		examples: [
			{
				template: "[lowercase: 'Hello World']",
				output: "hello world",
				note: 'This example converts the string "Hello World" to lowercase.'
			},
			{
				payload: { site: { title: 'My Cool Site' } },
				template: "[lowercase: site.title]",
				output: "my cool site",
				note: 'This example converts the site title to lowercase.'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.toLowerCase()
	}
	
}