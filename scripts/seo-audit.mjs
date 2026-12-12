import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import { allRouteMeta as routeMeta } from '../src/data/routeMeta.js'

const distDir = path.resolve(import.meta.dirname, '..', 'dist')
const issues = []
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
for (const [route, title, description] of routeMeta) {
  const file = route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.slice(1), 'index.html')
  try {
    await access(file)
    const html = await readFile(file, 'utf8')
    if (!html.includes(`<title>${escapeHtml(title)}</title>`)) issues.push(`${route}: missing unique title`)
    if (!html.includes(`content="${escapeHtml(description)}"`)) issues.push(`${route}: missing description`)
    if (!html.includes(`<link rel="canonical" href="https://wedding.mspixelpulse.com${route === '/' ? '' : route}" />`)) issues.push(`${route}: missing canonical on wedding.mspixelpulse.com`)
    if (!html.includes('<meta name="robots" content="noindex, follow" />')) issues.push(`${route}: missing noindex robots meta`)
    if (!html.includes('<h1>')) issues.push(`${route}: missing no-script H1 fallback`)
    if (!html.includes('application/ld+json')) issues.push(`${route}: missing structured data`)
  } catch {
    issues.push(`${route}: static route document missing`)
  }
}

// This concept website is public but not indexed, so it must not publish a sitemap
// and robots.txt must stay crawlable for the noindex to be seen.
try {
  await access(path.join(distDir, 'sitemap.xml'))
  issues.push('sitemap.xml must not be published for the noindexed demo')
} catch {
  // Expected: no sitemap.
}
const robots = await readFile(path.join(distDir, 'robots.txt'), 'utf8')
if (!/^Allow: \/$/m.test(robots) || /Disallow: \/|Sitemap:/.test(robots)) issues.push('robots.txt must allow crawling and list no sitemap')

if (issues.length) {
  console.error(issues.join('\n'))
  process.exit(1)
}
console.log(`SEO audit passed for ${routeMeta.length} static route documents.`)
