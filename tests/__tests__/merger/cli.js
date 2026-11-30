import { expect, test } from '@jest/globals'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../../../bin/mote.js', import.meta.url))

test('renders a Markdown file with a JSON payload from outside the repository', () => {
	const cwd = mkdtempSync(join(tmpdir(), 'mote-cli-'))
	try {
		writeFileSync(join(cwd, 'view.md'), '# [site.title]')
		writeFileSync(join(cwd, 'data.json'), '{"site":{"title":"Mote"}}')
		execFileSync(process.execPath, [cli, 'view.md', '-d', 'data.json', '-o', 'out.html'], { cwd })
		expect(readFileSync(join(cwd, 'out.html'), 'utf8')).toBe('<h1>Mote</h1>\n')
	} finally {
		rmSync(cwd, { recursive: true, force: true })
	}
})

test('reads stdin and reports parser failures with a nonzero exit code', () => {
	const output = execFileSync(process.execPath, [cli, '-'], { input: "[var: word = 'works'][word]", encoding: 'utf8' })
	expect(output).toBe('works')
	const invalid = spawnSync(process.execPath, [cli, '-'], { input: '[if: true]broken', encoding: 'utf8' })
	expect(invalid.status).toBe(1)
	expect(invalid.stdout).toBe('')
	expect(invalid.stderr).toMatch(/^mote: Expected/)
})
