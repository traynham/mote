// AUTO-GENERATED. DO NOT EDIT.
export const plugins = {}

plugins["count"] = {
	name: "count",
	author: "Jesse Traynham",
	category: "Array/Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Counts the number of elements in an array, characters in a string, or occurrences of a specified value in the input.",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The input where the count is performed. This can be a string or an array."
}],
	examples: [{
	template: "[count: 'This is 10']",
	output: "10"
}, {
	payload: {
	foundArray: [1, 2, 3]
},
	template: "[count: foundArray]",
	output: "3"
}, {
	template: "[count('t'): 'This is a test']",
	output: "2"
}],
	params: [{
	name: "query",
	type: "string",
	required: false,
	description: "The specific value to count in the input. If not provided, all elements or characters are counted."
}],
	syntax: "[count: property], [count(query): property]",
	type: ["string", "array"]
},
	onProcess(req) {
		
		let q = req.params[0]
		let content = req.content
		
		if(!Array.isArray(content) && typeof content !== 'string'){
			return req.content
		}
		
		if (q && Array.isArray(content)) {
			return content.filter(el => el === q).length
		}
		
		if (q && typeof content === 'string') {
			return (content.match(new RegExp(q, 'g'))).length
		}
		
		return content.length
		
	},
	variant: "original"
}

plugins["join"] = {
	name: "join",
	author: "Jesse Traynham",
	category: "Array/Text",
	kind: "single",
	version: "1.0.0",
	settings: {
	delimiter: ", "
},
	docs: {
	description: "Joins the elements of an array with a specified separator. If no separator is specified, the elements are joined with a comma followed by a space.",
	content: [{
	name: "content",
	type: "array",
	required: true,
	description: "The array to be joined."
}],
	params: [{
	name: "delimiter",
	type: "string",
	required: false,
	description: "The string used to separate the elements in the array. If not provided, a comma and a space are used as the default."
}],
	examples: [],
	syntax: "[join(delimiter): array]",
	type: ["array"]
},
	onProcess(req){
		
		if (typeof req.content === 'string') {
			return req.content
		}
		
		let delimiter = req.params[0] || this.settings.delimiter
		
		return req.content?.join(delimiter)
		
	},
	variant: "original"
}

plugins["length"] = {
	name: "length",
	author: "Jesse Traynham",
	category: "Array/Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Returns the length of a string or the number of elements in an array.",
	content: [{
	name: "content",
	type: ["string", "array"],
	required: true,
	description: "Content (string or array) whose length is to be determined."
}],
	syntax: "[length: property.path]"
},
	onProcess(req) {
		if(!req.content){ return 0 }
		return req.content.length;
	},
	variant: "original"
}

plugins["random"] = {
	name: "random",
	author: "Your Name",
	category: "Array/Text",
	version: "1.0.0",
	docs: {
	description: "Selects a random element from an array or a random character from a string.",
	syntax: "[random: property.path]",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The input value, which should be an array or a string."
}],
	examples: [{
	payload: "{ fruits: ['Apple', 'Banana', 'Dragon'] }",
	template: "[random: fruits]",
	output: "Dragon",
	note: "Output can be any of the array elements, as it is selected randomly."
}, {
	template: "[random: 'What letter will it pick?']",
	output: "t",
	note: "Output can be any of the string characters, as it is selected randomly."
}]
},
	onProcess(req) {
		
		let content = req.content
		
		if(!req.content){ return '' }
		
		const index = Math.floor(Math.random() * content.length)
		return content[index]
		
	},
	variant: "original"
}

plugins["reverse"] = {
	name: "reverse",
	author: "Jesse Traynham",
	category: "Array/Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Reverses a string or the order of elements in an array.",
	syntax: "[reverse: property.path]",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The input value, which should be a string or an array."
}],
	examples: [{
	payload: "{ title: 'Hello World' }",
	template: "[reverse: title]",
	output: "dlroW olleH",
	note: "The string is reversed."
}, {
	payload: "{ numbers: [1, 2, 3, 4, 5] }",
	template: "[reverse: numbers]",
	output: "5,4,3,2,1",
	note: "The order of elements in the array is reversed."
}]
},
	onProcess(req) {
		let {content} = req
		if(!content){ return ''}
		return Array.isArray(content) ? content.reverse() : content.split('').reverse().join('')	
	},
	variant: "original"
}

plugins["slice"] = {
	name: "slice",
	author: "Jesse Traynham",
	category: "Array/Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Extracts a section of a string or array from the specified start and end indices.",
	syntax: "[slice(start, end): property.path]",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The input value, which should be a string or an array."
}],
	params: [{
	name: "start",
	type: "integer",
	required: true,
	description: "Start index of the section to extract."
}, {
	name: "end",
	type: "integer",
	required: true,
	description: "End index of the section to extract."
}],
	examples: [{
	payload: "{ title: 'Hello World' }",
	template: "[slice(0, 5): title]",
	output: "Hello",
	note: "The substring from index 0 to 5 (exclusive) is extracted."
}, {
	payload: "{ numbers: [1, 2, 3, 4, 5] }",
	template: "[slice(1, 4): numbers]",
	output: "2,3,4",
	note: "The subarray from index 1 to 4 (exclusive) is extracted."
}]
},
	onProcess(req) {
		if(!req.content){ return '' }
		let [ start, end ] = req.params
		return req.content.slice(parseInt(start), parseInt(end))
	},
	variant: "original"
}

plugins["choose"] = {
	name: "choose",
	category: "Conditional",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Selects one of three possible values based on a boolean condition. If the condition is true, the first value is selected. If false, the second value is selected. If the condition is neither true nor false (i.e., it is null or undefined), the third value is returned.",
	syntax: "[choose(condition): trueCase, falseCase, defaultCase]",
	content: [{
	name: "trueCase",
	type: "string",
	description: "The content to output if the condition is true.",
	required: true
}, {
	name: "falseCase",
	type: "string",
	description: "The content to output if the condition is false.",
	required: false
}, {
	name: "defaultCase",
	type: "string",
	description: "The content to output if the condition is neither true nor false.",
	required: false
}],
	params: [{
	name: "condition",
	type: "boolean",
	description: "The condition to evaluate.",
	required: true
}],
	examples: [{
	payload: {
	isAdmin: true
},
	template: "[choose(isAdmin): 'Hello, admin!', 'Hello, user!']",
	output: "Hello, admin!"
}, {
	payload: {
	hasDiscount: false
},
	template: "[choose(hasDiscount): 'You have a discount!', 'No discounts available.']",
	output: "No discounts available."
}]
},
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
		
	},
	variant: "original"
}

plugins["if"] = {
	name: "if",
	author: "Jesse Traynham",
	category: "Conditional",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Displays content conditionally based on provided parameters.",
	syntax: "[if: params] content... [/if]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Content to be displayed based on the condition."
}],
	params: [{
	name: "params",
	type: "boolean",
	required: true,
	description: "Boolean values for conditional check."
}],
	examples: [{
	payload: "{ isAdmin: true }",
	template: "[if: isAdmin] Welcome admin. [/if]",
	output: "Welcome admin.",
	note: "The content is shown as the condition evaluates to true."
}, {
	payload: "{ isAdmin: false }",
	template: "[if: isAdmin] Welcome admin. [/if]",
	output: "",
	note: "No content is shown as the condition evaluates to false."
}]
},
	onProcess(request) {
		
		let { cargo } = request
		
		let conditionIsTrue
		
		if(request.cargo.condition == null && cargo.values.length){
			conditionIsTrue = cargo.values.every( item => Boolean(item) )
		} 
		
		// USE PARAMS
		else if(request.cargo.condition == null && cargo.params.length){
			//conditionIsTrue = request.params.every( item => Boolean(item) )	
			conditionIsTrue = cargo.params.every( item => Boolean(item) )	
		} 
		
		// USE CARGO.CONDITION
		else {
			conditionIsTrue = request.cargo.condition
		}

		// Only run if conditionIsTrue and content is valid.
		if(conditionIsTrue && request.content){
			return request.engine.process(request.content, request.payload)
		}
		
		return ''
		
		// ELSE IS CURRENTLY NOT SUPPORTED.
		/*
		// Prepare elseTag for splitting and counting occurrences
		const elseTag = `${start}else${end}`
		
		// Count the occurrences of elseTag in the content
		const elseCount = (request.content.match(new RegExp(elseTag, 'g')) || []).length
		
		// Check if elseTag appears more than once
		if (elseCount > 1) {
			throw new Error("Invalid usage: ifelse can only have one else clause")
		}
		
		// Split the content into main content and else content
		let [mainContent, elseContent] = request.content.split(new RegExp(elseTag), 2)
		
		// Trim white spaces
		mainContent = mainContent.trim()
		elseContent = (elseContent || '').trim()
		
		// Return the appropriate content based on the condition
		return conditionIsTrue ? mainContent : elseContent
		*/
	},
	variant: "original"
}

plugins["unless"] = {
	name: "unless",
	author: "Jesse Traynham",
	category: "Conditional",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Renders the content only if the condition is falsy. Useful for displaying a specific message or content when a certain condition is not met.",
	syntax: "[unless: condition] Your content here [/unless]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Content to be displayed when the condition is not met."
}],
	params: [{
	name: "condition",
	type: "boolean",
	required: true,
	description: "Boolean condition for content rendering."
}],
	examples: [{
	payload: "{ isAdmin: false }",
	template: "[unless: isAdmin] You're not an admin. [/unless]",
	output: "You're not an admin.",
	note: "Content is shown as the condition evaluates to false (user is not an admin)."
}, {
	payload: "{ hasPremiumSubscription: false }",
	template: "[unless: hasPremiumSubscription] Upgrade to Premium for more features. [/unless]",
	output: "Upgrade to Premium for more features.",
	note: "Content is shown as the condition evaluates to false (user does not have a Premium subscription)."
}]
},
	onProcess(req) {

		// Check if all provided boolean values are true
		const allTrue = req.params.every((item) => Boolean(item))

		// Return content if all values are false, otherwise return an empty string
		return !allTrue ? req.content : ''

	},
	variant: "original"
}

