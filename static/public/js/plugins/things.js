export default
[
	{
		name: 'echo',
		author: 'Jesse Traynham',
		version: '1.0.0',
		docs: { description: 'Return the supplied value.', syntax: '[echo: value]' },
		category: 'Things',
		kind: 'single',
		onProcess(req) {
			
			return req.content
			
		}
	},
	
	{
		name: 'double',
		author: 'Jesse Traynham',
		version: '1.0.0',
		docs: { description: 'Return the supplied value twice.', syntax: '[double: value]' },
		category: 'Things',
		kind: 'single',
		onProcess(req) {
			
			return req.content + ' ' + req.content
			
		}
	}
]