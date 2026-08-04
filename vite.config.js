import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Si despliegas en un subdirectorio (ej. https://dominio.com/carpeta/), ejecuta:
//   VITE_BASE_PATH=/carpeta/ npm run build
const base = process.env.VITE_BASE_PATH ?? '/'

export default defineConfig({
  plugins: [react()],
  base,
})
