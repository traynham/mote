export const examples = {
	hello: {
		title: 'A first render',
		template: 'Hello, [name]!',
		payload: { name: 'reader' }
	},
	transform: {
		title: 'Chain a value transformer',
		template: "[page.title.upper()] · [name || 'Guest']",
		payload: { page: { title: 'Mote guide' } }
	},
	escape: {
		title: 'Force a payload lookup',
		template: '[title][$title][/title]\n[escape_html: message]',
		payload: { title: 'Guide', message: '<strong>Read this</strong>' }
	},
	branches: {
		title: 'Render a conditional branch',
		template: '[if: account.active]Your account is active.[else]Sign in to continue.[/if]',
		payload: { account: { active: false } }
	},
	each: {
		title: 'Join a list with loop metadata',
		template: '[var: colors = ["ink", "mint", "cream"]][each: color using colors][loop.count]. [color][if: !loop.last], [/if][/each]'
	},
	while: {
		title: 'Update a condition inside a loop',
		template: [
			'[var: step = 0]',
			'',
			'[while: step < 3]',
			'  [loop.count]',
			'  [var: step = loop.count]',
			'[/while]'
		].join('\n')
	},
	compact: {
		title: 'Write MoteScript with semicolon separators',
		template: [
			'[%', '  var: step = 0', '', '  while: step < 3',
			'    loop.count; var: step = loop.count;', '  /while', '%]'
		].join('\n')
	},
	json: {
		title: 'Pretty-print a JSON value',
		template: '[stringify: settings -pretty]',
		payload: { settings: { enabled: true, colors: ['mint', 'ink'] } },
		outputLanguage: 'json'
	},
	page: {
		title: 'Combine route values and frontmatter',
		browser: false,
		frontmatter: true,
		template: '---\ntitle: Default title\nsection: Guide\n---\n[page.title] · [page.section]',
		payload: { page: { title: 'Route title' } }
	},
	css: {
		title: 'Collect multiple CSS blocks',
		template: '<head></head>\n[css]p { color: teal; }[/css]\n[css]a[title] { text-decoration: underline; }[/css]\n<p>Article</p>'
	},
	math: {
		title: 'Render custom and runtime-specific tags',
		template: '[square: 5 -label] · [runtimeLabel]'
	},
	inspectCall: {
		title: 'Inspect values, attributes, and flags',
		template: "[inspectCall: user.name, '!', tone='formal' -caps]",
		payload: { user: { name: 'Ada' } },
		outputLanguage: 'json'
	},
	inspectBody: {
		title: 'Inspect a container header and body',
		template: "[inspectBody: tone='formal', .featured, #welcome, -caps, user.name, 2, null]Hello [user.name]![/inspectBody]",
		payload: { user: { name: 'Ada' } },
		outputLanguage: 'json'
	},
	inspectRaw: {
		title: 'Inspect a deferred header and body',
		template: "[inspectRaw: user.name != 'Guest']Hello [user.name]![/inspectRaw]",
		payload: { user: { name: 'Ada' } },
		outputLanguage: 'json'
	}
}

export { examplePlugins } from '../public/example-plugins.js'
