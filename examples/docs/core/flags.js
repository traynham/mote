export const flagExamples = {
	block: [{
		template: "[block: 'body' -markdown]# Heading[/block]",
		note: 'Convert the selected body block to HTML. This is how the documentation layout renders these pages.'
	}],
	include: [
		{ template: "[include: 'partials/sidebar.synth' -removeTabs]", note: 'Remove tabs from an included file on Node.' },
		{ template: "[include: '/partials/sidebar.md' -markdown]", note: 'Render an included Markdown fragment in the browser.' }
	],
	log: [{ template: '[log: rows -table]', note: 'Display the rows with console.table().' }],
	man: [{ template: "[man: 'each' -html]", note: 'Render an HTML manual. HTML is also the default.' }],
	markdown: [{ template: '[markdown: -keepTabs]\n\tExample\n[/markdown]', note: 'Keep tabs that reach the Markdown plugin. Set removeTabs to false to retain leading tabs in Node preprocessing.' }],
	pay: [{ template: '[pay: -keys]', note: 'List the render payload keys.' }],
	stringify: [{ template: '[stringify: settings -pretty]', note: 'Indent the JSON output by two spaces.' }]
}