plugins["encode_delimiters"] = {
	name: "encode_delimiters",
	author: "Jesse Traynham",
	version: "1.0.0",
	category: "Encoding",
	kind: "single",
	docs: {
	description: "Encodes Mote tag delimiters in the provided content.",
	syntax: "[encode_delimiters: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Content within which the delimiters need to be encoded."
}],
	examples: [{
	payload: {
	text: "[uppercase: \"boom\"]"
},
	template: "[encode_delimiters: text]",
	output: "&#91;uppercase: \"boom\"&#93;"
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		if(typeof req.content !== 'string') { return req.content }
		
		let { raw, enc } = req.engine.options.delimiters
		return req.content?.split(raw.start).join(enc.start).split(raw.end).join(enc.end)
		
	},
	variant: "original"
}

plugins["escape_delimiters"] = {
	name: "escape_delimiters",
	author: "Jesse Traynham",
	version: "1.0.0",
	category: "Encoding",
	kind: "single",
	docs: {
	description: "Escapes Mote tag delimiters in the provided content.",
	syntax: "[escape_delimiters: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Content within which the delimiters need to be escaped."
}],
	examples: [{
	payload: {
	text: "[uppercase: \"boom\"]"
},
	template: "[escape_delimiters: text]",
	output: "[uppercase: \"boom\"]"
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		if(typeof req.content !== 'string') { return req.content }
		
		let { raw, esc } = req.engine.options.delimiters
		
		return req.content?.split(raw.start).join(esc.start).split(raw.end).join(esc.end)
		
	},
	variant: "original"
}

plugins["escape_html"] = {
	name: "escape_html",
	author: "Jesse Traynham",
	category: "Encoding",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Escapes HTML entities in a string to prevent code injection.",
	syntax: "[escape_html: property.path]",
	params: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path to the property to escape HTML characters."
}],
	examples: [{
	payload: "{ text: '<div>Hello</div>' }",
	template: "[escape_html: text]",
	output: "&lt;div&gt;Hello&lt;/div&gt;",
	note: "HTML tags are escaped to prevent code injection."
}]
},
	onProcess(req) {

		let escapeCodes = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&apos;',
			'[': '&lbrack;',
			']': '&rbrack;'
		}

		return req.content?.replace(/[&<>"'[\]]/g, tag => escapeCodes[tag])

	},
	variant: "original"
}

plugins["stringify"] = {
	name: "stringify",
	author: "Jesse Traynham",
	version: "1.0.0",
	category: "Encoding",
	kind: "single",
	docs: {
	flagExamples: [{
	template: "[stringify: settings -pretty]",
	note: "Indent the JSON output by two spaces."
}],
	flags: {
	pretty: "Indent JSON output by two spaces."
},
	description: "Converts a JavaScript value (such as an object, array, number, or string) to a JSON string.",
	examples: [{
	payload: "{ stringy: { key: 'value', key2: 'value2' } }",
	template: "[stringify: stringy]",
	output: "{\"key\":\"value\",\"key2\":\"value2\"}",
	note: "Converts an object to a JSON string."
}, {
	payload: "{ fruit: ['apple', 'orange', 'banana'] }",
	template: "[stringify: fruit]",
	output: "[\"apple\",\"orange\",\"banana\"]",
	note: "Converts an array to a JSON string."
}, {
	template: "[stringify: 'Hello, World!']",
	output: "\"Hello, World!\"",
	note: "Converts a string to a JSON string."
}],
	syntax: "[stringify: value]",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The JavaScript value to be converted to a JSON string."
}]
},
	onProcess(req) {
		
		if(req.cargo.flags.includes('pretty')){
			return JSON.stringify(req.content, null, 2)
		}
		
		return JSON.stringify(req.content)
		
	},
	variant: "original"
}

plugins["unencode_delimiters"] = {
	name: "unencode_delimiters",
	author: "Jesse Traynham",
	category: "Encoding",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Unescapes Mote tag delimiters.",
	syntax: "[unencode_delimiters: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The path or content to unescape delimiters."
}],
	examples: [{
	payload: {
	text: "&#91;uppercase: \"boom\"&#93;"
},
	template: "[unencode_delimiters: text]",
	output: "[uppercase: \"boom\"]"
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		let { raw, enc } = req.engine.options.delimiters
		
		return req.content
			.split(enc.start).join(raw.start)
			.split(enc.end).join(raw.end)
			
	},
	variant: "original"
}

plugins["unescape_delimiters"] = {
	name: "unescape_delimiters",
	author: "Jesse Traynham",
	category: "Encoding",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Unescapes Mote tag delimiters.",
	syntax: "[unescape_delimiters: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The path or content to unescape delimiters."
}],
	examples: [{
	payload: {
	text: "\\[uppercase: \"boom\"\\]"
},
	template: "[unescape_delimiters: text]",
	output: "[uppercase: \"boom\"]"
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		let { raw, esc } = req.engine.options.delimiters
		
		return req.content
			.split(esc.start).join(raw.start)
			.split(esc.end).join(raw.end)
			
	},
	variant: "original"
}

plugins["unescape_html"] = {
	name: "unescape_html",
	author: "Jesse Traynham",
	category: "Encoding",
	version: "1.0.0",
	docs: {
	syntax: "[unescape_html: text]",
	description: "Unescapes HTML entities in a string, converting them back to their original characters.",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The string with escaped HTML entities."
}],
	examples: [{
	payload: "{ text: \"The &quot;quick&quot; brown fox jumps over the &lt;lazy&gt; dog.\"}",
	template: "[unescape_html: text]",
	output: "The \"quick\" brown fox jumps over the <lazy> dog.",
	note: "Converts escaped HTML entities back to their original characters."
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		let escapeCodes = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&apos;',
			'[': '&lbrack;',
			']': '&rbrack;'
		}
		
		let escapeCodes_flipped = Object.entries(escapeCodes).reduce((acc, [key, value]) => {
			acc[value] = key
			return acc
		}, {})
		
		const pattern = Object.values(escapeCodes).join('|')
		const regex = new RegExp(pattern, 'g')
		
		return req.content.replace(regex, tag => escapeCodes_flipped[tag])
		
	},
	variant: "original"
}

plugins["css"] = {
	name: "css",
	category: "Formatting",
	kind: "container",
	body: "literal",
	version: "1.0.0",
	docs: {
	description: "Collect literal CSS into one stylesheet for the current render.",
	syntax: "[css]body { color: black; }[/css]"
},
	onProcess({ content, render }) {
		const css = content.trim()
		if (!render || !css) return ''
		const key = css.split('').map(char => char.charCodeAt(0).toString(16).padStart(4, '0')).join('')
		this.getRenderStyles(render).blocks.set(key, css)
		return `\uE000mote-css:${key}\uE001`
	},
	getRenderStyles(render) {
		const namespace = 'mote:css'
		if (!render.data.has(namespace)) render.data.set(namespace, { blocks: new Map(), finalized: false })
		return render.data.get(namespace)
	},
	onRenderOutput(html, render) {
		const state = this.getRenderStyles(render)
		if (state.finalized) return html
		state.finalized = true

		const marker = /\uE000mote-css:((?:[0-9a-f]{4})+)\uE001/g
		const paragraph = /<p>\s*((?:\uE000mote-css:[0-9a-f]+\uE001\s*)+)<\/p>\n?/g
		const styles = []
		const output = html.replace(paragraph, (block, tokens) =>
			[...tokens.matchAll(marker)].every(([, key]) => state.blocks.has(key)) ? tokens : block
		).replace(marker, (token, key) => {
			if (!state.blocks.has(key)) return token
			styles.push(state.blocks.get(key))
			return ''
		})
		const css = styles.join('\n')
		if (render.target) return this.updateTarget(output, css, render.target)
		if (!css) return output

		const style = `<style>\n${css.replace(/<\/style/gi, close => close.replace('/', '\\/'))}\n</style>\n`
		const elements = output.matchAll(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/head\s*>/gi)
		const head = [...elements].find(element => /^<\/head/i.test(element[0]))
		return head ? output.slice(0, head.index) + style + output.slice(head.index) : style + output
	},
	updateTarget(html, css, target) {
		const targets = this.targets ??= new WeakMap()
		let style = targets.get(target)
		if (!css) {
			style?.remove()
			targets.delete(target)
			return html
		}
		if (!style) {
			style = document.createElement('style')
			document.head.appendChild(style)
			targets.set(target, style)
		}
		style.textContent = css
		return html
	},
	variant: "original"
}

plugins["ignore"] = {
	name: "ignore",
	author: "Jesse Traynham",
	category: "Formatting",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Ignores the content and returns it as a raw string, escaping any special characters.",
	syntax: "[ignore] Your raw content [/ignore]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Content to be returned as a raw string."
}],
	examples: [{
	payload: "{ }",
	template: "[ignore]# Header \n **Bold Text** [/ignore]",
	output: "# Header \n **Bold Text**",
	note: "Content is returned as raw text."
}]
},
	onProcess({ content }) {
		return content
	},
	variant: "original"
}

