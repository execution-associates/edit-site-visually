import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const server = createServer(async (req, res) => {
  if (!/^\/(demo\/index.html|edit-site-visually\/assets\/(editor.css|editor.mjs|model.mjs))$/.test(req.url)) {
    res.writeHead(404).end()
    return
  }
  res.setHeader(
    'Content-Type',
    req.url.endsWith('.html') ? 'text/html' : req.url.endsWith('.css') ? 'text/css' : 'text/javascript',
  )
  res.end(await readFile(new URL('..' + req.url, import.meta.url)))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
let browser
try {
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH })
  const page = await browser.newPage()
  page.setDefaultTimeout(3000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e))
  await page.goto('http://127.0.0.1:' + server.address().port + '/demo/index.html')
  const btn = (name) => page.getByRole('button', { name, exact: true })
  const title = page.locator('h1')
  const draft = () => page.evaluate(() => editor.snapshot())
  await title.click()
  await page.keyboard.insertText('Plain <b>words</b>')
  await page.keyboard.press('Enter')
  assert.equal((await draft()).copy.headline, 'Plain <b>words</b>')
  assert.equal(await title.locator('b').count(), 0)
  const size = page.getByLabel('Text size')
  await size.fill('37')
  await size.blur()
  assert.equal((await draft()).styles.headline.fontSize, 37)
  const gesture = async (name, x, y) => {
    const box = await btn(name).boundingBox()
    await page.mouse.move(box.x + 12, box.y + 12)
    await page.mouse.down()
    await page.mouse.move(x, y, { steps: 8 })
    await page.mouse.up()
  }
  await gesture('Resize width', 360, 110)
  assert((await draft()).styles.headline.width < 90)
  await gesture('Drag section', 310, 620)
  assert.deepEqual((await draft()).order, ['hours', 'intro'])
  await btn('Undo').click()
  assert.deepEqual((await draft()).order, ['intro', 'hours'])
  await page.getByLabel('Ask AI').fill('purple')
  await btn('Suggest').click()
  await btn('Apply suggestion').waitFor()
  assert.equal((await draft()).styles.headline.color, undefined)
  await btn('Apply suggestion').click()
  assert.equal((await draft()).styles.headline.color, '#7035ae')
  await page.getByLabel('Ask AI').fill('bad')
  await btn('Suggest').click()
  await page.getByText(/unavailable/).waitFor()
  await page.evaluate(() => editor.destroy())
  assert.equal(await title.innerText(), 'Oak & Bay')
  assert.deepEqual(errors, [])
  console.log(
    'Passed synthetic browser edits, resize, reorder, undo, suggestion review, validation and teardown.',
  )
} finally {
  await browser?.close()
  server.close()
}
