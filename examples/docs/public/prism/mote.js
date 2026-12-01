export default function installMote(Prism) {
	const strings = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/
	const quoted = strings.source
	const bareTags = 'else|markdown|md|ignore|css|cache|plat|pay|title'
	const tagName = '[a-zA-Z_]\\w*'

	const expressions = {
		'json-key': { pattern: /([{,]\s*)"(?:\\[\s\S]|[^"\\])*"(?=\s*:)/, lookbehind: true, alias: 'property' },
		string: strings,
		flag: { pattern: /(^|[\s,])-[a-zA-Z][\w-]*/, lookbehind: true, alias: 'keyword' },
		'control-word': { pattern: /(^|[ \t])using(?=[ \t])/, lookbehind: true, alias: 'keyword' },
		'transformer': { pattern: /([.])[a-zA-Z_]\w*(?=\()/, lookbehind: true, alias: 'function' },
		'binding': /\b[a-zA-Z_]\w*(?=\s*=(?!=))/,
		'member': { pattern: /(\.)[a-zA-Z0-9_]\w*/, lookbehind: true },
		boolean: /\b(?:true|false)\b/,
		'nullish': { pattern: /\b(?:null|undefined)\b/, alias: 'boolean' },
		number: { pattern: /(^|[^\w.])-?\d+(?:\.\d+)?(?:e[+-]?\d+)?(?![\w.])/i, lookbehind: true },
		operator: /\|\||&&|===?|!==?|<=|>=|[!?=<>$]/,
		variable: /\b[a-zA-Z_]\w*\b/,
		punctuation: /[\[\]{}(),.:;]/
	}

	const bracketHead = {
		pattern: new RegExp(`(^\\[\\s*)(?:/${tagName}|${tagName}(?=[ \\t]*[:(])|(?:${bareTags})(?=[ \\t]*\\]))`),
		lookbehind: true,
		alias: 'keyword'
	}
	const scriptHead = {
		pattern: new RegExp(`((?:^|[;\\r\\n])[ \\t]*)(?:/${tagName}|${tagName}(?=[ \\t]*[:(])|(?:${bareTags})(?=[ \\t]*(?:;|$)))`, 'm'),
		lookbehind: true,
		alias: 'keyword'
	}

	Prism.languages.mote = {
		frontmatter: {
			pattern: /^---(?:yaml|json)?[ \t]*\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/,
			alias: 'comment'
		},
		'compact-block': {
			pattern: new RegExp(`\\[%(?:[^"'%]|%(?!\\])|${quoted})*(?:%\\]|$)`),
			inside: {
				'block-delimiter': { pattern: /^\[%|%\]$/, alias: 'punctuation' },
				'json-key': expressions['json-key'],
				string: strings,
				'tag-name': scriptHead,
				...expressions
			}
		},
		tag: {
			pattern: /\[(?:[^\[\]"']|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\[(?:[^\[\]]|\[[^\[\]]*\])*\])*\]/,
			inside: {
				'tag-name': bracketHead,
				...expressions
			}
		}
	}
}
