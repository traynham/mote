export default {
	
	// Basic Information
	name: 'replace',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Replaces all occurrences of a search string with a replacement string.',
		syntax: '[replace(search, replacement): property.path]',
		content:[
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property where replacements will be made.'
			}
		],
		params: [
			{
				name: 'search',
				type: 'string',
				required: true,
				description: 'The string to be replaced.'
			},
			{
				name: 'replacement',
				type: 'string',
				required: true,
				description: 'The string to replace with.'
			}
		],
		examples: [
			{
				template: "[replace('Hello', 'Hi'): 'Hello World']",
				output: "Hi World",
				note: 'This example replaces "Hello" with "Hi" in the string "Hello World".'
			},
			{
				payload: { site: { title: 'My Cool Site' } },
				template: "[replace(' ', '-'): site.title]",
				output: "My-Cool-Site",
				note: 'This example replaces spaces with hyphens in the site title.'
			}
		]
	},

	onProcess(req) {
		
		if(typeof req.content !== 'string') return req.content
		
		const [ search, replacement ] = req.params
		const replacer = new RegExp(search, 'g')
		return req.content.replace(replacer, replacement)
		
	}
	
}