export default {
	
	// Basic Information
	name: 'unencode_delimiters',
	author: 'Jesse Traynham',
	category: 'Encoding',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Unescapes TextSynth tag delimiters.',
		syntax: '[unencode_delimiters: property.path]',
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
				payload: {"text":"&#91;uppercase: \"boom\"&#93;"},
				template: "[unencode_delimiters: text]",
				output: "[uppercase: \"boom\"]"
			}
		]
	},

	// Processor logic
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		let { raw, enc } = req.engine.options.delimiters
		
		return req.content
			.split(enc.start).join(raw.start)
			.split(enc.end).join(raw.end)
			
	}
	
}
