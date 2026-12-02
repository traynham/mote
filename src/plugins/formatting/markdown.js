export default {
	
	name: 'markdown',
	aliases: ['md'],
	author: 'Jesse Traynham',
	browserStyles: [
		'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css'
	],
	browserScripts: [
		'https://cdn.jsdelivr.net/npm/markdown-it@14.1.0/dist/markdown-it.min.js',
		'https://cdn.jsdelivr.net/npm/markdown-it-attrs@4.3.1/markdown-it-attrs.browser.min.js',
		'https://cdn.jsdelivr.net/npm/prismjs@latest/prism.min.js'
	],
	category: 'Formatting',
	kind: 'container',
	version: '1.0.0',

	// Private plugin state and helpers (encapsulated)
	_md: null,

	docs: {
		flagExamples: [{
			template: '[markdown: -keepTabs]\n\tExample\n[/markdown]',
			note: 'Keep tabs that reach the Markdown plugin. Set removeTabs to false to retain leading tabs in Node preprocessing.'
		}],
		description: 'Renders markdown content into HTML with additional support for attributes and Prism syntax highlighting.',
		flags: {'keepTabs': 'By default, tabs will be removed. Use this flag to leave tabs in.'},
		content: [
			{
				name: 'content',
				type: 'string',
				required: true,
				description: 'Markdown content to be rendered into HTML.'
			}
		],
		examples: [
			{
				payload: "{ }",
				template: '[markdown]# Header <br> **Bold Text** [/markdown]',
				output: "<h1>Header <br> <strong>Bold Text</strong></h1>\n",
				note: 'Markdown content is converted to HTML.'
			},
		],
		syntax: '[markdown] Your **markdown** text here [/markdown]'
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
		
	}
	
}
