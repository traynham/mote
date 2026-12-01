import { parse } from './grammar.js';
import { plugins } from './plugins.js';
import { dispatchPlugin, hasPluginHandler } from '../plugin-handler.js'
import { renderWithPlugins, transformOutsideLiteralBlocks } from '../plugin-render.js'

class Engine {

	dispatchPlugin = dispatchPlugin
	
	env = {}

	options = {
	
		delimiters: {
			default: ['[', ']'],                          // DEFAULT DELIMITERS
//			default: ['{{', '}}'],                          // DEFAULT DELIMITERS
			raw: {},                                      // RAW START/END DELIMITERS
			esc: {},		                              // HTML ESCAPED START/END DELIMITERS
			enc: {}		                                  // REGEX ESCAPED START/END DELIMITERS
		},
		
	}
	
	constructor(options = {}) {
		this.plugins = { ...plugins }
		this.tags = this.plugins
		this.parse = parse
		this.options.trimTagReturns = options.trimTagReturns !== false
		this.options.onMissingValue = options.onMissingValue
		
		this.setDelimiters()
	}

	async initializePlugins(plugins) {
		
		// IF NODE...
		if (typeof window === 'undefined') {
			for (const key in plugins) {
				const plugin = plugins[key]
				if (typeof plugin.onStartup === 'function') {
					await plugin.onStartup()
				}
			}
			return
		}
		
		// IF BROWSER...
		const stylesToLoad = new Set()
		const scriptsToLoad = new Set()
		
		for (const key in plugins) {
			
			const plugin = plugins[key]
			
			if (plugin.browserStyles) {
				for (const href of plugin.browserStyles) {
					stylesToLoad.add(href)
				}
			}
			
			if (plugin.browserScripts) {
				for (const src of plugin.browserScripts) {
					scriptsToLoad.add(src)
				}
			}
		}
		
		// LOAD STYLES
		const head = document.head
		let firstStyle = head.querySelector('style, link[rel="stylesheet"]')
		
		for (const href of stylesToLoad) {
			
//			if (!document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) {
			
				const link = document.createElement('link')
				link.rel = 'stylesheet'
				link.href = href
				if (firstStyle) {
					head.insertBefore(link, firstStyle)
				} else {
					head.appendChild(link)
				}
			
//			}
		}
		
		// LOAD SCRIPTS
		const scriptPromises = Array.from(scriptsToLoad).map(src => {
			
			if (document.querySelector(`script[src="${src}"]`)) {
				return Promise.resolve()
			}
			
			return new Promise((resolve, reject) => {
				const script = document.createElement('script')
				script.src = src
				script.async = false
				script.onload = resolve
				script.onerror = reject
				document.head.appendChild(script)
			})
			
		})
		
		await Promise.all(scriptPromises)
		
		// CALL EACH PLUGIN ONSTART()
		for (const key in plugins) {
			const plugin = plugins[key]
			if (typeof plugin.onStartup === 'function') {
				await plugin.onStartup()
			}
		}
	}

	detectEnvironment() {
		// If 'window' is undefined, we're in Node; else, browser.
		if (typeof window === 'undefined') {
			this.env.platform = 'node'
		} else {
			this.env.platform = 'browser'
		}
	}
	
	async init() {
		this.detectEnvironment()
		await this.initializePlugins(this.plugins)
	}
	
	process(template, payload = {}, options = {}) {
		return renderWithPlugins(this, () => this.parse(template, {
			...options,
			trimTagReturns: this.options.trimTagReturns,
			onMissingValue: this.options.onMissingValue,
			payload,
			tags: this.plugins,
			engine: this
		}).map(item => item.render).join(''))
	}

	renderTo(selector, template, payload) {
		const node = typeof selector === 'string' ? document.querySelector(selector) : selector
		const html = renderWithPlugins(this, () => this.process(template, payload), { target: node })
		node.innerHTML = html
		this.onRender(node)
		return node
	}
	
