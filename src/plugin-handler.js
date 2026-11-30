import { renderContext } from './plugin-render.js'

function getHandler(plugin, platform) {
	const runtime = platform === 'browser' ? plugin.onBrowser : plugin.onServer
	return [runtime, plugin.onProcess, plugin.processor].find(handler => typeof handler === 'function')
}

export function hasPluginHandler(plugin) {
	return Boolean(getHandler(plugin, 'node') || getHandler(plugin, 'browser'))
}

export function dispatchPlugin(plugin, req) {
	const handler = getHandler(plugin, req.engine.env.platform)
	const context = renderContext(req.engine)
	if (context) req.render = context
	return handler ? handler.call(plugin, req) : ''
}
