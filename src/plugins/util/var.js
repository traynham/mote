export default {
	
	// Basic Information
	name: 'var',
	author: 'Jesse Traynham',
	category: 'Util',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Assign a quoted string, number, boolean, null, undefined, JSON array or object, or a payload reference.',
		syntax: "[var: name = 'value']",
		examples: [{
			template: "[var: greeting = 'Hello'] [greeting]",
			output: ' Hello'
		}]
	},

	onProcess(req) {
		
		if(!Object.keys(req.cargo.assignment).length){
			return 'ERROR: "var" tag requires a valid asignment parameter.'
		}
		
		const variables = req.payload._variables ??= {}
		for (const key in req.cargo.assignment) {
			for (const target of [req.payload, variables]) {
				Object.defineProperty(target, key, {
					value: req.cargo.assignment[key], enumerable: true, configurable: true, writable: true
				})
			}
		}
		
		return ''
		
	}

}
