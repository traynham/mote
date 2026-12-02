export default {
	name: 'stringify',
	author: 'Jesse Traynham',
	version: '1.0.0',
	category: 'Encoding',
	kind: 'single',

	docs: {
		flagExamples: [{ template: '[stringify: settings -pretty]', note: 'Indent the JSON output by two spaces.' }],
		flags: { pretty: 'Indent JSON output by two spaces.' },
		description: 'Converts a JavaScript value (such as an object, array, number, or string) to a JSON string.',
		examples: [
			{
				payload: `{ stringy: { key: 'value', key2: 'value2' } }`,
				template: "[stringify: stringy]",
				output: '{"key":"value","key2":"value2"}',
				note: 'Converts an object to a JSON string.'
			},
			{
				payload: `{ fruit: ['apple', 'orange', 'banana'] }`,
				template: "[stringify: fruit]",
				output: '["apple","orange","banana"]',
				note: 'Converts an array to a JSON string.'
			},
			{
				template: "[stringify: 'Hello, World!']",
				output: '"Hello, World!"',
				note: 'Converts a string to a JSON string.'
			},
		],
		syntax: '[stringify: value]',
		content: [
			{
				name: 'content',
				type: 'any',
				required: true,
				description: 'The JavaScript value to be converted to a JSON string.'
			}
		]
	},

	onProcess(req) {
		
		if(req.cargo.flags.includes('pretty')){
			return JSON.stringify(req.content, null, 2)
		}
		
		return JSON.stringify(req.content)
		
	}
}
