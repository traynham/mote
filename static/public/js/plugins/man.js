export default {
	
	// Basic Information
	name: 'man',
	author: 'Jesse Traynham',
	category: 'Info',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Demonstrate registering a local plugin with the same name as a built-in.',
		syntax: "[man: 'plugin']"
	},

	onProcess(req) {
		
		return 'THIS is THE man.'
		
		console.log('THE MAN!')
		
		let theThing = req.engine.plugins[req.content]
		
		console.log('MAN::', req.engine.plugins[req.content])
		
		return theThing
		
		
		/*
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
		* /
		let exclusions = [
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
		*/
	}

}