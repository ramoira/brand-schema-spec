import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

const text = (path: string): string => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const current = (JSON.parse(text('package.json')) as { version: string }).version

describe('the version the spec states on its public surfaces', () => {
  it('is the same in llms.txt as in package.json', () => {
    const stated = text('llms.txt').match(/\bVersion (\d+\.\d+\.\d+)\b/)
    assert.ok(stated, 'llms.txt states no version')
    assert.equal(stated[1], current)
  })

  it('is the same in README.md as in package.json', () => {
    const stated = text('README.md').match(/\*\*(\d+\.\d+\.\d+)\*\* is the current version/)
    assert.ok(stated, 'README.md states no current version')
    assert.equal(stated[1], current)
  })

  it('has a migration page linked from llms.txt for the current version', () => {
    const links = [...text('llms.txt').matchAll(/\(migrations\/([\d.]+)-to-([\d.]+)\.md\)/g)]
    assert.ok(links.some((m) => m[2] === current), `llms.txt links no migration to ${current}`)
  })
})
