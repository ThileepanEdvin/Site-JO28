import { chromium } from 'playwright-core'
import { serve } from './serve.mjs'
import { mkdir } from 'node:fs/promises'

export async function inspect(run) {
  await mkdir('reports', { recursive: true })
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: 'chrome' }),
    headless: true,
  })
  const { server, url } = await serve()
  try {
    await run(browser, url)
  } finally {
    await browser.close()
    server.close()
  }
}
