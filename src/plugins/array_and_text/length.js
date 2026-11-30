export default {
	
	name: 'length',
	
	author: 'Jesse Traynham',
	category: 'Array/Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Returns the length of a string or the number of elements in an array.',
		content: [
			{
				name: 'content',
				type: ['string', 'array'],
				required: true,
				description: 'Content (string or array) whose length is to be determined.'
			}
		],
		syntax: '[length: property.path]'
	},

	onProcess(req) {
		if(!req.content){ return 0 }
		return req.content.length;
	}
}