plugins["markdown"] = {
	name: "markdown",
	aliases: ["md"],
	author: "Jesse Traynham",
	browserStyles: ["https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css"],
	browserScripts: ["https://cdn.jsdelivr.net/npm/markdown-it@14.1.0/dist/markdown-it.min.js", "https://cdn.jsdelivr.net/npm/markdown-it-attrs@4.3.1/markdown-it-attrs.browser.min.js", "https://cdn.jsdelivr.net/npm/prismjs@latest/prism.min.js"],
	category: "Formatting",
	kind: "container",
	version: "1.0.0",
	_md: null,
	docs: {
	flagExamples: [{
	template: "[markdown: -keepTabs]\n\tExample\n[/markdown]",
	note: "Keep tabs that reach the Markdown plugin. Set removeTabs to false to retain leading tabs in Node preprocessing."
}],
	description: "Renders markdown content into HTML with additional support for attributes and Prism syntax highlighting.",
	flags: {
	keepTabs: "By default, tabs will be removed. Use this flag to leave tabs in."
},
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "Markdown content to be rendered into HTML."
}],
	examples: [{
	payload: "{ }",
	template: "[markdown]# Header <br> **Bold Text** [/markdown]",
	output: "<h1>Header <br> <strong>Bold Text</strong></h1>\n",
	note: "Markdown content is converted to HTML."
}],
	syntax: "[markdown] Your **markdown** text here [/markdown]"
},
	installWikiLinks(md) {
		md.inline.ruler.before('link', 'mote_wikilink', (state, silent) => {
			const resolve = state.env?.resolveWikiLink
			if (typeof resolve !== 'function' || state.linkLevel > 0 ||
				!state.src.startsWith('[[', state.pos)) return false

			const match = /^\[\[([^|\[\]\r\n]+)(?:\|([^\[\]\r\n]+))?\]\]/.exec(
				state.src.slice(state.pos, state.posMax)
			)
			if (!match) return false

			const target = match[1].trim()
			if (!target) return false

			if (!silent) {
				const url = resolve(target)
				const exists = typeof url === 'string' && /^\/(?!\/)/.test(url) &&
					!/[\\\s\x00-\x1f\x7f]/.test(url)
				const tag = exists ? 'a' : 'span'
				const open = state.push('wikilink_open', tag, 1)
				open.attrSet('class', exists ? 'wikilink' : 'wikilink wikilink--missing')
				if (exists) open.attrSet('href', url)
				state.push('text', '', 0).content = match[2]?.trim() || target
				state.push('wikilink_close', tag, -1)
			}

			state.pos += match[0].length
			return true
		})
	},
	async onStartup() {
		
		const isNode = typeof process !== 'undefined' && process.versions && process.versions.node;
			
		if (isNode) {
			
			const { default: MarkdownIt } = await import('markdown-it');
			const { default: markdownItAttrs } = await import('markdown-it-attrs');
			const { default: prism } = await import('markdown-it-prism');
			
			this._md = await MarkdownIt({ html: true })
				.use(markdownItAttrs)
				.use(prism);
			
		} else {
			
			// Will be called after all scripts are loaded!
			this._md = window.markdownit()
				.use(window.markdownItAttrs)
			
		}

		this._md.use(this.installWikiLinks)

	},
	onRender() {
	
		if (window.Prism && typeof window.Prism.highlightAll === 'function') {
			window.Prism.highlightAll();
		}
		
	},
	onProcess(req) {
		
		if(!req.cargo?.flags?.includes('keepTabs')){
			req.content = req.content.replace(/\t/g, '')
		}
		
		let output = req.engine.process(req.content, req.payload)
		
		output = this._md.render(output, {
			resolveWikiLink: req.payload?._synth?.resolveWikiLink
		})
		
		return output;
		
	},
	variant: "original"
}

plugins["md"] = { ...plugins["markdown"], name: "md", alias: "md", variant: 'alias' }

plugins["html_tag"] = {
	name: "html_tag",
	author: "Jesse Traynham",
	category: "HTML",
	aliases: ["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "link", "main", "map", "mark", "menu", "meta", "meter", "nav", "noframes", "noscript", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "search", "section", "select", "selectedcontent", "slot", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "video", "wbr"],
	voidElements: ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr", "frame"],
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Generates a div tag with optional attributes, classes and id. All the additional arguments will be treated as HTML attributes and added to the div tag.",
	syntax: "[div: attribute=\"value\", .class, #id]content[/div]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The inner HTML content for the div element."
}],
	params: [{
	name: "params",
	type: "string",
	required: false,
	description: "Optional HTML attributes for the div element."
}],
	examples: [{
	payload: "{ }",
	template: "[div: width=\"500\", #myId, data-custom=\"customValue\"]This is the div content[/div]",
	output: "<div width=\"500\" data-custom=\"customValue\" id=\"myId\">This is the div content</div>",
	note: "Generates a div tag with the provided attributes and content."
}, {
	payload: "{ }",
	template: "[div: .myClass, #myId]This is the div content[/div]",
	output: "<div class=\"myClass\" id=\"myId\">This is the div content</div>",
	note: "Generates a div tag with the provided classes, id, and content."
}]
},
	onProcess(req) {
		
		let { cargo } = req
		let tag = this.alias || 'div'
		let attr = {...req.cargo?.attributes}
		
		if(attr.class){
			attr.class.split(' ').forEach( at => {
				if(!req.cargo.classes.includes(at)){ req.cargo.classes.push(at) }
			})
		}
		
		// CLASSES
		if(cargo.classes?.length){ 
			attr.class = cargo.classes.sort().join(' ')
		}
		
		// ID
		if(cargo.id){ attr.id = cargo?.id }
		
		// INSERT FLAGS INTO VALUES	
		cargo.flags.forEach(flag => { cargo.values.push(flag) })
		
		// VALUES - DEAL WITH QUOTES AND SPACES.
		if(cargo.values){
			cargo.values = cargo.values.map(value => {
				if(value.includes(' ')){ return `"${value}"` }
				return value
			})
		}
		
		const attributeString = [
			'',
			...Object.entries(attr).map(([key, value]) => `${key}="${value}"`),
			...cargo.values //|| []
		].join(' ')
		
		const opening = `<${tag}${attributeString}>`
		return this.voidElements.includes(tag) ? opening : `${opening}${req.content}</${tag}>`
		
	},
	variant: "original"
}

plugins["a"] = { ...plugins["html_tag"], name: "a", alias: "a", variant: 'alias' }

plugins["abbr"] = { ...plugins["html_tag"], name: "abbr", alias: "abbr", variant: 'alias' }

plugins["address"] = { ...plugins["html_tag"], name: "address", alias: "address", variant: 'alias' }

plugins["area"] = { ...plugins["html_tag"], name: "area", alias: "area", variant: 'alias' }

plugins["article"] = { ...plugins["html_tag"], name: "article", alias: "article", variant: 'alias' }

plugins["aside"] = { ...plugins["html_tag"], name: "aside", alias: "aside", variant: 'alias' }

plugins["audio"] = { ...plugins["html_tag"], name: "audio", alias: "audio", variant: 'alias' }

plugins["b"] = { ...plugins["html_tag"], name: "b", alias: "b", variant: 'alias' }

plugins["base"] = { ...plugins["html_tag"], name: "base", alias: "base", variant: 'alias' }

plugins["bdi"] = { ...plugins["html_tag"], name: "bdi", alias: "bdi", variant: 'alias' }

plugins["bdo"] = { ...plugins["html_tag"], name: "bdo", alias: "bdo", variant: 'alias' }

plugins["blockquote"] = { ...plugins["html_tag"], name: "blockquote", alias: "blockquote", variant: 'alias' }

plugins["body"] = { ...plugins["html_tag"], name: "body", alias: "body", variant: 'alias' }

plugins["br"] = { ...plugins["html_tag"], name: "br", alias: "br", variant: 'alias' }

plugins["button"] = { ...plugins["html_tag"], name: "button", alias: "button", variant: 'alias' }

plugins["canvas"] = { ...plugins["html_tag"], name: "canvas", alias: "canvas", variant: 'alias' }

plugins["caption"] = { ...plugins["html_tag"], name: "caption", alias: "caption", variant: 'alias' }

plugins["cite"] = { ...plugins["html_tag"], name: "cite", alias: "cite", variant: 'alias' }

plugins["code"] = { ...plugins["html_tag"], name: "code", alias: "code", variant: 'alias' }

plugins["col"] = { ...plugins["html_tag"], name: "col", alias: "col", variant: 'alias' }

plugins["colgroup"] = { ...plugins["html_tag"], name: "colgroup", alias: "colgroup", variant: 'alias' }

plugins["data"] = { ...plugins["html_tag"], name: "data", alias: "data", variant: 'alias' }

plugins["datalist"] = { ...plugins["html_tag"], name: "datalist", alias: "datalist", variant: 'alias' }

plugins["dd"] = { ...plugins["html_tag"], name: "dd", alias: "dd", variant: 'alias' }

plugins["del"] = { ...plugins["html_tag"], name: "del", alias: "del", variant: 'alias' }

plugins["details"] = { ...plugins["html_tag"], name: "details", alias: "details", variant: 'alias' }

plugins["dfn"] = { ...plugins["html_tag"], name: "dfn", alias: "dfn", variant: 'alias' }

plugins["dialog"] = { ...plugins["html_tag"], name: "dialog", alias: "dialog", variant: 'alias' }

plugins["div"] = { ...plugins["html_tag"], name: "div", alias: "div", variant: 'alias' }

