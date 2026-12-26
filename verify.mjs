// Run after node build.mjs. No dependencies or server required.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { products } from './public/assets/data.mjs'

const pages = readdirSync('public', { recursive: true }).filter(file => file.endsWith('.html'))
const names = new Set()
const ids = new Set(products.map(item => item.id))
assert.equal(ids.size, products.length, 'Duplicate product ids')
for (const page of pages) {
  const html = readFileSync(join('public', page), 'utf8')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title && !names.has(title), 'Check title in ' + page)
  names.add(title)
  assert.equal(html.match(/<h1[> ]/g)?.length, 1, 'Check main heading in ' + page)
  for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const url = new URL(path,'https://example.com')
    const file = join('public',url.pathname,url.pathname.endsWith('/') ? 'index.html' : '')
    assert.ok(existsSync(file), page+' links to missing '+path)
    if(url.searchParams.has('item')) assert.ok(ids.has(url.searchParams.get('item')), 'Bad item '+path)
  }
}
console.log('All ' + pages.length + ' HTML documents and ' + ids.size + ' products checked.')
