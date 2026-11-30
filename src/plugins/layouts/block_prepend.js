export default {
	
	// Basic Information
	name: 'block_prepend',
	author: 'Jesse Traynham',
	category: 'Layout',
	kind: 'container',
	version: '1.0.0',

	docs: {
		description: 'Prepends to the content of a block.',
		syntax: "[block_prepend: 'blockName']...content...[/block_prepend]",
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The content to prepend to the block.'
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
				template: "[block_prepend: 'header']Prepend Header Content[/block_prepend]",
				output: "",
				note: 'This example prepends additional content to a block named "header".'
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
		
		// PREPEND PROCESSED CONTENT TO THE CURRENT BLOCK. IF THE BLOCK DOES NOT EXIST, 
		// IT CREATES A NEW BLOCK WITH THE PROCESSED CONTENT.
		currentLayout[blockName] = engine.process(content, payload) + currentLayout[blockName]
		
		// AS THIS IS A BLOCK_PREPEND PROCESSOR, IT DOESN'T NEED TO RETURN ANY CONTENT 
		// FOR THE CURRENT PROCESSING STAGE, SO IT RETURNS AN EMPTY STRING.
		return ''
	}
	
}