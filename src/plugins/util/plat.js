export default {
	
	// Basic Information
	name: 'plat',
	author: 'Jesse Traynham',
	category: 'Util',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Return the current engine platform.',
		syntax: '[plat]',
		examples: [
			{ template: '[plat]', output: 'node', note: 'In the Node engine.' },
			{ template: '[plat]', output: 'browser', note: 'In the browser engine.' }
		]
	},

	onServer(req) {
		console.log('REQ::', req)
		return 'node'
	},
	
	onBrowser(req){
		console.log('REQ::', req)
		return 'browser'
	}

}