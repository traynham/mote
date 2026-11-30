export default {
	
	// Basic Information
	name: 'uppercase',
	aliases: ['upper', 'up'],
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string to uppercase.',
		syntax: '[uppercase: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to convert to uppercase.'
			}
		],
		examples: [
			{
				payload: { example: 'This is a sentence.' },
				template: "[uppercase: example]",
				output: "THIS IS A SENTENCE.",
				note: 'This example converts the string "This is a sentence." to uppercase.'
			},
			{
				payload: { site: { title: 'my website title' } },
				template: "[uppercase: site.title]",
				output: "MY WEBSITE TITLE",
				note: 'This example converts the site title "my website title" to uppercase.'
			}
		]
	},

	onProcess(req) {
		if(!req.content) { return ''}
		return req.content.toUpperCase()
	}

}