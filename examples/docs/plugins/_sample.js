import { highlight } from '../core/highlight.js'

export default function samplePlugin(examples) {
	return {
		name: 'docSample',
		kind: 'single',
		onProcess({ content, engine }) {
			const sample = examples[content]
			if (!sample) throw new Error(`Unknown documentation example: ${content}`)
			const escape = value => engine.runPlugin('escape_html', { content: value })
			const output = sample.outputLanguage ? highlight(sample.output, sample.outputLanguage) : escape(sample.output)

			// Blank source lines end Markdown's raw HTML block. Preserve code line breaks as HTML entities.
			const preserveLines = html => html.replaceAll(/\r\n?|\n/g, '&#10;')
			return [
				sample.frontmatter ? '<figure class="sample" data-frontmatter>' : '<figure class="sample">',
				`<div class="sample-bar"><figcaption>${escape(sample.title)}</figcaption><button type="button" class="copy" data-copy>Copy</button></div>`,
				`<pre><code class="language-mote">${preserveLines(highlight(sample.template))}</code></pre>`,
				`<details data-payload${sample.payload ? ' open' : ' hidden'}><summary>Payload</summary><pre><code class="language-json">${preserveLines(highlight(JSON.stringify(sample.payload ?? {}, null, 2), 'json'))}</code></pre></details>`,
				`<div class="sample-result"><div class="sample-output-bar"><span>Output</span><button type="button" class="copy" data-refresh hidden>Refresh</button><span role="status"></span></div><pre${sample.outputLanguage === 'json' ? ' data-json' : ''}>${preserveLines(output)}</pre></div>`,
				'</figure>'
			].join('') + '\n'
		}
	}
}
