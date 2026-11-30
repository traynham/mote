#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, extname, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import Mote from '../index.js'

const usage = `Usage: mote <template|-> [--data payload.json] [--views directory] [--output file]

Use - to read a template from stdin. Output goes to stdout unless --output is set.`

try {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			data: { type: 'string', short: 'd' },
			views: { type: 'string' },
			output: { type: 'string', short: 'o' },
			help: { type: 'boolean', short: 'h' }
		}
	})

	if (values.help) {
		console.log(usage)
	} else {
		if (positionals.length !== 1) throw new Error(usage)
		const [template] = positionals
		const payload = values.data ? JSON.parse(await readFile(values.data, 'utf8')) : {}
		if (!payload || Array.isArray(payload) || typeof payload !== 'object') {
			throw new Error('The data file must contain a JSON object.')
		}

		const templatePath = resolve(template)
		const views = values.views ? resolve(values.views) :
			(template === '-' ? process.cwd() : dirname(templatePath))
		payload._synth = { ...payload._synth, views }
		const mote = await Mote({ throwErrors: true })
		let output
		if (template === '-') {
			process.stdin.setEncoding('utf8')
			let input = ''
			for await (const chunk of process.stdin) input += chunk
			output = mote.merge(input, payload)
		} else {
			if (extname(templatePath) === '.md' && payload._synth.md !== false) payload._synth.md = true
			output = mote.merge(await readFile(templatePath, 'utf8'), payload)
		}
		if (values.output) await writeFile(values.output, output)
		else process.stdout.write(output)
	}
} catch (error) {
	console.error(`mote: ${error.message}`)
	process.exitCode = 1
}
