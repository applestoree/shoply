import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub project Pages URL: https://<owner>.github.io/<repo>/
  base: '/shoply/',
})
