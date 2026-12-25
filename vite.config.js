import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/yunkyun-lee-portfolio/',
  plugins: [react()],
  server: {
    allowedHosts: ['033d7173-afad-45d4-9340-5ea07821c008--5173.westus2.adcproxy.io'],
  },
})