plugins["dl"] = { ...plugins["html_tag"], name: "dl", alias: "dl", variant: 'alias' }

plugins["dt"] = { ...plugins["html_tag"], name: "dt", alias: "dt", variant: 'alias' }

plugins["em"] = { ...plugins["html_tag"], name: "em", alias: "em", variant: 'alias' }

plugins["embed"] = { ...plugins["html_tag"], name: "embed", alias: "embed", variant: 'alias' }

plugins["fieldset"] = { ...plugins["html_tag"], name: "fieldset", alias: "fieldset", variant: 'alias' }

plugins["figcaption"] = { ...plugins["html_tag"], name: "figcaption", alias: "figcaption", variant: 'alias' }

plugins["figure"] = { ...plugins["html_tag"], name: "figure", alias: "figure", variant: 'alias' }

plugins["footer"] = { ...plugins["html_tag"], name: "footer", alias: "footer", variant: 'alias' }

plugins["form"] = { ...plugins["html_tag"], name: "form", alias: "form", variant: 'alias' }

plugins["frame"] = { ...plugins["html_tag"], name: "frame", alias: "frame", variant: 'alias' }

plugins["frameset"] = { ...plugins["html_tag"], name: "frameset", alias: "frameset", variant: 'alias' }

plugins["h1"] = { ...plugins["html_tag"], name: "h1", alias: "h1", variant: 'alias' }

plugins["h2"] = { ...plugins["html_tag"], name: "h2", alias: "h2", variant: 'alias' }

plugins["h3"] = { ...plugins["html_tag"], name: "h3", alias: "h3", variant: 'alias' }

plugins["h4"] = { ...plugins["html_tag"], name: "h4", alias: "h4", variant: 'alias' }

plugins["h5"] = { ...plugins["html_tag"], name: "h5", alias: "h5", variant: 'alias' }

plugins["h6"] = { ...plugins["html_tag"], name: "h6", alias: "h6", variant: 'alias' }

plugins["head"] = { ...plugins["html_tag"], name: "head", alias: "head", variant: 'alias' }

plugins["header"] = { ...plugins["html_tag"], name: "header", alias: "header", variant: 'alias' }

plugins["hgroup"] = { ...plugins["html_tag"], name: "hgroup", alias: "hgroup", variant: 'alias' }

plugins["hr"] = { ...plugins["html_tag"], name: "hr", alias: "hr", variant: 'alias' }

plugins["html"] = { ...plugins["html_tag"], name: "html", alias: "html", variant: 'alias' }

plugins["i"] = { ...plugins["html_tag"], name: "i", alias: "i", variant: 'alias' }

plugins["iframe"] = { ...plugins["html_tag"], name: "iframe", alias: "iframe", variant: 'alias' }

plugins["img"] = { ...plugins["html_tag"], name: "img", alias: "img", variant: 'alias' }

plugins["input"] = { ...plugins["html_tag"], name: "input", alias: "input", variant: 'alias' }

plugins["ins"] = { ...plugins["html_tag"], name: "ins", alias: "ins", variant: 'alias' }

plugins["kbd"] = { ...plugins["html_tag"], name: "kbd", alias: "kbd", variant: 'alias' }

plugins["label"] = { ...plugins["html_tag"], name: "label", alias: "label", variant: 'alias' }

plugins["legend"] = { ...plugins["html_tag"], name: "legend", alias: "legend", variant: 'alias' }

plugins["li"] = { ...plugins["html_tag"], name: "li", alias: "li", variant: 'alias' }

plugins["link"] = { ...plugins["html_tag"], name: "link", alias: "link", variant: 'alias' }

plugins["main"] = { ...plugins["html_tag"], name: "main", alias: "main", variant: 'alias' }

plugins["map"] = { ...plugins["html_tag"], name: "map", alias: "map", variant: 'alias' }

plugins["mark"] = { ...plugins["html_tag"], name: "mark", alias: "mark", variant: 'alias' }

plugins["menu"] = { ...plugins["html_tag"], name: "menu", alias: "menu", variant: 'alias' }

plugins["meta"] = { ...plugins["html_tag"], name: "meta", alias: "meta", variant: 'alias' }

plugins["meter"] = { ...plugins["html_tag"], name: "meter", alias: "meter", variant: 'alias' }

plugins["nav"] = { ...plugins["html_tag"], name: "nav", alias: "nav", variant: 'alias' }

plugins["noframes"] = { ...plugins["html_tag"], name: "noframes", alias: "noframes", variant: 'alias' }

plugins["noscript"] = { ...plugins["html_tag"], name: "noscript", alias: "noscript", variant: 'alias' }

plugins["object"] = { ...plugins["html_tag"], name: "object", alias: "object", variant: 'alias' }

plugins["ol"] = { ...plugins["html_tag"], name: "ol", alias: "ol", variant: 'alias' }

plugins["optgroup"] = { ...plugins["html_tag"], name: "optgroup", alias: "optgroup", variant: 'alias' }

plugins["option"] = { ...plugins["html_tag"], name: "option", alias: "option", variant: 'alias' }

plugins["output"] = { ...plugins["html_tag"], name: "output", alias: "output", variant: 'alias' }

plugins["p"] = { ...plugins["html_tag"], name: "p", alias: "p", variant: 'alias' }

plugins["picture"] = { ...plugins["html_tag"], name: "picture", alias: "picture", variant: 'alias' }

plugins["pre"] = { ...plugins["html_tag"], name: "pre", alias: "pre", variant: 'alias' }

plugins["progress"] = { ...plugins["html_tag"], name: "progress", alias: "progress", variant: 'alias' }

plugins["q"] = { ...plugins["html_tag"], name: "q", alias: "q", variant: 'alias' }

plugins["rp"] = { ...plugins["html_tag"], name: "rp", alias: "rp", variant: 'alias' }

plugins["rt"] = { ...plugins["html_tag"], name: "rt", alias: "rt", variant: 'alias' }

plugins["ruby"] = { ...plugins["html_tag"], name: "ruby", alias: "ruby", variant: 'alias' }

plugins["s"] = { ...plugins["html_tag"], name: "s", alias: "s", variant: 'alias' }

plugins["samp"] = { ...plugins["html_tag"], name: "samp", alias: "samp", variant: 'alias' }

plugins["script"] = { ...plugins["html_tag"], name: "script", alias: "script", variant: 'alias' }

plugins["search"] = { ...plugins["html_tag"], name: "search", alias: "search", variant: 'alias' }

plugins["section"] = { ...plugins["html_tag"], name: "section", alias: "section", variant: 'alias' }

plugins["select"] = { ...plugins["html_tag"], name: "select", alias: "select", variant: 'alias' }

plugins["selectedcontent"] = { ...plugins["html_tag"], name: "selectedcontent", alias: "selectedcontent", variant: 'alias' }

plugins["slot"] = { ...plugins["html_tag"], name: "slot", alias: "slot", variant: 'alias' }

plugins["small"] = { ...plugins["html_tag"], name: "small", alias: "small", variant: 'alias' }

plugins["source"] = { ...plugins["html_tag"], name: "source", alias: "source", variant: 'alias' }

plugins["span"] = { ...plugins["html_tag"], name: "span", alias: "span", variant: 'alias' }

plugins["strong"] = { ...plugins["html_tag"], name: "strong", alias: "strong", variant: 'alias' }

plugins["style"] = { ...plugins["html_tag"], name: "style", alias: "style", variant: 'alias' }

plugins["sub"] = { ...plugins["html_tag"], name: "sub", alias: "sub", variant: 'alias' }

plugins["summary"] = { ...plugins["html_tag"], name: "summary", alias: "summary", variant: 'alias' }

plugins["sup"] = { ...plugins["html_tag"], name: "sup", alias: "sup", variant: 'alias' }

plugins["table"] = { ...plugins["html_tag"], name: "table", alias: "table", variant: 'alias' }

plugins["tbody"] = { ...plugins["html_tag"], name: "tbody", alias: "tbody", variant: 'alias' }

plugins["td"] = { ...plugins["html_tag"], name: "td", alias: "td", variant: 'alias' }

plugins["template"] = { ...plugins["html_tag"], name: "template", alias: "template", variant: 'alias' }

plugins["textarea"] = { ...plugins["html_tag"], name: "textarea", alias: "textarea", variant: 'alias' }

plugins["tfoot"] = { ...plugins["html_tag"], name: "tfoot", alias: "tfoot", variant: 'alias' }

plugins["th"] = { ...plugins["html_tag"], name: "th", alias: "th", variant: 'alias' }

plugins["thead"] = { ...plugins["html_tag"], name: "thead", alias: "thead", variant: 'alias' }

plugins["time"] = { ...plugins["html_tag"], name: "time", alias: "time", variant: 'alias' }

plugins["title"] = { ...plugins["html_tag"], name: "title", alias: "title", variant: 'alias' }

plugins["tr"] = { ...plugins["html_tag"], name: "tr", alias: "tr", variant: 'alias' }

plugins["track"] = { ...plugins["html_tag"], name: "track", alias: "track", variant: 'alias' }

plugins["u"] = { ...plugins["html_tag"], name: "u", alias: "u", variant: 'alias' }

plugins["ul"] = { ...plugins["html_tag"], name: "ul", alias: "ul", variant: 'alias' }

plugins["video"] = { ...plugins["html_tag"], name: "video", alias: "video", variant: 'alias' }

plugins["wbr"] = { ...plugins["html_tag"], name: "wbr", alias: "wbr", variant: 'alias' }

