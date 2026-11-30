import { createServer } from 'node:http'
import { parentPort } from 'node:worker_threads'

const server = createServer((req, res) => {
	if (req.url !== '/records.json6') {
		res.writeHead(404).end()
		return
	}
	res.end('{ title: "This is the most amazing title in the world. Everyone says so!!" }')
})

server.listen(0, '127.0.0.1', () => {
	parentPort.postMessage(server.address().port)
})
