import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed at: https://arunausa.github.io/NoNetGpt/
export default defineConfig({
  plugins: [react()],
  base: '/NoNetGpt/',
})
