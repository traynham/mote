export default {
	
	// Basic Information
	name: 'block',
	author: 'Jesse Traynham',
	category: 'Layout',
	kind: 'container',
	version: '1.0.0',

	docs: {
		flags: { markdown: 'Render the block content as Markdown.' },
		flagExamples: [{
			template: "[block: 'body' -markdown]# Heading[/block]",
			note: 'Convert the body block to HTML. The documentation layout uses this flag.'
		}],
		description: 'Defines a block that can be filled later.',
		syntax: "[block: 'blockName']...content...[/block]",
		content: [
			{
				name: 'content',
				type: 'string',
				required: false,
				description: 'The default content for the block.'
			}
		],
		params: [
			{
				name: 'blockName',
				type: 'string',
				required: true,
				description: 'The name of the block.'
			}
		],
		examples: [
			{
				template: "[block: 'header']Default Header Content[/block]",
				output: "Default Header Content",
				note: 'This block named "header" can be filled later in a layout.'
			}
		]
	},

	onProcess(req) {
		
		let { payload } = req
		let name = req.params[0].value
		
		if(!payload._layoutStack){
			payload._layoutStack = [{}]
		}
		
		let stack = payload._layoutStack[0]
		
		if(!stack[name]){
			stack[name] = req.content
		}
		
		let content = stack[req.params[0].value]
		
		if(!content){ return content }
		
		if(req.cargo.flags.includes('markdown')){
			return req.engine.runPlugin('markdown', {content, payload})
		}
		
		return content
		
	}

}
