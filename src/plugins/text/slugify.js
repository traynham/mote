export default {
	
	// Basic Information
	name: 'slugify',
	author: 'Jesse Traynham',
	category: 'Text',
	kind: 'single',
	version: '1.0.0',

	docs: {
		description: 'Converts a string into a URL-friendly slug.',
		syntax: '[slugify: property.path]',
		content: [
			{
				name: 'property.path',
				type: 'string',
				required: true,
				description: 'The path of the property to be slugified.'
			}
		],
		examples: [
			{
				template: "[slugify: 'Hello World!']",
				output: "hello-world",
				note: 'This example slugifies the string "Hello World!".'
			},
			{
				payload: { site: { title: 'My Cool Site' } },
				template: "[slugify: site.title]",
				output: "my-cool-site",
				note: 'This example slugifies the site title.'
			}
		]
	},

	onProcess({content}) {
		if(typeof content !== 'string') return content
		return content
			.toLowerCase()
			.replace(/[^\w\s-]/g, '')
			.replace(/[\s_-]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}

}