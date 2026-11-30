export default {

	// Basic Information
	name: 'choose',
	category: 'Conditional',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Selects one of three possible values based on a boolean condition. If the condition is true, the first value is selected. If false, the second value is selected. If the condition is neither true nor false (i.e., it is null or undefined), the third value is returned.',
		syntax: '[choose(condition): trueCase, falseCase, defaultCase]',
		content: [
			{
				name: 'trueCase',
				type: 'string',
				description: 'The content to output if the condition is true.',
				required: true
			},
			{
				name: 'falseCase',
				type: 'string',
				description: 'The content to output if the condition is false.',
				required: false
			},
			{
				name: 'defaultCase',
				type: 'string',
				description: 'The content to output if the condition is neither true nor false.',
				required: false
			}
		],
		params: [
			{
				name: 'condition',
				type: 'boolean',
				description: 'The condition to evaluate.',
				required: true
			}
		],
		examples: [
			{
				payload: {"isAdmin":true},
				template: "[choose(isAdmin): 'Hello, admin!', 'Hello, user!']",
				output: "Hello, admin!"
			},
			{
				payload: {"hasDiscount":false},
				template: "[choose(hasDiscount): 'You have a discount!', 'No discounts available.']",
				output: "No discounts available."
			}
		]
	},

	// Processor logic
	onProcess(req) {
		
		let { contents, params } = req
		
		// IF TRUE
		if(params[0] == true){
			return contents[0]
		}
		
		// IF FALSE
		if(params[0] == false){
			return contents[1]
		}
		
		// OTHERWISE
		return contents[2]
		
	}

}