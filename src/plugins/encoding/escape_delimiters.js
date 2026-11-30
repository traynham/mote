export default {
	
	// Basic Information
	name: 'escape_delimiters',
	author: 'Jesse Traynham',
	version: '1.0.0',
	category: 'Encoding',
	kind: 'single',

	docs: {
		description: 'Escapes TextSynth tag delimiters in the provided content.',
		syntax: '[escape_delimiters: property.path]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'Content within which the delimiters need to be escaped.'
			}
		],
		examples: [
			{
				payload: {"text":"[uppercase: \"boom\"]"},
				template: "[escape_delimiters: text]",
				output: "[uppercase: \"boom\"]"
			}
		]
	},

	// Processor logic
	onProcess(req) {
		
		if(!req.content) { return req.content }
		if(typeof req.content !== 'string') { return req.content }
		
		let { raw, esc } = req.engine.options.delimiters
		
		return req.content?.split(raw.start).join(esc.start).split(raw.end).join(esc.end)
		
	}
	
}