plugins["linkList"] = {
	name: "linkList",
	author: "Jesse Traynham",
	category: "HTML",
	version: "1.0.0",
	docs: {
	type: ["object"],
	syntax: "[linkList: links]",
	description: "Generates an HTML list of links from an object with name-url pairs.",
	content: [{
	name: "content",
	type: "object",
	required: true,
	description: "An object containing key-value pairs of names and URLs."
}],
	params: [],
	examples: [{
	payload: {
	sidebar: {
	Home: "/",
	About: "/about",
	Contact: "/contact"
}
},
	template: "[linkList: sidebar]",
	output: "<ul><li><a href=\"/\">Home</a></li><li><a href=\"/about\">About</a></li><li><a href=\"/contact\">Contact</a></li></ul>",
	note: "Generates an unordered list of links using the names and URLs from the \"sidebar\" object."
}]
},
	onProcess(req) {
		
		if(!req.content) { return req.content }
		
		const listItems = Object.entries(req.content)
			.map(([name, url]) => `<li><a href="${url}">${name}</a></li>`)
			.join('');
			
		return `<ul>${listItems}</ul>`;
		
	},
	variant: "original"
}

plugins["each"] = {
	name: "each",
	author: "Jesse Traynham",
	category: "Iteration",
	kind: "container",
	ownsContent: true,
	version: "1.0.0",
	docs: {
	description: "Iterate over an array or object. Use [index] for the zero-based position and [loop.count] for the one-based position.",
	syntax: "[each: items]\n\tYour content here\n[/each]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The template to process for each iteration."
}],
	params: [{
	name: "items",
	type: ["array", "object"],
	required: true,
	description: "The array or object to iterate over."
}],
	examples: [{
	payload: {
	user: {
	hobbies: ["Reading", "Coding", "Music"]
}
},
	template: "[each: user.hobbies]\n\t- [value]\n[/each]",
	output: "- Reading\n- Coding\n- Music\n",
	note: "Iterates over the array \"user.hobbies\" and prints each value."
}, {
	payload: {
	items: {
	name: "John Doe",
	age: 30
}
},
	template: "[each: items]\n\t[key]: [value]\n[/each]",
	output: "name: John Doe\nage: 30\n",
	note: "Iterates over the object \"items\" and prints each key-value pair."
}]
},
	onProcess(req) {
		
		let payload = {...req.payload}
		
		let iterable = req.params[0]
		let name = ''
		
		if(req.cargo.using){
			name = req.cargo.using.name
			iterable = req.cargo.using.value
		}
		
		if (!iterable || typeof iterable !== 'object') return ''

		const isArray = Array.isArray(iterable)
		const entries = isArray ? iterable.flatMap((value, index) => [[index, value]]) : Object.entries(iterable)
		return entries.map(([key, value], position) => {
			const index = isArray ? key : position
			payload.value = value
			payload.index = index
			payload.loop = {
				index,
				count: position + 1,
				first: position === 0,
				last: position === entries.length - 1,
				length: entries.length
			}

			if (isArray) {
				payload[name] = value
			} else {
				payload.name = key
				payload.key = key
				payload[name] = { key, value }
			}

			return req.engine.process(req.contentRaw, payload)
		}).join('')

	},
	variant: "original"
}

plugins["groupBy"] = {
	name: "groupBy",
	kind: "container",
	ownsContent: true,
	category: "Iteration",
	docs: {
	description: "Group an array by a property and expose the groups as items inside the tag.",
	syntax: "[groupBy: property using items]…[/groupBy]",
	examples: [{
	payload: {
	rows: [{
	kind: "Fruit"
}, {
	kind: "Fruit"
}, {

}]
},
	template: "[groupBy: kind using rows][each: group using items][group.key]: [group.value.length]; [/each][/groupBy]",
	output: "Fruit: 2; Uncategorized: 1; "
}]
},
	onProcess(req) {
		
//		console.log('GROUP REQ::', req)
//		console.log('GROUP CARGO::', req.cargo)
		
		
//		console.log('USING HERE::', req.cargo.using)
		
		
//		const list = req.params?.[0];
//		const prop = req.cargo.using?.value;

		const list = req.cargo.using?.value
		const prop = req.cargo.using?.name
		let payload = {...req.payload}

		// console.log(
		// 	{
		// 		list, prop
		// 	}
		// )


		if (!Array.isArray(list)) {
			return `<pre>groupBy error: expected array, got ${typeof list}</pre>`;
		}
		if (!prop) {
			return `<pre>groupBy error: missing "using" key</pre>`;
		}
		

		const grouped = list.reduce((acc, item) => {
			const key = item?.[prop] || 'Uncategorized';
			if (!acc[key]) acc[key] = [];
			acc[key].push(item);
			return acc;
		}, {});

//		console.log('GROUPD::', grouped)
		
		
		// Transform into an array of { key, value } objects for easy [each]
		const output = Object.entries(grouped).map(([key, value]) => ({ key, value }));

//		console.log('OUTPUT::', output)

//		console.log('RAW::', req.content)
		
		payload.items = output

		//return req.engine.parse(req.content, { items: output, ...req.payload });
		
		return req.engine.process(req.contentRaw, payload )
		
		/*
		// Inject grouped array as `.` and render content
		return req.engine.render(req.contentRaw, { '.': output, ...req.payload });
		*/
	},
	variant: "original"
}

plugins["while"] = {
	name: "while",
	category: "Iteration",
	kind: "container",
	ownsContent: true,
	parameters: "raw",
	version: "1.0.0",
	settings: {
	maxIterations: 1000
},
	docs: {
	description: "Render the body repeatedly while its condition is truthy. The body can update variables for the next condition check.",
	syntax: "[while: condition]…[/while]",
	examples: [{
	template: "[var: step = 0][while: step < 3][loop.count][var: step = loop.count][/while]",
	output: "123"
}]
},
	onProcess({ paramsRaw: condition, contentRaw, payload, engine }) {
		if (!condition) throw new Error('while requires a condition')
		const { maxIterations } = this.settings
		if (!Number.isSafeInteger(maxIterations) || maxIterations < 1) {
			throw new Error('while maxIterations must be a positive integer')
		}
		const previousLoop = Object.getOwnPropertyDescriptor(payload, 'loop')
		const previousIndex = Object.getOwnPropertyDescriptor(payload, 'index')
		const output = []
		const evaluate = () => engine.process(`[${condition} ? '1' : '']`, payload)

		try {
			let result = evaluate()
			for (let index = 0; result === '1' && index < maxIterations; index++) {
				payload.index = index
				payload.loop = { index, count: index + 1, first: index === 0 }
				output.push(contentRaw ? engine.process(contentRaw, payload) : '')
				result = evaluate()
			}
			if (result === '1') throw new Error(`while exceeded ${maxIterations} iterations`)
			return output.join('') + result
		} finally {
			if (previousLoop) Object.defineProperty(payload, 'loop', previousLoop)
			else delete payload.loop
			if (previousIndex) Object.defineProperty(payload, 'index', previousIndex)
			else delete payload.index
		}
	},
	variant: "original"
}

plugins["block"] = {
	name: "block",
	author: "Jesse Traynham",
	category: "Layout",
	kind: "container",
	version: "1.0.0",
	docs: {
	flags: {
	markdown: "Render the block content as Markdown."
},
	flagExamples: [{
	template: "[block: 'body' -markdown]# Heading[/block]",
	note: "Convert the body block to HTML. The documentation layout uses this flag."
}],
	description: "Defines a block that can be filled later.",
	syntax: "[block: 'blockName']...content...[/block]",
	content: [{
	name: "content",
	type: "string",
	required: false,
	description: "The default content for the block."
}],
	params: [{
	name: "blockName",
	type: "string",
	required: true,
	description: "The name of the block."
}],
	examples: [{
	template: "[block: 'header']Default Header Content[/block]",
	output: "Default Header Content",
	note: "This block named \"header\" can be filled later in a layout."
}]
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
		
	},
	variant: "original"
}

plugins["block_append"] = {
	name: "block_append",
	author: "Jesse Traynham",
	category: "Layout",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Appends to the content of a block.",
	syntax: "[block_append: 'blockName']...content...[/block_append]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The content to append to the block."
}],
	params: [{
	name: "blockName",
	type: "string",
	required: true,
	description: "The name of the block."
}],
	examples: [{
	template: "[block_append: 'header']Additional Header Content[/block_append]",
	output: "",
	note: "This example appends additional content to a block named \"header\"."
}]
},
	onProcess({ content, params, payload, engine}) {
		
		if(!payload._layoutStack){
			return ''
		}
		
		// GET THE BLOCK NAME FROM THE PARAMS
		const blockName = params[0].value
		
		// ACCESS THE CURRENT LAYOUT BY GETTING THE TOP ITEM FROM THE LAYOUT STACK
		let currentLayout = payload._layoutStack[payload._layoutStack.length - 1]

		// APPEND PROCESSED CONTENT TO THE CURRENT BLOCK. IF THE BLOCK DOES NOT EXIST,
		// IT CREATES A NEW BLOCK WITH THE PROCESSED CONTENT.
		currentLayout[blockName] = currentLayout[blockName] + engine.process(content, payload)
		
		// SINCE THIS IS A BLOCK_APPEND PROCESSOR, IT DOESN'T NEED TO RETURN ANY CONTENT 
		// FOR THE CURRENT PROCESSING STAGE, HENCE IT RETURNS AN EMPTY STRING.
		return ''
	},
	variant: "original"
}

