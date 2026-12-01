export default {
	name: 'docCode',
	kind: 'container',
	body: 'literal',
	onProcess({ content, engine }) {
		return '<pre><code>' + engine.runPlugin('escape_html', { content: content.trim() }) + '</code></pre>'
	}
}
