export default {
	// Basic Information
	name: 'escape_html',
	author: 'Jesse Traynham',
	category: 'Encoding',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Escapes HTML entities in a string to prevent code injection.',
		syntax: '[escape_html: property.path]',
		params: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path to the property to escape HTML characters.'
			}
		],
		examples: [
			{
				payload: "{ text: '<div>Hello</div>' }",
				template: "[escape_html: text]",
				output: '&lt;div&gt;Hello&lt;/div&gt;',
				note: 'HTML tags are escaped to prevent code injection.'
			}
		]
	},

	// Processor logic
	onProcess(req) {

		let escapeCodes = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&apos;',
			'[': '&lbrack;',
			']': '&rbrack;'
		}

		return req.content?.replace(/[&<>"'[\]]/g, tag => escapeCodes[tag])

	}
}
