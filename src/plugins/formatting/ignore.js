export default {
	
	// Basic Information
	name: 'ignore',
	author: 'Jesse Traynham',
	category: 'Formatting',
	kind: 'container',
	version: '1.0.0',

	docs: {
		description: 'Ignores the content and returns it as a raw string, escaping any special characters.',
		syntax: '[ignore] Your raw content [/ignore]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'Content to be returned as a raw string.'
			}
		],
		examples: [
			{
				payload: "{ }",
				template: '[ignore]# Header \n **Bold Text** [/ignore]',
				output: '# Header \n **Bold Text**',
				note: 'Content is returned as raw text.'
			},
		]
	},

	onProcess({ content }) {
		return content
	}
}
