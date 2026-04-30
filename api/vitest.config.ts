import { defineConfig } from 'vitest/config'
import { config } from 'dotenv'

config({ path: '.env.test', override: false })

export default defineConfig({
  test: {
    environment: 'node',
    testTimeout: 30000,
    globals: true,
  },
})
