import {defineConfig} from '@playwright/test'
import process from 'node:process'

export default defineConfig({
  testDir: './tests/e2e'
, reporter: 'list'
, use: {
    baseURL: 'http://127.0.0.1:4324'
  , headless: true
  , trace: 'retain-on-failure'
  }
, webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4324'
  , url: 'http://127.0.0.1:4324'
  , reuseExistingServer: !process.env.CI
  , timeout: 30_000
  }
})
