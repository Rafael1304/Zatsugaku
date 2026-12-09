import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run dev` proxies the API to a local `wrangler pages dev` on 8788
    proxy: { '/api': 'http://127.0.0.1:8788' },
  },
  test: { include: ['tests/**/*.test.ts'] },
})
