export default {
	
	// Basic Information
	name: 'log',
	author: 'Jesse Traynham',
	category: 'Util',
	kind: 'single',
	version: '1.0.0',

	docs: {
		flagExamples: [{ template: '[log: rows -table]', note: 'Display the rows with console.table().' }],
		flags: { table: 'Log values with console.table.' },
		description: 'Logs a message value to the console.',
		syntax: "[log: 'Something amazing just happened!']",
		content: [
			{
				name: 'message',
				type: 'string',
				description: 'The message to log to the console.',
				required: true
			}
		],
		examples: [
			{
				template: '[log: "Hello, World!"]',
				note: "Use the log plugin to log a string.",
				output: 'Logs "Hello, World!" to the console',
			},
			{
				payload: {property: {path: 'propertyValue'}},
				template: '[log: property.path]',
				note: "Use the log plugin to log the value of an object's property.",
				output: 'Logs the value of property.path to the console',
			},
			{
				payload: {property: {path: 'propertyValue'}},
				template: "[log: 'THE PATH:', property.path]",
				note: "Use the log plugin to log the value of an object's property with a grouping.",
				output: 'Logs the value of property.path to the console',
			},
			{
				payload: {property: {path: 'propertyValue'}, another: 'value'},
				template: "[log: 'THE PATH:', property.path]",
				note: "Use the log plugin to log the multiple objects with a grouping.",
				output: 'Logs the value of property.path to the console',
			},
			{
				payload: {property: {path: 'propertyValue', name: 'Bob'}},
				template: "[log: 'THE VALUES:', property, -table]",
				note: "Use the log plugin to log object as a table with a grouping.",
				output: 'Logs the value of property.path to the console',
			},
		]
	},

	onProcess(req) {
		
		let group
		let log = console.log
		
		// AUTO GROUP
		if(typeof req.contents[0] == 'string' & req.contents.length > 1){
			group = req.contents[0]
			req.contents.shift()
		}
		
		// AS TABLE
		if(req.cargo.flags.includes('table')){
			log = console.table	
		}
		
		if(group){
			console.group(group)
			log(...req.contents)
			console.groupEnd()
			return ''
		}
		
		log(...req.contents)
		return ''
		
	}

}