plugins["block_prepend"] = {
	name: "block_prepend",
	author: "Jesse Traynham",
	category: "Layout",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Prepends to the content of a block.",
	syntax: "[block_prepend: 'blockName']...content...[/block_prepend]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The content to prepend to the block."
}],
	params: [{
	name: "blockName",
	type: "string",
	required: true,
	description: "The name of the block."
}],
	examples: [{
	template: "[block_prepend: 'header']Prepend Header Content[/block_prepend]",
	output: "",
	note: "This example prepends additional content to a block named \"header\"."
}]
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
	},
	variant: "original"
}

plugins["block_set"] = {
	name: "block_set",
	author: "Jesse Traynham",
	category: "Layout",
	kind: "container",
	version: "1.0.0",
	docs: {
	description: "Sets (replaces) the content of a block.",
	syntax: "[block_set: 'blockName']...content...[/block_set]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The content to set for the block."
}],
	params: [{
	name: "blockName",
	type: "string",
	required: true,
	description: "The name of the block."
}],
	examples: [{
	template: "[block_set: 'header']Welcome to our site![/block_set]",
	output: "",
	note: "This example sets the content of a block named \"header\"."
}]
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
	},
	variant: "original"
}

plugins["layout"] = {
	name: "layout",
	author: "Jesse Traynham",
	category: "Layout",
	kind: "container",
	ownsContent: true,
	version: "1.0.0",
	docs: {
	description: "Loads a base template and inserts child template content into blocks.",
	syntax: "[layout: \"templatePath\"]\n\t[block_set: \"blockName\"]Block content[/block_set]\n[/layout]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The template to inject into the layout."
}],
	params: [{
	name: "layout",
	type: "string",
	required: true,
	description: "Path to the base layout."
}],
	examples: [{
	template: "[layout: \"main.lay\"]\n\t[block_set: \"title\"]My Site[/block_set]\n\t[block_append: \"title\"] › Home[/block_append]\n\t[block_prepend: \"title\"]Welcome to [/block_prepend]\n\t[block_set: \"body\"]Page content[/block_set]\n[/layout]\n",
	output: "Depends on the content of the \"main.lay\" template.",
	note: "Loads the \"main.lay\" layout and sets the \"title\" and \"body\" blocks."
}]
},
	onProcess(req) {
		
		// DESTRUCTURE THE REQUEST OBJECT
		//let { content, params, payload, engine } = req
		let { contentRaw, params, payload, engine } = req
		
		// LOAD THE LAYOUT CONTENT
//		let layoutContent = this.loadLayout(payload, params)
		const prepared = payload._pageLayout
		// The automatic layout is prepared by merge() before parsing the view.
		const name = params[0]?.value
		const automatic = prepared && name === prepared.name
		let layoutContent = automatic ? prepared.content : this.loadLayout(payload, params, req)
		if (!automatic && typeof engine.readPageTemplate === 'function') {
			const layout = engine.readPageTemplate(layoutContent, { defaultsOnly: true })
			layoutContent = layout.content
			if (Object.keys(layout.page).length) {
				payload = { ...payload, page: { ...layout.page, ...payload.page } }
			}
		}
		
		// CREATE A STACK TO HANDLE NESTED LAYOUT RENDERING
		// INITIALIZE IT IF IT DOESN'T EXIST YET
		payload._layoutStack = payload._layoutStack || []
		
		// PUSH AN EMPTY OBJECT INTO THE STACK TO HANDLE THE CURRENT LAYOUT
		payload._layoutStack.push({})
		
		// REMOVE COMMENTS FROM THE LAYOUT CONTENT
		layoutContent = engine.removeComments(layoutContent)
		
		// REMOVE LEADING TABS FROM THE LAYOUT CONTENT
		layoutContent = engine.removeLeadingTabs(layoutContent)
		
		// POPULATE THE BLOCKS OBJECT WITH THE INITIAL BLOCK CONTENT FROM THE LAYOUT
		this.populateLayoutBlocksObj(engine, payload, params, layoutContent) 
		
		// RENDER THE LAYOUT WITH THE BLOCK CONTENT AND RETURN THE RESULT
		//let renderedLayout = this.renderLayout(engine, content, layoutContent, params, payload)
		let renderedLayout = this.renderLayout(engine, contentRaw, layoutContent, params, payload)
		
		// ONCE THE LAYOUT IS RENDERED, POP THE STACK TO CLEAN UP
		payload._layoutStack.pop()
		
		// RETURN THE RENDERED LAYOUT
		return renderedLayout
		
	},
	loadLayout(payload, params, req) {
	//loadLayout(payload, params) {

		// IF THE PAYLOAD CONTAINS THE LAYOUT, JUST RETURN IT
		if(payload.layout){ return payload.layout }
		
		if (req.engine.env.platform === 'browser') {
			return req.engine.fetchSync(params[0].value)
		}
		
		// CONSTRUCT THE FULL PATH TO THE LAYOUT FILE
		const layoutPath = path.join(payload._synth.views, params[0].value)
		
		// CHECK IF THE LAYOUT FILE EXISTS BEFORE READING IT
		if (!fs.existsSync(layoutPath)) {
			return `ERROR: Layout file does not exist: ${layoutPath}`
		}
		
		// READ AND RETURN THE CONTENT OF THE LAYOUT FILE
		return fs.readFileSync(layoutPath, 'utf-8')
		
	},
	populateLayoutBlocksObj(engine, payload, params, layoutContent) {
		
		// USE THE TOP OBJECT IN THE LAYOUT STACK
		let blocks = payload._layoutStack[payload._layoutStack.length - 1]
		
		engine.process(layoutContent, { ...payload, blocks })
		
	},
	renderLayout(engine, content, layoutContent, params, payload) {
		
		let rendered = ''
		
		// PROCESS THE CONTENT OF THE LAYOUT
		if(content){
			rendered = engine.process(content, payload)
		}
		
		// USE THE TOP OBJECT IN THE LAYOUT STACK
		let blocks = payload._layoutStack[payload._layoutStack.length - 1]
		
		engine.process(layoutContent, { ...payload, blocks})
		
		// IF THE PAYLOAD HAS A 'PAGE.BLOCK' PROPERTY, USE THE BLOCK FOR THE RENDERED CONTENT
		if(payload.page?.block){
			blocks[payload.page.block] = rendered
		}
		
		layoutContent = engine.process(layoutContent, payload)
		
		// RETURN THE FINAL LAYOUT CONTENT WITH ALL BLOCK PLACEHOLDERS REPLACED
		return layoutContent
		
	},
	variant: "original"
}

plugins["camelcase"] = {
	name: "camelcase",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string to camelCase.",
	syntax: "[camelcase: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The string to be converted to camelCase."
}],
	examples: [{
	template: "[camelcase: 'hello world']",
	output: "helloWorld",
	note: "This example converts the string \"hello world\" to \"helloWorld\"."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) => index === 0 ? match.toLowerCase() : match.toUpperCase()).replace(/\s+/g, '');
	},
	variant: "original"
}

plugins["capitalize"] = {
	name: "capitalize",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Capitalizes the first letter of a string.",
	syntax: "[capitalize: property.path]",
	content: [{
	name: "content",
	type: "string",
	required: true,
	description: "The string to be capitalized."
}],
	examples: [{
	template: "[capitalize: 'hello world']",
	output: "Hello world",
	note: "This example capitalizes the first letter of the string \"hello world\"."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') { return content }
		return content.charAt(0).toUpperCase() + content.slice(1);
	},
	variant: "original"
}

plugins["lowercase"] = {
	name: "lowercase",
	aliases: "lower",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string to lowercase.",
	syntax: "[lowercase: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to be converted to lowercase."
}],
	examples: [{
	template: "[lowercase: 'Hello World']",
	output: "hello world",
	note: "This example converts the string \"Hello World\" to lowercase."
}, {
	payload: {
	site: {
	title: "My Cool Site"
}
},
	template: "[lowercase: site.title]",
	output: "my cool site",
	note: "This example converts the site title to lowercase."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.toLowerCase()
	},
	variant: "original"
}

plugins["repeat"] = {
	name: "repeat",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Repeats a string a specified number of times.",
	syntax: "[repeat(times): property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to be repeated."
}],
	params: [{
	name: "times",
	type: "number",
	required: true,
	description: "The number of times to repeat the string."
}],
	examples: [{
	template: "[repeat(3): 'Hello']",
	output: "HelloHelloHello",
	note: "This example repeats the string \"Hello\" 3 times."
}, {
	payload: {
	site: {
	title: "My Cool Site"
}
},
	template: "[repeat(2): site.title]",
	output: "My Cool SiteMy Cool Site",
	note: "This example repeats the site title 2 times."
}]
},
	onProcess(req) {
		if(typeof req.content !== 'string') return req.content
		return req.content.repeat(parseInt(req.params[0]))
	},
	variant: "original"
}

plugins["replace"] = {
	name: "replace",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Replaces all occurrences of a search string with a replacement string.",
	syntax: "[replace(search, replacement): property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property where replacements will be made."
}],
	params: [{
	name: "search",
	type: "string",
	required: true,
	description: "The string to be replaced."
}, {
	name: "replacement",
	type: "string",
	required: true,
	description: "The string to replace with."
}],
	examples: [{
	template: "[replace('Hello', 'Hi'): 'Hello World']",
	output: "Hi World",
	note: "This example replaces \"Hello\" with \"Hi\" in the string \"Hello World\"."
}, {
	payload: {
	site: {
	title: "My Cool Site"
}
},
	template: "[replace(' ', '-'): site.title]",
	output: "My-Cool-Site",
	note: "This example replaces spaces with hyphens in the site title."
}]
},
	onProcess(req) {
		
		if(typeof req.content !== 'string') return req.content
		
		const [ search, replacement ] = req.params
		const replacer = new RegExp(search, 'g')
		return req.content.replace(replacer, replacement)
		
	},
	variant: "original"
}