	// TRIGGER PLUGIN ONRENDER() SCRIPTS
	onRender(){
		
		for (const key in this.plugins) {
			const plugin = this.plugins[key]
			if (
				plugin.variant === 'original' &&
				typeof plugin.onRender === 'function'
			) {
				plugin.onRender()
			}
		}
		
	}
	
	setDelimiters(){
		
		let [ start, end ] = this.options.delimiters.default
		let del = this.options.delimiters
		
		del.raw = { start: start, end: end }
		del.enc = { start: this.encodeAsHtmlEntity(start), end: this.encodeAsHtmlEntity(end) }
		del.esc = {
			start: start.replace(/[.*+\-?^${}()|[\]\\]/g, '\\$&'),
			end:   end.replace(/[.*+\-?^${}()|[\]\\]/g, '\\$&')
		}
		
	}
	
	encodeAsHtmlEntity(str) {
		return Array.from(str, ch => `&#${ch.codePointAt(0)};`).join('');
	}

/*
	decodeHtmlEntity(str) {
		return str.replace(/&#(\d+);/g, (match, dec) =>
			String.fromCodePoint(Number(dec))
		).replace(/&#x([0-9a-fA-F]+);/g, (match, hex) =>
			String.fromCodePoint(parseInt(hex, 16))
		);
	}
*/

	runPlugin(name, args) {
		
		const plugin = this.tags[name]
		
		if (!plugin) {
			throw new Error(`Plugin "${name}" does not exist.`)
		}
		
		const req = {
			cargo: args?.cargo,
			content: args?.content,
			params: args?.params,
			payload: args?.payload,
			engine: this
		}
		
		return this.dispatchPlugin(plugin, req)
		
	}
	
	use(...plugins) {
		for (const plugin of plugins.flat()) {
			if (!plugin || typeof plugin.name !== 'string' || !plugin.name) {
				console.warn("Skipped plugin: missing 'name' property.", plugin);
				continue;
			}
			if (!hasPluginHandler(plugin)) {
				console.warn(`Skipped plugin "${plugin.name}": expected onProcess, onServer, or onBrowser.`)
				continue
			}
	
			// Add original plugin (variant = 'original')
			const original = { ...plugin, variant: 'original' };
			this.plugins[plugin.name] = original;
			this.tags[plugin.name] = original;
	
			// Set up aliases if provided
			if (plugin.aliases) {
				const aliases = Array.isArray(plugin.aliases) ? plugin.aliases : [plugin.aliases]
				for (const alias of aliases) {
					const aliasPlugin = { ...plugin, name: alias, alias, variant: 'alias' };
					this.plugins[alias] = aliasPlugin;
					this.tags[alias] = aliasPlugin;
				}
			}
		}
	
		return this; // For chaining
	}
	
	// CLIENT SITE
	fetchSync(path) {
		
		const xhr = new XMLHttpRequest()
		xhr.open('GET', path, false) // false = synchronous
		xhr.send(null)
		
		if (xhr.status === 200) {
			return xhr.responseText
		}
		
		return `ERROR: Failed to load ${path}: ${xhr.status}`
		
	}
	
	removeComments(text) {
		
//		if(!this.options.flush_comments){ return text }
		
		return transformOutsideLiteralBlocks(this, text, source => source.replace(/(?<!:)(\/\/[^\n]*)/g, '')
			.replace(/\/\*[\s\S]*?\*\//g, '')
			.replace(/<!--[\s\S]*?-->/g, ''))
		
	}
	
	removeLeadingTabs(text) {
		if(!this.options.removeTabs){ return text }
		return transformOutsideLiteralBlocks(this, text, source => source.replace(/^\t+/gm, ''))
	}
	
	
	
}


// Instantiate and initialize
const engine = new Engine()


// RUN .INIT()
await engine.init()

export default engine

// EXPOST NAMED ENGINE CLASS
export { Engine }
