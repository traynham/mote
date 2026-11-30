export default {
	
	// Basic Information
	name: 'repeat',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Repeats a string a specified number of times.',
		syntax: '[repeat(times): property.path]',
		content:[
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to be repeated.'
			}
		],
		params: [
			{
				name: 'times',
				type: 'number',
				required: true,
				description: 'The number of times to repeat the string.'
			}
		],
		examples: [
			{
				template: "[repeat(3): 'Hello']",
				output: "HelloHelloHello",
				note: 'This example repeats the string "Hello" 3 times.'
			},
			{
				payload: { site: { title: 'My Cool Site' } },
				template: "[repeat(2): site.title]",
				output: "My Cool SiteMy Cool Site",
				note: 'This example repeats the site title 2 times.'
			}
		]
	},

	onProcess(req) {
		if(typeof req.content !== 'string') return req.content
		return req.content.repeat(parseInt(req.params[0]))
	}
}