plugins["slugify"] = {
	name: "slugify",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string into a URL-friendly slug.",
	syntax: "[slugify: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to be slugified."
}],
	examples: [{
	template: "[slugify: 'Hello World!']",
	output: "hello-world",
	note: "This example slugifies the string \"Hello World!\"."
}, {
	payload: {
	site: {
	title: "My Cool Site"
}
},
	template: "[slugify: site.title]",
	output: "my-cool-site",
	note: "This example slugifies the site title."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content
			.toLowerCase()
			.replace(/[^\w\s-]/g, '')
			.replace(/[\s_-]+/g, '-')
			.replace(/^-+|-+$/g, '');
	},
	variant: "original"
}

plugins["snakecase"] = {
	name: "snakecase",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string to snake_case.",
	syntax: "[snakecase: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to convert to snake_case."
}],
	examples: [{
	payload: {
	example: "exampleTextForSnakeCase"
},
	template: "[snakecase: example]",
	output: "example_text_for_snake_case",
	note: "This example converts \"exampleTextForSnakeCase\" to snake_case."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/([a-z])([A-Z])/g, '$1_$2').replace(/\s+/g, '_').toLowerCase();
	},
	variant: "original"
}

plugins["substring"] = {
	name: "substring",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Returns a substring from the specified start and end indices.",
	syntax: "[substring(start, end): property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to get a substring from."
}],
	params: [{
	name: "start",
	type: "number",
	required: true,
	description: "The starting index of the substring."
}, {
	name: "end",
	type: "number",
	required: true,
	description: "The ending index of the substring."
}],
	examples: [{
	payload: {
	example: "exampleSubstring"
},
	template: "[substring(0, 5): example]",
	output: "examp",
	note: "This example retrieves the substring of \"exampleSubstring\" from index 0 to 5."
}]
},
	onProcess({content, params}) {
		
		let [start = 0, end = 0] = params
		
		if(params.length !== 2) return content
		if(typeof content !== 'string') return content
		if(start + end === 0) return content
		
		return content.substring(parseInt(start), parseInt(end))
		
	},
	variant: "original"
}

plugins["titlecase"] = {
	name: "titlecase",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string to title case, capitalizing the first letter of each word.",
	syntax: "[titlecase: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to convert to title case."
}],
	examples: [{
	payload: {
	example: "example title case"
},
	template: "[titlecase: example]",
	output: "Example Title Case",
	note: "This example converts \"example title case\" to \"Example Title Case\"."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.replace(/\w\S*/g, word => word.charAt(0).toUpperCase() + word.substr(1).toLowerCase())
	},
	variant: "original"
}

plugins["trim"] = {
	name: "trim",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Trims whitespace from the beginning and end of a string.",
	syntax: "[trim: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to trim."
}],
	examples: [{
	payload: {
	example: " example trim "
},
	template: "[trim: example]",
	output: "example trim",
	note: "This example trims the whitespace from the string \" example trim \"."
}]
},
	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content.trim()
	},
	variant: "original"
}

plugins["truncate"] = {
	name: "truncate",
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Truncates a string to a specified length, optionally appending a custom suffix.",
	syntax: "[truncate(maxLength, suffix): property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to truncate."
}],
	params: [{
	name: "maxLength",
	type: "number",
	required: true,
	description: "The maximum length of the output string."
}, {
	name: "suffix",
	type: "string",
	required: false,
	description: "The suffix to append if the string is truncated.",
	default: "..."
}],
	examples: [{
	payload: {
	example: "This is a long sentence that will be truncated."
},
	template: "[truncate(20): example]",
	output: "This is a long sente...",
	note: "This example truncates the string \"This is a long sentence that will be truncated.\" to a maximum length of 20 characters."
}, {
	payload: {
	example: "This is another long sentence that will be truncated."
},
	template: "[truncate(20, '~~~'): example]",
	output: "This is another long~~~",
	note: "This example truncates the string \"This is another long sentence that will be truncated.\" to a maximum length of 20 characters, and appends \"~~~\" to the end."
}]
},
	onProcess({content, params}) {
		let [ maxLength = 80, suffix = '...' ] = params
		return content.length <= maxLength ? content : content.slice(0, maxLength) + suffix
	},
	variant: "original"
}

plugins["uppercase"] = {
	name: "uppercase",
	aliases: ["upper", "up"],
	author: "Jesse Traynham",
	category: "Text",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Converts a string to uppercase.",
	syntax: "[uppercase: property.path]",
	content: [{
	name: "property.path",
	type: "string",
	required: true,
	description: "The path of the property to convert to uppercase."
}],
	examples: [{
	payload: {
	example: "This is a sentence."
},
	template: "[uppercase: example]",
	output: "THIS IS A SENTENCE.",
	note: "This example converts the string \"This is a sentence.\" to uppercase."
}, {
	payload: {
	site: {
	title: "my website title"
}
},
	template: "[uppercase: site.title]",
	output: "MY WEBSITE TITLE",
	note: "This example converts the site title \"my website title\" to uppercase."
}]
},
	onProcess(req) {
		if(!req.content) { return ''}
		return req.content.toUpperCase()
	},
	variant: "original"
}

plugins["upper"] = { ...plugins["uppercase"], name: "upper", alias: "upper", variant: 'alias' }

plugins["up"] = { ...plugins["uppercase"], name: "up", alias: "up", variant: 'alias' }

plugins["cache"] = {
	name: "cache",
	author: "Jesse Traynham",
	category: "Util",
	kind: "container",
	version: "1.0.0",
	settings: {
	cacheFolder: "./cache",
	cacheDuration: 7,
	cacheCleanup: false
},
	docs: {
	description: "Stores rendered content on disk by its content checksum. The body still runs on each render to compute the checksum. Changed output gets a different cache entry. Optional cleanup removes old entries.",
	syntax: "[cache] ... [/cache]",
	content: [{
	name: "content",
	type: "any",
	required: true,
	description: "The content to be cached."
}],
	examples: [{
	code: "[cache]This is some content to cache[/cache]",
	result: "This is some content to cache",
	comment: "The content will be cached."
}]
},
	onServer(req) {
		
		let { cacheFolder, cacheDuration, cacheCleanup } = this.settings
		
		// Create cache directory if it doesn't exist
		if (!fs.existsSync(cacheFolder)) {
			fs.mkdirSync(cacheFolder, { recursive: true })
		}
		
		// Cleanup cache if the setting is enabled
		if(cacheCleanup){
			this.cleanupCache(cacheFolder, cacheDuration)
		}
		
		// Generate a checksum from the content
		const contentChecksum = this.getChecksum(req.content);
		const cacheFilePath = path.join(cacheFolder, `${contentChecksum}.cache`)
		
		// If cache file exists and its checksum matches the content's checksum, return the cached content
		if (fs.existsSync(cacheFilePath)) {
			const cacheData = fs.readFileSync(cacheFilePath, 'utf-8')
			const { name } = path.parse(cacheFilePath)
			
			if(contentChecksum === name) {
				return cacheData
			}
		}
		
		// Mote has already rendered the body before calling this handler.
		fs.writeFileSync(cacheFilePath, req.content, 'utf-8')
		return req.content
		
	},
	onBrowser({ content }) {
		return content
	},
	getChecksum(str) {
		return crypto
			.createHash('md5')
			.update(str, 'utf8')
			.digest('hex')
	},
	cleanupCache(cacheFolder, cacheDuration) {
		
		fs.readdir(cacheFolder, (err, files) => {
			
			if (err) {
				console.log(`Error reading directory: ${err}`)
				return
			}
			
			files.forEach(file => {
				if(path.extname(file) === '.cache') {
					const filePath = path.join(cacheFolder, file)
					fs.stat(filePath, (err, stats) => {
						if (err) {
							console.log(`Error getting stats of file: ${err}`)
							return
						}
						const fileAgeInMilliseconds = new Date() - stats.birthtime
						const fileAgeInDays = fileAgeInMilliseconds / (1000 * 60 * 60 * 24)
						if (fileAgeInDays > cacheDuration) {
							fs.unlink(filePath, err => {
								if (err) {
									console.log(`Error deleting file: ${err}`)
									return
								}
							})
						}
					})
				}
			})
		})
	},
	variant: "original"
}

