export default {
	
	// Basic Information
	name: 'pay',
	author: 'Jesse Traynham',
	category: 'Info',
	kind: 'single',
	version: '1.0.0',

	docs: {
		flagExamples: [{ template: '[pay: -keys]', note: 'List the render payload keys.' }],
		description: 'Render payload values as JSON for debugging.',
		syntax: '[pay], [pay: value], [pay: -keys]',
		flags: { keys: 'List payload keys without printing their values.' },
		examples: [{
			payload: { name: 'Mote' },
			template: '[pay: name]',
			note: 'Displays the selected value as highlighted JSON.'
		}]
	},

	onProcess(req) {
		
		let md = (content) => req.engine.runPlugin('md', {content})
		let md_code = (content) => req.engine.runPlugin('md', {content: '\n```json\n' + content + '\n```\n'})
		
		if(req.cargo.flags.includes('keys')){
			let content =  '## Payload Keys\n' + Object.keys(req.payload).map(key => `* ${key}`).join('\n')
			return md(content)
		}
		
		if(req.contents.length > 0){
			let out =  req.contents.map(content => '\n```json\n' + JSON.stringify(content, null, 2) + '\n```\n' )
			return md(out.join(''))
		}
		
		/*
			# TODO:
			* Should session be there?
			* Session is in both the root and in locals.
			* Should there be an option for --showAll
			* Use encode delimiter for replacing delims.
		*/
		let exclusions = [
			'mote',
			'textSynth',
			'_layoutStack',
			'settings',
			'_locals',
			'_synth'
		]
		
		let pay = Object.keys(req.payload).reduce((acc, key) => {
			if (!exclusions.includes(key)) { acc[key] = req.payload[key] }
			return acc;
		}, {})
		
		return md_code( JSON.stringify(pay, null, 2).replaceAll('[', '\\[').replaceAll(']', '\\]') )
		
	}

}
