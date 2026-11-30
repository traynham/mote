export default {
	
	// Basic Information
	name: 'encode_delimiters',
	author: 'Jesse Traynham',
	version: '1.0.0',
	category: 'Encoding',
	kind: 'single',

	docs: {
		description: 'Encodes TextSynth tag delimiters in the provided content.',
		syntax: '[encode_delimiters: property.path]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'Content within which the delimiters need to be encoded.'
			}
		],
		examples: [
			{
				payload: {"text":"[uppercase: \"boom\"]"},
				template: "[encode_delimiters: text]",
				output: "&#91;uppercase: \"boom\"&#93;"
			}
		]
	},

	// Processor logic
	onProcess(req) {
		
		if(!req.content) { return req.content }
		if(typeof req.content !== 'string') { return req.content }
		
		let { raw, enc } = req.engine.options.delimiters
		return req.content?.split(raw.start).join(enc.start).split(raw.end).join(enc.end)
		
	}
	
}
