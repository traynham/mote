export default function registerPages(app) {
	for (const { view, url } of app.get('pages')) {
		if (url === '/reference') continue
		app.get(url, (req, res) => res.render(view, { currentPath: url }))
	}
}
