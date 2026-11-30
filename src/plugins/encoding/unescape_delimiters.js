export default {
	
	// Basic Information
	name: 'unescape_delimiters',
	author: 'Jesse Traynham',
	category: 'Encoding',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Unescapes TextSynth tag delimiters.',
		syntax: '[unescape_delimiters: property.path]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The path or content to unescape delimiters.'
			}
		],
		examples: [
			{
				payload: {"text":"\\[uppercase: \"boom\"\\]"},
				template: "[unescape_delimiters: text]",
				output: "[uppercase: \"boom\"]"
			}
		]
	},

	// Processor logic
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		let { raw, esc } = req.engine.options.delimiters
		
		return req.content
			.split(esc.start).join(raw.start)
			.split(esc.end).join(raw.end)
			
	}
	
}
