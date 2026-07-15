import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Base path para GitHub Pages (projeto: psikarolynelomas/manualdospadrinhos).
// Em desenvolvimento usamos '/', em produção o subcaminho do repositório.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/manualdospadrinhos/' : '/',
  plugins: [react(), tailwindcss()],
}))
