export default {
	
	// Basic Information
	name: 'block_set',
	author: 'Jesse Traynham',
	category: 'Layout',
	kind: 'container',
	version: '1.0.0',

	docs: {
		description: 'Sets (replaces) the content of a block.',
		syntax: "[block_set: 'blockName']...content...[/block_set]",
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The content to set for the block.'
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
				template: "[block_set: 'header']Welcome to our site![/block_set]",
				output: "",
				note: 'This example sets the content of a block named "header".'
			}
		]
	},

	onProcess({ content, params, payload, engine}) {
		
		if(!payload._layoutStack){
			return ''
		}
		
		// EXTRACT THE BLOCK NAME FROM THE PARAMETERS PASSED IN
		const blockName = params[0].value
		
		// ACCESS THE MOST RECENT LAYOUT FROM THE STACK
		let currentLayout = payload._layoutStack[payload._layoutStack.length - 1]
		
		// ASSIGN THE PROCESSED CONTENT TO THE BLOCK WITH THE SPECIFIED NAME IN THE CURRENT LAYOUT.
		// IF THE BLOCK DOES NOT EXIST, IT WILL CREATE A NEW ONE WITH THE PROCESSED CONTENT.
		currentLayout[blockName] = engine.process(content, payload)
		
		// AS THIS IS A BLOCK_SET PROCESSOR, IT DOESN'T NEED TO RETURN ANY CONTENT 
		// FOR THE CURRENT PROCESSING STAGE, SO IT RETURNS AN EMPTY STRING.
		return ''
	}

}