plugins["importJSON"] = {
	name: "importJSON",
	author: "Jesse Traynham",
	category: "Util",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Imports a JSON file and adds it the to the payload using the provided name or \"JSON\" by default.",
	syntax: "[importJSON: 'path/to/file.json'] or [importJSON: name using 'path/to/file.json']",
	examples: [{
	template: "[importJSON: 'data/user.json']",
	output: "The content of user.json is now accessible through [JSON] in the template. Example: `[JSON.name]`",
	note: "Import JSON file content."
}, {
	template: "[importJSON: user using 'data/user.json']",
	output: "The content of user.json is now accessible through [user] in the template. Example: `[user.name]`",
	note: "Import JSON file content and assign it to a specific name."
}]
},
	onServer(req) {
		
		// Extract the name and path from the request cargo. If not specified, set defaults.
		let name = req.cargo?.using?.name || 'JSON'
		let uri = req.cargo?.using?.value || req.content
		let views = path.resolve(req.payload?._synth.views)
		
		if(!uri){
			return `ERROR: No file specified for importJSON tag`
		}
		
		let parsedURL = this.createURL(uri, views)
		
		if(parsedURL.err){
			return `ERROR: ${parsedURL.err.message} › ${uri}`
		}
		
		// IF FILE
		if(parsedURL.protocol === 'file:'){
			
			let { pathname } = parsedURL
			
			let validExtension = ['.json', '.json5', '.json6'].includes(path.extname(pathname).toLowerCase())
			
			if(!validExtension){
				return `ERROR: Invalid extension › '${path.extname(uri)}'`
			}
			
			// If the JSON file does not exist, return an error.
			if (!fs.existsSync(pathname)) {
				return `ERROR: JSON file does not exist: ${pathname}`
			}
			
			let fileContent = fs.readFileSync(pathname, {encoding:'utf8'})
			
			try {
				req.payload[name] = JSON6.parse(fileContent)
			} catch (error) {
				return `ERROR: Failed to parse JSON: › ${error.message}`
			}
			
			return ''
			
		}
		
		let fileContent = req.engine.fetchSyncJSON(parsedURL.href)
		
		if(fileContent.err){
			return `${fileContent.err.message}`
		}
		
		req.payload[name] = fileContent.value
		
		return ''
		
	},
	createURL(input, base){
		
		let lorry = new Lorry()
		
		input = decodeURIComponent(input).trim()
		
		try {
			let obj = new URL(input, `file://${base}/`)
			return obj
		} catch (e) {
			return lorry.Throw(400, e.message)
		}
	},
	variant: "original"
}

plugins["include"] = {
	name: "include",
	author: "Jesse Traynham",
	category: "Util",
	kind: "single",
	version: "1.0.0",
	docs: {
	flags: {
	removeTabs: "Remove tabs from the included source on Node.",
	markdown: "Render the included source as Markdown in the browser.",
	scoped: "Pass a payload object as the second argument. Its keys override inherited values for this include."
},
	description: "Include a template partial from a specified file and merge it with the current template.",
	flagExamples: [{
	template: "[include: 'partials/sidebar.inc' -removeTabs]",
	note: "Remove tabs from an included file on Node."
}, {
	template: "[include: '/partials/sidebar.inc' -markdown]",
	note: "Render an included Markdown fragment in the browser."
}, {
	template: "[include: 'partials/card.inc', cardProps -scoped]",
	note: "Pass values that override the surrounding payload inside the partial."
}],
	syntax: "[include: 'path/to/partial'] or [include: 'path/to/partial', props -scoped]",
	examples: [{
	template: "[include: 'partials/header.inc']\nWelcome to our website!\n[include: 'partials/footer.inc']\n",
	output: "Header and footer text retrieved.",
	note: "Include file content from partials."
}]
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
	variant: "original"
}

plugins["log"] = {
	name: "log",
	author: "Jesse Traynham",
	category: "Util",
	kind: "single",
	version: "1.0.0",
	docs: {
	flagExamples: [{
	template: "[log: rows -table]",
	note: "Display the rows with console.table()."
}],
	flags: {
	table: "Log values with console.table."
},
	description: "Logs a message value to the console.",
	syntax: "[log: 'Something amazing just happened!']",
	content: [{
	name: "message",
	type: "string",
	description: "The message to log to the console.",
	required: true
}],
	examples: [{
	template: "[log: \"Hello, World!\"]",
	note: "Use the log plugin to log a string.",
	output: "Logs \"Hello, World!\" to the console"
}, {
	payload: {
	property: {
	path: "propertyValue"
}
},
	template: "[log: property.path]",
	note: "Use the log plugin to log the value of an object's property.",
	output: "Logs the value of property.path to the console"
}, {
	payload: {
	property: {
	path: "propertyValue"
}
},
	template: "[log: 'THE PATH:', property.path]",
	note: "Use the log plugin to log the value of an object's property with a grouping.",
	output: "Logs the value of property.path to the console"
}, {
	payload: {
	property: {
	path: "propertyValue"
},
	another: "value"
},
	template: "[log: 'THE PATH:', property.path]",
	note: "Use the log plugin to log the multiple objects with a grouping.",
	output: "Logs the value of property.path to the console"
}, {
	payload: {
	property: {
	path: "propertyValue",
	name: "Bob"
}
},
	template: "[log: 'THE VALUES:', property, -table]",
	note: "Use the log plugin to log object as a table with a grouping.",
	output: "Logs the value of property.path to the console"
}]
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
		
	},
	variant: "original"
}

plugins["man"] = {
	name: "man",
	author: "Jesse Traynham",
	category: "Info",
	kind: "single",
	version: "1.0.0",
	docs: {
	flagExamples: [{
	template: "[man: 'each' -html]",
	note: "Render an HTML manual. HTML is also the default."
}],
	description: "Display the manual for a plugin.",
	syntax: "[man: 'plugin']",
	flags: {
	html: "Render HTML. This is the default.",
	text: "Reserved for text output.",
	markdown: "Reserved for Markdown output."
},
	content: [{
	name: "plugin",
	type: "string",
	required: true,
	description: "Name of the plugin to document."
}]
},
	onProcess(req) {
		const plugin = req.engine.plugins[req.content]

		if (!plugin) {
			console.log(`${req.content} not found`)
			return `${req.content} not found`
		}

		if (!plugin.docs) {
			console.log(`${req.content} docs not found`)
			return `${req.content} docs not found`
		}

		const { flags } = req.cargo
		if (flags.includes('text')) return this.onText(plugin)
		if (flags.includes('markdown')) return this.onMarkdown(plugin)
		return this.onHTML(plugin, req)
	},
	onText(plugin) {
		console.log(`...doing man text for ${plugin.name}`)
	},
	onMarkdown(plugin) {
		console.log(`...doing man markdown for ${plugin.name}`)
	},
	onHTML(plugin, req) {
		const { docs } = plugin
		const escape = value => {
			const content = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value ?? '')
			return req.engine.runPlugin('escape_html', { content })
		}
		const code = (value, language) => `<pre><code${language ? ` class="language-${language}"` : ''}>${escape(value)}</code></pre>`
		const table = (columns, rows) => {
			if (!rows.length) return '<p><em>None</em></p>'
			const head = columns.map(column => `<th>${column}</th>`).join('')
			const body = rows.map(row => `<tr>${row.map(value => `<td>${escape(value)}</td>`).join('')}</tr>`).join('\n')
			return `<table><thead><tr>${head}</tr></thead><tbody>\n${body}\n</tbody></table>`
		}
		const fields = items => table(['Name', 'Type', 'Required', 'Description'], (items ?? []).map(field => [
			field.name,
			Array.isArray(field.type) ? field.type.join(', ') : field.type,
			field.required,
			field.description
		]))
		const examples = (docs.examples ?? []).map(example => [
			code(example.template ?? example.input, 'mote'),
			example.payload !== undefined ? '<p>Payload</p>' + code(example.payload, typeof example.payload === 'object' ? 'json' : undefined) : '',
			example.output !== undefined ? '<p>Output</p>' + code(example.output) : '',
			example.note ? `<p>${escape(example.note)}</p>` : ''
		].join('')).join('\n')

		const heading = plugin.version ? `${plugin.name} (${plugin.version})` : plugin.name
		const description = docs.description ?? plugin.description
		return [
			`<h1>${escape(heading)}</h1>`,
			description ? `<p>${escape(description)}</p>` : '',
			table(['Field', 'Value'], [
				['Author', plugin.author],
				['Category', plugin.category],
				['Kind', plugin.kind],
				['Aliases', [].concat(plugin.aliases ?? []).join(', ')]
			]),
			'<h2>Syntax</h2>',
			code(docs.syntax, 'mote'),
			'<h2>Flags</h2>',
			table(['Flag', 'Description'], Object.entries(docs.flags ?? {}).map(([flag, text]) => [`-${flag}`, text])),
			'<h2>Content</h2>',
			fields(docs.content),
			'<h2>Parameters</h2>',
			fields(docs.params),
			'<h2>Examples</h2>',
			examples || '<p><em>None</em></p>'
		].join('\n')
	},
	variant: "original"
}

plugins["pay"] = {
	name: "pay",
	author: "Jesse Traynham",
	category: "Info",
	kind: "single",
	version: "1.0.0",
	docs: {
	flagExamples: [{
	template: "[pay: -keys]",
	note: "List the render payload keys."
}],
	description: "Render payload values as JSON for debugging.",
	syntax: "[pay], [pay: value], [pay: -keys]",
	flags: {
	keys: "List payload keys without printing their values."
},
	examples: [{
	payload: {
	name: "Mote"
},
	template: "[pay: name]",
	note: "Displays the selected value as highlighted JSON."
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
		
	},
	variant: "original"
}

plugins["plat"] = {
	name: "plat",
	author: "Jesse Traynham",
	category: "Util",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Return the current engine platform.",
	syntax: "[plat]",
	examples: [{
	template: "[plat]",
	output: "node",
	note: "In the Node engine."
}, {
	template: "[plat]",
	output: "browser",
	note: "In the browser engine."
}]
},
	onServer(req) {
		console.log('REQ::', req)
		return 'node'
	},
	onBrowser(req){
		console.log('REQ::', req)
		return 'browser'
	},
	variant: "original"
}

plugins["var"] = {
	name: "var",
	author: "Jesse Traynham",
	category: "Util",
	kind: "single",
	version: "1.0.0",
	docs: {
	description: "Assign a quoted string, number, boolean, null, undefined, JSON array or object, or a payload reference.",
	syntax: "[var: name = 'value']",
	examples: [{
	template: "[var: greeting = 'Hello'] [greeting]",
	output: " Hello"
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
		
	},
	variant: "original"
}
