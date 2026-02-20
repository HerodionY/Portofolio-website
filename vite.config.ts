import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'          // Install this with npm install @tailwindcss/vite

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Add this here
  ],
})