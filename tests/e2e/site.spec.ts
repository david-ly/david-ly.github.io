import {expect, test} from '@playwright/test'

const routes = [
  {path: '/', title: 'Personal Portfolio | David Ly'}
, {path: '/blog', title: 'Blog'}
, {path: '/blog/post1', title: 'Getting Started w/ MongoDB (8.0) in WSL [Ubuntu (24.04)]'}
, {path: '/cv', title: 'Experience'}
, {path: '/games', title: 'Arcade Cabinets/Games'}
, {path: '/monitor-calibration', title: 'Monitor Calibration Tool'}
, {path: '/projects', title: 'Projects'}
, {path: '/services', title: 'Services'}
]

for (const route of routes) {
  test(`${route.path} returns the expected page`, async ({page}) => {
    const response = await page.goto(route.path)
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(route.title)
  })
}

test('Resume/RSS/sitemap routes serve expected formats', async ({request}) => {
  const feed = await request.get('/rss.xml')
  expect(feed.status()).toBe(200)
  expect(feed.headers()['content-type']).toContain('text/xml')

  const feed_body = await feed.text()
  expect(feed_body).toContain('<item>')
  expect(feed_body).toContain('Getting Started w/ MongoDB (8.0)')
  expect(feed_body).toContain('https://davidmacly.dev/blog/post1/')

  const sitemap = await request.get('/sitemap-index.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toContain('<sitemapindex')

  const resume = await request.get('/resume.pdf')
  expect(resume.status()).toBe(200)
  expect(resume.headers()['content-type']).toContain('application/pdf')
  expect((await resume.body()).subarray(0, 5).toString()).toBe('%PDF-')
})

test('games table searches and sorts', async ({page}) => {
  const client_errors: string[] = []
  page.on('pageerror', (error) => client_errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') client_errors.push(message.text())
  })

  await page.goto('/games')
  const rows = page.locator('tbody tr')
  await expect(rows.first()).toBeVisible()
  const total_rows = await rows.count()
  const first_asc_name = await rows.first().locator('td').first().innerText()

  const search = page.getByPlaceholder('Search by category, name, or manufacturer...')
  await search.fill('Konami')
  const filtered_rows = await rows.allTextContents()
  expect(filtered_rows.length).toBeGreaterThan(0)
  expect(filtered_rows.every((row) => row.includes('Konami'))).toBe(true)
  expect(filtered_rows.length).toBeLessThan(total_rows)

  await search.fill('')
  await page.getByRole('button', {name: 'Name'}).click()
  const first_desc_name = await rows.first().locator('td').first().innerText()
  expect(first_desc_name.localeCompare(first_asc_name)).toBeGreaterThan(0)
  expect(client_errors).toEqual([])
})

test('monitor calibration island advances to the next test', async ({page}) => {
  const client_errors: string[] = []
  page.on('pageerror', (error) => client_errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') client_errors.push(message.text())
  })

  await page.goto('/monitor-calibration')
  await expect(page.getByText('Color Accuracy', {exact: true})).toBeVisible()
  await page.getByRole('button', {name: 'Next Test'}).click()
  await expect(page.getByText('Dead Pixel Test', {exact: true})).toBeVisible()
  expect(client_errors).toEqual([])
})
