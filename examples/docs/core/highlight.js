import Prism from 'prismjs'
import 'prismjs/components/prism-json.js'
import installMote from '../public/prism/mote.js'

installMote(Prism)

export function highlight(source, language = 'mote') {
	const markup = Prism.highlight(String(source), Prism.languages[language], language)
	return markup.replaceAll('[', '&#91;').replaceAll(']', '&#93;')
}
