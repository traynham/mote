import fs from 'fs'
import path from 'path'

export default {
	
	// Basic Information
	name: 'include',
	author: 'Jesse Traynham',
	category: 'Util',
	kind: 'single',
	version: '1.0.0',

	docs: {
		flags: {
			removeTabs: 'Remove tabs from the included source on Node.',
			markdown: 'Render the included source as Markdown in the browser.',
			scoped: 'Pass a payload object as the second argument. Its keys override inherited values for this include.'
		},
		description: 'Include a template partial from a specified file and merge it with the current template.',
		flagExamples: [
			{ template: "[include: 'partials/sidebar.inc' -removeTabs]", note: 'Remove tabs from an included file on Node.' },
			{ template: "[include: '/partials/sidebar.inc' -markdown]", note: 'Render an included Markdown fragment in the browser.' },
			{ template: "[include: 'partials/card.inc', cardProps -scoped]", note: 'Pass values that override the surrounding payload inside the partial.' }
		],
		syntax: "[include: 'path/to/partial'] or [include: 'path/to/partial', props -scoped]",
		examples: [
			{
				template: "[include: 'partials/header.inc']\nWelcome to our website!\n[include: 'partials/footer.inc']\n",
				output: "Header and footer text retrieved.",
				note: "Include file content from partials."
			},
		]
	},

	onServer(req) {
		
		// TODO: Add ability to get from a url using fetch?
		
		// Check if content (the file to be included) is provided. If not, return an error message.
		if (!req.content) {
			return 'ERROR: No file specified for include tag'
		}
		
		// Check if the included file has an extension. If not, return an error message.
		if(!path.extname(req.content)){
			return 'ERROR: Include file name requires an extension.'
		}
// MOVE TO REQ.ENGINE.ENV.VIEWS??????		
		// Generate the absolute path of the file to be included.
		let includePath = path.join(req.payload._synth.views, req.content)
		
		// Check if the file to be included exists. If not, return an error message.
		if (!fs.existsSync(includePath)) {
			return `ERROR: Include file does not exist: ${includePath}`
		}
		
		// If the file exists, read its content.
		let fileContent = fs.readFileSync(includePath, {encoding:'utf8'})
		
		// -removeTabs flag
		if(req.cargo.flags.includes('removeTabs')){
			fileContent = fileContent.replaceAll('\t', '')
		}
		
		// Process the included file content using the engine, passing in the file's content and the payload.
		// This allows nested includes and processing of other tags within the included file.
		const partial = req.engine.readPageTemplate(fileContent, { defaultsOnly: true })
		const parent = Object.keys(partial.page).length
			? { ...req.payload, page: { ...req.payload.page, ...partial.page } }
			: req.payload
		const payload = this.scopedPayload(req, parent, includePath)
		const mergedContent = req.engine.process(partial.content, payload)
		
		// Return the processed content of the included file.
		return mergedContent
		
	},

	onBrowser(req) {
		
		if (!req.content) return 'ERROR: No file specified for include tag'
		
		//const content = this.fetchSync(req.content)
		const content = req.engine.fetchSync(req.content)
		const payload = this.scopedPayload(req, req.payload, req.content)
		const processed = req.engine.process(content, payload)
		
		if(req.cargo.flags.includes('markdown')){
			return req.engine.runPlugin('markdown', { content: processed, payload })
		} else {
			return processed
		}
		
	},

	scopedPayload(req, parent, template) {
		if (!req.cargo?.flags.includes('scoped')) return parent
		const props = req.contents?.[1]
		if (!props || typeof props !== 'object' || Array.isArray(props)) {
			throw new TypeError('The include -scoped flag requires a payload object as its second argument.')
		}
		return {
			...parent,
			...props,
			_synth: { ...parent._synth, template },
			_variables: { ...parent._variables }
		}
	},
/*
	fetchSync(path) {
		
		const xhr = new XMLHttpRequest()
		xhr.open('GET', path, false) // false = synchronous
		xhr.send(null)
		
		if (xhr.status === 200) {
			return xhr.responseText
		}
		
		return `ERROR: Failed to load ${path}: ${xhr.status}`
		//throw new Error(`Failed to load ${path}: ${xhr.status}`)
		
	}
*/
}
