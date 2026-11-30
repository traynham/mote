/*
	TODO:
	* Document title attr.
 */
export default {
	
	// Basic Information
	name: 'breadcrumbs',
	author: 'Jesse Traynham',
	category: 'Navigation',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Generate breadcrumb links from the current request path.',
		syntax: "[breadcrumbs], [breadcrumbs: title='Current page']",
		examples: [{
			payload: { _request: { path: '/home/about' } },
			template: '[breadcrumbs]',
			note: 'Links to Home and displays About as the current page.'
		}]
	},

	onProcess(req) {
		
		if(!req.payload._request){
			return 'Breadcrumbs require a request path in _request.'
		}
		
		let title = req.cargo.attributes.title
		let path = req.payload._request?.path
		let parts = path.replace(/^\/+/, '').split('/')
		let out = []
		
		if(parts.length === 1) return
		
		while (parts.length > 0) {
			
			let item = []
			
			item.push('<li class="breadcrumb-item">')
			
			if(path.match(/\//g).length === parts.length){
				if(title){
					item.push(title)
					parts.pop()
				} else {
					item.push(parts.pop())
				}
			} else {
				item.push(
					`<a href="/${parts.join('/')}">${parts.pop()}</a>`
				)
			}
			
			item.push('</li>')
			
			out.unshift(item.join(''))
			
		}
		
		let breadcrumb = [
			`<div style="--bs-breadcrumb-divider: '/';" aria-label="breadcrumb">`,
			`	<ol class="breadcrumb">`,
					out.join(''),
			'	</ol>',
			'</div>'
		]
		
		return breadcrumb.join('')
		
	}

}
