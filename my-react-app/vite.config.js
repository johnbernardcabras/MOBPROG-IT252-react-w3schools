import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/MOBPROG-IT252-react-w3schools/',
  plugins: [react()],
  devtools: {
    apply: 'serve',
    builtinDevTools: {
      integrations: { oxc: false },
    },
  },
})
