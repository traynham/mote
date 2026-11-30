export default {
	
	// Basic Information
	name: 'html_tag',
	author: 'Jesse Traynham',
	category: 'HTML',
	aliases: [
		'a', 'abbr', 'address', 'area', 'article', 'aside', 'audio',
		'b', 'base', 'bdi', 'bdo', 'blockquote', 'body', 'br', 'button',
		'canvas', 'caption', 'cite', 'code', 'col', 'colgroup',
		'data', 'datalist', 'dd', 'del', 'details', 'dfn', 'dialog', 'div', 'dl', 'dt',
		'em', 'embed', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'frame', 'frameset',
		'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hgroup', 'hr', 'html',
		'i', 'iframe', 'img', 'input', 'ins', 'kbd',
		'label', 'legend', 'li', 'link', 'main', 'map', 'mark', 'menu', 'meta', 'meter',
		'nav', 'noframes', 'noscript', 'object', 'ol', 'optgroup', 'option', 'output',
		'p', 'picture', 'pre', 'progress', 'q', 'rp', 'rt', 'ruby',
		's', 'samp', 'script', 'search', 'section', 'select', 'selectedcontent', 'slot',
		'small', 'source', 'span', 'strong', 'style', 'sub', 'summary', 'sup',
		'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time',
		'title', 'tr', 'track', 'u', 'ul', 'video', 'wbr'
	],
	voidElements: [
		'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
		'link', 'meta', 'source', 'track', 'wbr', 'frame'
	],
	kind: 'container',
	version: '1.0.0',

	docs: {
		description: 'Generates a div tag with optional attributes, classes and id. All the additional arguments will be treated as HTML attributes and added to the div tag.',
		syntax: '[div: attribute="value", .class, #id]content[/div]',
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'The inner HTML content for the div element.'
			}
		],
		params: [
			{
				name: 'params',
				type: 'string',
				required: false,
				description: 'Optional HTML attributes for the div element.'
			}
		],
		examples: [
			{
				payload: "{ }",
				template: "[div: width=\"500\", #myId, data-custom=\"customValue\"]This is the div content[/div]",
				output: "<div width=\"500\" data-custom=\"customValue\" id=\"myId\">This is the div content</div>",
				note: 'Generates a div tag with the provided attributes and content.'
			},
			{
				payload: "{ }",
				template: "[div: .myClass, #myId]This is the div content[/div]",
				output: '<div class="myClass" id="myId">This is the div content</div>',
				note: 'Generates a div tag with the provided classes, id, and content.'
			},
		]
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
		
	}

}