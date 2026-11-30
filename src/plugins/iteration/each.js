export default {
	
	// Basic Information
	name: 'each',
	author: 'Jesse Traynham',
	category: 'Iteration',
	kind: 'container',
	ownsContent: true,
	version: '1.0.0',

	docs: {
		description: 'Iterate over an array or object. Use [index] for the zero-based position and [loop.count] for the one-based position.',
		syntax: '[each: items]\n\tYour content here\n[/each]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The template to process for each iteration.'
			}
		],
		params: [
			{
				name: 'items',
				type: ['array', 'object'],
				required: true,
				description: 'The array or object to iterate over.'
			}
		],
		examples: [
			{
				payload: {
					"user": {
						"hobbies": ["Reading", "Coding", "Music"]
					}
				},
				template: '[each: user.hobbies]\n\t- [value]\n[/each]',
				output: "- Reading\n- Coding\n- Music\n",
				note: 'Iterates over the array "user.hobbies" and prints each value.'
			},
			{
				payload: {
					"items": {
						"name": "John Doe",
						"age": 30
					}
				},
				template: '[each: items]\n\t[key]: [value]\n[/each]',
				output: "name: John Doe\nage: 30\n",
				note: 'Iterates over the object "items" and prints each key-value pair.'
			}
		]
	},

	onProcess(req) {
		
		let payload = {...req.payload}
		
		let iterable = req.params[0]
		let name = ''
		
		if(req.cargo.using){
			name = req.cargo.using.name
			iterable = req.cargo.using.value
		}
		
		if (!iterable || typeof iterable !== 'object') return ''

		const isArray = Array.isArray(iterable)
		const entries = isArray ? iterable.flatMap((value, index) => [[index, value]]) : Object.entries(iterable)
		return entries.map(([key, value], position) => {
			const index = isArray ? key : position
			payload.value = value
			payload.index = index
			payload.loop = {
				index,
				count: position + 1,
				first: position === 0,
				last: position === entries.length - 1,
				length: entries.length
			}

			if (isArray) {
				payload[name] = value
			} else {
				payload.name = key
				payload.key = key
				payload[name] = { key, value }
			}

			return req.engine.process(req.contentRaw, payload)
		}).join('')

	}
  
}
